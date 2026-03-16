require('dotenv').config();
const mongoose = require('mongoose');
const Student = require('./models/Student');
const Course = require('./models/Course');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/student_registration';

const courses = [
  {
    courseCode: 'CS101', title: 'Introduction to Computer Science',
    description: 'Fundamental concepts of programming, algorithms, and computational thinking.',
    instructor: 'Dr. Priya Sharma', department: 'Computer Science',
    credits: 4, semester: 'Spring 2026', category: 'Core',
    schedule: { days: ['Mon', 'Wed', 'Fri'], startTime: '09:00', endTime: '10:00', room: 'CS-201' },
    capacity: 60
  },
  {
    courseCode: 'CS201', title: 'Data Structures & Algorithms',
    description: 'Arrays, linked lists, trees, graphs, sorting and searching algorithms.',
    instructor: 'Prof. Rahul Verma', department: 'Computer Science',
    credits: 4, semester: 'Spring 2026', category: 'Core',
    schedule: { days: ['Tue', 'Thu'], startTime: '11:00', endTime: '13:00', room: 'CS-301' },
    capacity: 50
  },
  {
    courseCode: 'CS301', title: 'Database Management Systems',
    description: 'Relational databases, SQL, normalization, transactions and NoSQL databases.',
    instructor: 'Dr. Anita Patel', department: 'Computer Science',
    credits: 3, semester: 'Spring 2026', category: 'Core',
    schedule: { days: ['Mon', 'Wed'], startTime: '14:00', endTime: '15:30', room: 'CS-102' },
    capacity: 45
  },
  {
    courseCode: 'CS401', title: 'Web Development',
    description: 'HTML5, CSS3, JavaScript, Node.js, Express, MongoDB and modern web frameworks.',
    instructor: 'Prof. Kiran Mehta', department: 'Computer Science',
    credits: 4, semester: 'Spring 2026', category: 'Elective',
    schedule: { days: ['Tue', 'Thu', 'Sat'], startTime: '10:00', endTime: '11:00', room: 'CS-Lab1' },
    capacity: 40
  },
  {
    courseCode: 'CS501', title: 'Machine Learning',
    description: 'Supervised and unsupervised learning, neural networks, deep learning basics.',
    instructor: 'Dr. Suresh Kumar', department: 'Computer Science',
    credits: 4, semester: 'Spring 2026', category: 'Elective',
    schedule: { days: ['Mon', 'Wed', 'Fri'], startTime: '15:00', endTime: '16:00', room: 'CS-401' },
    capacity: 35
  },
  {
    courseCode: 'MATH101', title: 'Calculus I',
    description: 'Limits, derivatives, integrals and applications of differential calculus.',
    instructor: 'Prof. Divya Nair', department: 'Mathematics',
    credits: 4, semester: 'Spring 2026', category: 'Core',
    schedule: { days: ['Mon', 'Tue', 'Wed', 'Thu'], startTime: '08:00', endTime: '09:00', room: 'M-101' },
    capacity: 80
  },
  {
    courseCode: 'MATH201', title: 'Linear Algebra',
    description: 'Vectors, matrices, linear transformations, eigenvalues and eigenvectors.',
    instructor: 'Dr. Mohan Das', department: 'Mathematics',
    credits: 3, semester: 'Spring 2026', category: 'Core',
    schedule: { days: ['Tue', 'Thu'], startTime: '14:00', endTime: '15:30', room: 'M-202' },
    capacity: 60
  },
  {
    courseCode: 'PHY101', title: 'Engineering Physics',
    description: 'Mechanics, waves, thermodynamics, optics and modern physics.',
    instructor: 'Prof. Asha Reddy', department: 'Physics',
    credits: 4, semester: 'Spring 2026', category: 'Core',
    schedule: { days: ['Mon', 'Wed', 'Fri'], startTime: '10:00', endTime: '11:00', room: 'P-101' },
    capacity: 70
  },
  {
    courseCode: 'PHY201', title: 'Physics Lab',
    description: 'Practical experiments in mechanics, optics, electricity and magnetism.',
    instructor: 'Dr. Vijay Singh', department: 'Physics',
    credits: 2, semester: 'Spring 2026', category: 'Lab',
    schedule: { days: ['Thu'], startTime: '14:00', endTime: '17:00', room: 'P-Lab' },
    capacity: 30
  },
  {
    courseCode: 'ENG101', title: 'Technical Communication',
    description: 'Professional writing, documentation, presentations and technical reports.',
    instructor: 'Prof. Meena Joshi', department: 'Arts & Humanities',
    credits: 2, semester: 'Spring 2026', category: 'Core',
    schedule: { days: ['Wed', 'Fri'], startTime: '11:00', endTime: '12:00', room: 'H-301' },
    capacity: 55
  },
  {
    courseCode: 'BUS201', title: 'Entrepreneurship & Innovation',
    description: 'Business models, startup ecosystem, ideation, validation and pitching.',
    instructor: 'Dr. Rohan Shah', department: 'Business',
    credits: 3, semester: 'Spring 2026', category: 'Elective',
    schedule: { days: ['Sat'], startTime: '09:00', endTime: '12:00', room: 'B-101' },
    capacity: 50
  },
  {
    courseCode: 'CS601', title: 'Cloud Computing',
    description: 'AWS, Azure, GCP, microservices, containerization with Docker and Kubernetes.',
    instructor: 'Prof. Arjun Kapoor', department: 'Computer Science',
    credits: 3, semester: 'Spring 2026', category: 'Elective',
    schedule: { days: ['Mon', 'Thu'], startTime: '16:00', endTime: '17:30', room: 'CS-501' },
    capacity: 30
  },
  {
    courseCode: 'CS602', title: 'Cybersecurity Fundamentals',
    description: 'Network security, cryptography, ethical hacking and security protocols.',
    instructor: 'Dr. Neha Gupta', department: 'Computer Science',
    credits: 3, semester: 'Spring 2026', category: 'Elective',
    schedule: { days: ['Tue', 'Fri'], startTime: '13:00', endTime: '14:30', room: 'CS-502' },
    capacity: 35
  },
  {
    courseCode: 'CS701', title: 'Final Year Project',
    description: 'Capstone project with industry mentors. Research, design, build and present.',
    instructor: 'Project Committee', department: 'Computer Science',
    credits: 6, semester: 'Spring 2026', category: 'Project',
    schedule: { days: ['Fri'], startTime: '14:00', endTime: '17:00', room: 'CS-Lab2' },
    capacity: 25
  },
  {
    courseCode: 'CS801', title: 'AI Ethics & Society',
    description: 'Societal impact of AI, bias in algorithms, policy and responsible AI development.',
    instructor: 'Dr. Lakshmi Rao', department: 'Computer Science',
    credits: 2, semester: 'Spring 2026', category: 'Seminar',
    schedule: { days: ['Wed'], startTime: '17:00', endTime: '19:00', room: 'CS-Auditorium' },
    capacity: 100
  }
];

const adminUser = {
  firstName: 'Admin',
  lastName: 'User',
  email: 'admin@edureg.com',
  password: 'Admin@123',
  department: 'Computer Science',
  semester: 1,
  role: 'admin'
};

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await Course.deleteMany({});
    await Student.deleteMany({ email: adminUser.email });
    console.log('🗑️  Cleared existing data');

    // Seed courses
    await Course.insertMany(courses);
    console.log(`📚 Seeded ${courses.length} courses`);

    // Seed admin user
    await Student.create(adminUser);
    console.log('👤 Admin user created: admin@edureg.com / Admin@123');

    console.log('\n✅ Seeding complete!');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('🚀 Run: npm start');
    console.log('🌐 Open: http://localhost:5000');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');

    process.exit(0);
  } catch (err) {
    console.error('❌ Seeding failed:', err.message);
    process.exit(1);
  }
}

seed();
