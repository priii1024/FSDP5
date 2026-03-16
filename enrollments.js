const express = require('express');
const Enrollment = require('../models/Enrollment');
const Course = require('../models/Course');
const { protect, adminOnly } = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/enrollments/my
// @desc    Get current student's enrollments
router.get('/my', protect, async (req, res) => {
  try {
    const enrollments = await Enrollment.find({ student: req.user._id, status: 'active' })
      .populate('course')
      .sort({ enrollmentDate: -1 });
    res.json({ success: true, enrollments });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// @route   POST /api/enrollments
// @desc    Enroll in a course
router.post('/', protect, async (req, res) => {
  try {
    const { courseId } = req.body;

    const course = await Course.findById(courseId);
    if (!course) return res.status(404).json({ success: false, message: 'Course not found.' });
    if (!course.isActive) return res.status(400).json({ success: false, message: 'Course is not active.' });
    if (course.enrolledCount >= course.capacity) {
      return res.status(400).json({ success: false, message: 'Course is full. No seats available.' });
    }

    // Check if already enrolled
    const existing = await Enrollment.findOne({ student: req.user._id, course: courseId });
    if (existing) {
      if (existing.status === 'active') {
        return res.status(400).json({ success: false, message: 'Already enrolled in this course.' });
      }
      // Re-enroll if previously dropped
      existing.status = 'active';
      existing.enrollmentDate = new Date();
      await existing.save();
      await Course.findByIdAndUpdate(courseId, { $inc: { enrolledCount: 1 } });
      const populated = await existing.populate('course');
      return res.status(200).json({ success: true, message: 'Successfully re-enrolled!', enrollment: populated });
    }

    const enrollment = await Enrollment.create({ student: req.user._id, course: courseId });
    await Course.findByIdAndUpdate(courseId, { $inc: { enrolledCount: 1 } });
    const populated = await enrollment.populate('course');

    res.status(201).json({ success: true, message: 'Successfully enrolled!', enrollment: populated });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ success: false, message: 'Already enrolled in this course.' });
    }
    res.status(500).json({ success: false, message: err.message });
  }
});

// @route   DELETE /api/enrollments/:id
// @desc    Drop/unenroll from course
router.delete('/:id', protect, async (req, res) => {
  try {
    const enrollment = await Enrollment.findOne({ _id: req.params.id, student: req.user._id });
    if (!enrollment) return res.status(404).json({ success: false, message: 'Enrollment not found.' });
    if (enrollment.status !== 'active') {
      return res.status(400).json({ success: false, message: 'Enrollment is not active.' });
    }

    enrollment.status = 'dropped';
    await enrollment.save();
    await Course.findByIdAndUpdate(enrollment.course, { $inc: { enrolledCount: -1 } });

    res.json({ success: true, message: 'Successfully dropped the course.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// @route   GET /api/enrollments/all
// @desc    Get all enrollments (admin only)
router.get('/all', protect, adminOnly, async (req, res) => {
  try {
    const enrollments = await Enrollment.find()
      .populate('student', 'firstName lastName email studentId')
      .populate('course', 'courseCode title')
      .sort({ createdAt: -1 });
    res.json({ success: true, enrollments });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// @route   GET /api/enrollments/stats
// @desc    Get enrollment stats
router.get('/stats', protect, async (req, res) => {
  try {
    const myEnrollments = await Enrollment.countDocuments({ student: req.user._id, status: 'active' });
    const totalCredits = await Enrollment.find({ student: req.user._id, status: 'active' })
      .populate('course', 'credits')
      .then(enrollments => enrollments.reduce((sum, e) => sum + (e.course?.credits || 0), 0));

    res.json({ success: true, stats: { enrolledCourses: myEnrollments, totalCredits } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
