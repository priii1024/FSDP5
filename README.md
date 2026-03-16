# 🎓 EduReg — Student Course Registration System

A full-stack web application for college course registration built with **Node.js**, **Express.js**, **MongoDB**, and vanilla **HTML/CSS/JavaScript**.

---

## 📸 Features

- **Student Registration & Login** — JWT-based authentication with bcrypt password hashing
- **Browse Courses** — Filter by department, semester, category; live search
- **Course Enrollment** — Enroll/drop courses with real-time seat tracking
- **Dashboard** — Stats on enrolled courses, total credits, quick actions
- **Profile Management** — Update personal info
- **Responsive Design** — Works on desktop, tablet, and mobile
- **REST API** — Full CRUD with Express.js routes

---

## 🗂️ Project Structure

```
student-registration/
├── backend/
│   ├── models/
│   │   ├── Student.js        # Mongoose student schema
│   │   ├── Course.js         # Mongoose course schema
│   │   └── Enrollment.js     # Mongoose enrollment schema
│   ├── routes/
│   │   ├── auth.js           # Register, login, profile
│   │   ├── courses.js        # CRUD for courses
│   │   ├── enrollments.js    # Enroll/drop/list
│   │   └── students.js       # Admin student management
│   ├── middleware/
│   │   └── auth.js           # JWT protect + adminOnly
│   ├── server.js             # Express app entry point
│   ├── seed.js               # Database seeder
│   ├── .env.example          # Environment variables template
│   └── package.json
├── frontend/
│   ├── css/
│   │   └── style.css         # All styles
│   ├── js/
│   │   ├── api.js            # Fetch API utility
│   │   ├── auth.js           # Login/register logic
│   │   ├── courses.js        # Course listing & enrollment
│   │   ├── enrollments.js    # My courses page
│   │   └── app.js            # App init, navigation
│   └── index.html            # Single page application
├── .gitignore
├── package.json
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js v16+
- MongoDB (local install or [MongoDB Atlas](https://cloud.mongodb.com) free tier)
- Git

### 1. Clone the Repository
```bash
git clone https://github.com/YOUR_USERNAME/student-registration.git
cd student-registration
```

### 2. Install Dependencies
```bash
cd backend
npm install
```

### 3. Configure Environment Variables
```bash
cp .env.example .env
```
Edit `.env`:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/student_registration
JWT_SECRET=your_super_secret_key_change_this
JWT_EXPIRES_IN=7d
```

> For MongoDB Atlas, replace MONGO_URI with your connection string.

### 4. Seed the Database
```bash
node seed.js
```
This creates 15 sample courses and an admin account:
- **Admin Email:** `admin@edureg.com`
- **Admin Password:** `Admin@123`

### 5. Start the Server
```bash
npm start
# or for development with auto-reload:
npm run dev
```

### 6. Open the App
Visit: **http://localhost:5000**

---

## 📡 API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register a new student |
| POST | `/api/auth/login` | Login and get JWT token |
| GET | `/api/auth/me` | Get current user (protected) |
| PUT | `/api/auth/update-profile` | Update profile (protected) |

### Courses
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/courses` | List courses (with filters) |
| GET | `/api/courses/:id` | Get single course |
| POST | `/api/courses` | Create course (admin) |
| PUT | `/api/courses/:id` | Update course (admin) |
| DELETE | `/api/courses/:id` | Deactivate course (admin) |
| GET | `/api/courses/meta/departments` | List all departments |

### Enrollments
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/enrollments/my` | My enrollments (protected) |
| POST | `/api/enrollments` | Enroll in a course |
| DELETE | `/api/enrollments/:id` | Drop a course |
| GET | `/api/enrollments/stats` | Enrollment stats |
| GET | `/api/enrollments/all` | All enrollments (admin) |

---

## 🌐 Deployment on GitHub + Render/Railway

### Push to GitHub
```bash
# In project root
git init
git add .
git commit -m "Initial commit: Student Course Registration System"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/student-registration.git
git push -u origin main
```

### Deploy Backend on Render (Free)
1. Go to [render.com](https://render.com) → New Web Service
2. Connect your GitHub repo
3. Set:
   - **Root Directory:** `backend`
   - **Build Command:** `npm install`
   - **Start Command:** `node server.js`
4. Add Environment Variables:
   - `MONGO_URI` → your MongoDB Atlas URI
   - `JWT_SECRET` → a random secret string
   - `NODE_ENV` → `production`
5. Deploy!

### Deploy on Railway (Alternative)
1. Go to [railway.app](https://railway.app) → New Project → Deploy from GitHub
2. Add MongoDB plugin or use Atlas
3. Set environment variables
4. Deploy

---

## 🛠️ Technologies Used

| Layer | Technology |
|-------|-----------|
| Frontend | HTML5, CSS3, Vanilla JavaScript, Fetch API, DOM API |
| Backend | Node.js, Express.js |
| Database | MongoDB with Mongoose ODM |
| Auth | JWT (jsonwebtoken), bcryptjs |
| Dev Tools | VS Code, Git, Browser DevTools, Nodemon |

---

## 🔒 Security Features
- Passwords hashed with bcrypt (salt rounds: 12)
- JWT authentication on all protected routes
- Input validation on both client and server
- CORS configured
- Admin-only routes protected by role middleware

---

## 📝 License
MIT License — feel free to use for educational purposes.
