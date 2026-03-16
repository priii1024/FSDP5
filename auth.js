const express = require('express');
const jwt = require('jsonwebtoken');
const Student = require('../models/Student');
const { protect } = require('../middleware/auth');

const router = express.Router();

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'fallback_secret', {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d'
  });
};

// @route   POST /api/auth/register
// @desc    Register a new student
router.post('/register', async (req, res) => {
  try {
    const { firstName, lastName, email, password, phone, department, semester } = req.body;

    // Check if student already exists
    const existingStudent = await Student.findOne({ email });
    if (existingStudent) {
      return res.status(400).json({ success: false, message: 'Email already registered.' });
    }

    const student = await Student.create({
      firstName, lastName, email, password, phone, department, semester
    });

    const token = generateToken(student._id);

    res.status(201).json({
      success: true,
      message: 'Registration successful!',
      token,
      student: {
        id: student._id,
        studentId: student.studentId,
        firstName: student.firstName,
        lastName: student.lastName,
        email: student.email,
        department: student.department,
        semester: student.semester,
        role: student.role
      }
    });
  } catch (err) {
    if (err.name === 'ValidationError') {
      const messages = Object.values(err.errors).map(e => e.message);
      return res.status(400).json({ success: false, message: messages.join(', ') });
    }
    res.status(500).json({ success: false, message: 'Registration failed. Please try again.' });
  }
});

// @route   POST /api/auth/login
// @desc    Login student
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Please provide email and password.' });
    }

    const student = await Student.findOne({ email }).select('+password');
    if (!student || !(await student.comparePassword(password))) {
      return res.status(401).json({ success: false, message: 'Invalid email or password.' });
    }

    if (!student.isActive) {
      return res.status(401).json({ success: false, message: 'Account is deactivated. Contact admin.' });
    }

    const token = generateToken(student._id);

    res.json({
      success: true,
      message: 'Login successful!',
      token,
      student: {
        id: student._id,
        studentId: student.studentId,
        firstName: student.firstName,
        lastName: student.lastName,
        email: student.email,
        department: student.department,
        semester: student.semester,
        role: student.role
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Login failed. Please try again.' });
  }
});

// @route   GET /api/auth/me
// @desc    Get current logged in user
router.get('/me', protect, async (req, res) => {
  res.json({ success: true, student: req.user });
});

// @route   PUT /api/auth/update-profile
// @desc    Update profile
router.put('/update-profile', protect, async (req, res) => {
  try {
    const { firstName, lastName, phone, department, semester } = req.body;
    const student = await Student.findByIdAndUpdate(
      req.user._id,
      { firstName, lastName, phone, department, semester },
      { new: true, runValidators: true }
    );
    res.json({ success: true, message: 'Profile updated!', student });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

module.exports = router;
