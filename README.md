# ATS Resume Builder & Analyzer

[![Live Demo](https://img.shields.io/badge/Demo-Live%20Preview-brightgreen?style=for-the-badge&logo=vercel)](https://ats-resume-builder-umber.vercel.app/)
[![React 18](https://img.shields.io/badge/React-18.x-blue?style=for-the-badge&logo=react)](https://react.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-18%2B-green?style=for-the-badge&logo=node.js)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-forestgreen?style=for-the-badge&logo=mongodb)](https://www.mongodb.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)](LICENSE)

A full-stack MERN application for crafting ATS-friendly resumes, scoring them against real job descriptions, identifying keyword gaps, and exporting clean, parser-compliant PDFs.

Built with React 18, Node.js, Express, and MongoDB Atlas, featuring an editorial design system, an internal heuristic ATS scoring algorithm, and an administrative control suite.

🔗 **Live Application**: [https://ats-resume-builder-umber.vercel.app/](https://ats-resume-builder-umber.vercel.app/)

---

## 🚀 Key Features

### 📄 16+ ATS-Optimized Resume Templates
- **Specialized Layouts**: Single and two-column templates tailored for Software Engineering, Product Management, Data Science, Executive Leadership, Creative Design, and Consulting roles.
- **Parser-Friendly Structure**: Clean hierarchy, standard section headers, and semantic markup that reliably parse in Workday, Taleo, Greenhouse, and Lever.
- **Customization**: Multiple typography pairings (Newsreader serif, Plus Jakarta Sans, Swiss sans-serif) and 8 curated accent colors.

### 🎯 Live ATS Scoring Engine (0–100%)
- **Real-Time Client Feedback**: Instant typo and keyboard-mash detection, action verb verification, and measurable impact checks as you type.
- **JD Matching & Gap Analysis**: Paste any job description to evaluate keyword density, required vs. preferred skill alignment, and missing industry terms.
- **Actionable Diagnostics**: Clear, specific recommendations on bullet point improvements, quantifiable metrics, and section completeness.

### 🛠️ Interactive Resume Builder
- **A4 Live Document Canvas**: Scaled real-time preview with zoom controls (60% to 120%), live word counter, and save state indicator.
- **Drag-and-Drop Ordering**: Reorder experience, education, projects, and custom sections effortlessly.
- **Productivity Shortcuts**:
  - `Ctrl + S` / `Cmd + S` — Instant manual cloud save
  - `Ctrl + P` / `Cmd + P` — Print or export to PDF
  - `Esc` — Close full-screen preview or modal
- **Text-Selectable Vector PDF Export**: Generates crisp, machine-readable PDFs without canvas blurring or OCR issues.
- **Plain Text / Markdown Export**: Copy clean, unformatted text for quick pasting into standard job application portals.

### 🛡️ Admin Dashboard (`/admin`)
- **System Metrics**: Real-time user count, total resumes created, and platform-wide average ATS scores.
- **User Management**: View registered candidates, role badges (`Admin` / `User`), registration dates, and account deletion.
- **Global Theme Toggle Control**: Admin privilege to show or hide the user-facing dark/light mode toggle.

### 🔐 Security & Authentication
- **Secure Auth**: JWT-based session management with HttpOnly/Bearer tokens and Bcrypt password hashing.
- **Forgot & Reset Password**: Token-based email recovery with expiration safeguards.
- **Input Validation**: Zod schema validation across all backend endpoints and sanitized inputs.

---

## 🏗️ Architecture & Tech Stack

```mermaid
flowchart TD
    Client["React 18 SPA (Vite)"] -->|"REST API / JSON"| Server["Node.js + Express API"]
    Server -->|"Mongoose ODM"| Database[("MongoDB Atlas")]
    Server -->|"Heuristic Parser"| ATS["ATS Scoring Engine"]
    Server -->|"SMTP / Nodemailer"| Email["Password Reset Service"]
```

| Layer | Technologies |
|---|---|
| **Frontend** | React 18, Vite, React Router v6, Framer Motion, Lucide Icons, Axios, React Hot Toast |
| **Styling** | Vanilla CSS Design System with CSS Custom Properties (Theme tokens) |
| **Backend** | Node.js, Express.js, REST API Architecture |
| **Database** | MongoDB Atlas, Mongoose ODM |
| **Authentication** | JSON Web Tokens (JWT), Bcrypt.js |
| **Validation & Security** | Zod schemas, Helmet security headers, CORS |
| **Email Service** | Nodemailer (SMTP / transactional email) |

---

## 📂 Repository Structure

```
ATS-Resume-Builder/
├── client/                     # Frontend React SPA (Vite)
│   ├── public/                 # Favicons and static assets
│   └── src/
│       ├── api/                # Axios instance, interceptors & error handlers
│       ├── components/         # Modular UI components
│       │   ├── builder/        # Form editors (Personal, Experience, Education, Projects, etc.)
│       │   ├── templates/      # 16+ ATS template renderers & helpers
│       │   ├── AuthLayout.jsx  # Reusable split & single auth card wrapper
│       │   ├── Navbar.jsx      # Sticky responsive navigation bar
│       │   ├── Footer.jsx      # Multi-column footer
│       │   └── ScoreRing.jsx   # Animated SVG ATS score ring gauge
│       ├── context/            # AuthContext & global session state
│       ├── lib/                # liveScore engine, presets, and constants
│       ├── pages/              # Landing, Dashboard, Builder, Analyzer, Auth, Admin
│       ├── App.jsx             # Route definitions & protected route guards
│       ├── index.css           # Global design system & theme variables
│       └── main.jsx            # Application root entry
│
├── server/                     # Backend API (Node.js & Express)
│   └── src/
│       ├── config/             # MongoDB connection setup
│       ├── controllers/        # Auth, Resume, ATS analysis & Admin controllers
│       ├── middleware/         # Auth verification, admin guard, rate limiters, error handler
│       ├── models/             # Mongoose schemas (User, Resume)
│       ├── routes/             # Express routers (auth, resumes, ats, admin)
│       ├── services/           # atsAnalyzer (Deterministic scoring & JD parser)
│       ├── utils/              # Email transporter & Zod schemas
│       ├── seed.js             # Database seeder with sample resumes & users
│       └── index.js            # Server entry point
│
├── .env.example                # Template environment variables
├── package.json                # Monorepo root workspace scripts
└── README.md                   # Project documentation
```

---

## ⚙️ Getting Started

### Prerequisites
- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher
- **MongoDB**: Local MongoDB instance or free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster

---

### 1. Clone the Repository
```bash
git clone https://github.com/zaid154/ATS-Resume-Builder.git
cd ATS-Resume-Builder
```

---

### 2. Install Dependencies
Install dependencies for root, client, and server in one command:
```bash
npm run install:all
```

---

### 3. Configure Environment Variables
Create a `.env` file in the root directory (or copy from `.env.example`):
```bash
cp .env.example .env
```

Provide your values:
```env
# Server Configuration
PORT=5001
NODE_ENV=development
CLIENT_URL=http://localhost:3000

# Database (Local or MongoDB Atlas)
MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/ats_resume?retryWrites=true&w=majority

# Authentication
JWT_SECRET=your_super_secret_jwt_key_min_32_characters
JWT_EXPIRES=7d

# Email Transporter (Optional for local testing, required for reset password)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password
SMTP_FROM="ATS Resume <no-reply@atsresume.com>"
```

---

### 4. Seed Sample Data (Optional)
Populate the database with pre-built resumes, users, and admin accounts:
```bash
npm run seed --prefix server
```

---

### 5. Run Development Servers
Start both the Vite frontend client and Express backend server concurrently:
```bash
npm run dev
```

- **Frontend Client**: `http://localhost:3000`
- **Backend API**: `http://localhost:5001/api/health`

---

## 📡 API Reference

### Authentication (`/api/auth`)
| Method | Endpoint | Access | Description |
|---|---|---|---|
| `POST` | `/api/auth/register` | Public | Register a new user |
| `POST` | `/api/auth/login` | Public | Login with email and password |
| `GET` | `/api/auth/me` | Private | Retrieve authenticated user profile |
| `POST` | `/api/auth/forgot-password` | Public | Trigger password reset email |
| `POST` | `/api/auth/reset-password/:token` | Public | Set new password via token |

### Resumes (`/api/resumes`)
| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/api/resumes` | Private | List all resumes for current user |
| `POST` | `/api/resumes` | Private | Create a new resume |
| `GET` | `/api/resumes/:id` | Private | Retrieve resume details by ID |
| `PUT` | `/api/resumes/:id` | Private | Auto-save resume updates |
| `POST` | `/api/resumes/:id/duplicate` | Private | Duplicate an existing resume |
| `DELETE` | `/api/resumes/:id` | Private | Delete a resume |

### ATS Analysis (`/api/ats`)
| Method | Endpoint | Access | Description |
|---|---|---|---|
| `POST` | `/api/ats/analyze` | Private | Score resume against a Job Description (`{ resumeId, jobDescription }`) |

### Admin Operations (`/api/admin`)
| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/api/admin/stats` | Admin | Fetch system KPI metrics (users, resumes, avg score) |
| `GET` | `/api/admin/users` | Admin | List all registered users with role and resume count |
| `DELETE` | `/api/admin/users/:id` | Admin | Delete a user account and associated resumes |

---

## 📊 ATS Scoring Engine Formula

The heuristic engine (`server/src/services/atsAnalyzer.js`) calculates a score out of 100 based on industry screener heuristics:

```
Total ATS Score (100%) =
  ├── Keyword & Technical Skill Alignment (40%)  → Normalized token matching & synonyms
  ├── Measurable Impact & Metrics (15%)          → Numbers, percentages, currency, multipliers
  ├── Section Completeness (15%)                 → Experience, Skills, Education, Summary
  ├── Action Verbs & Composition (12%)           → Decisive verbs starting every bullet
  ├── Contact Information & Portfolio (10%)      → Email, phone, location, LinkedIn/GitHub
  └── Word Count & Density (8%)                  → Optimal length range (400–900 words)
```

---

## 🚀 Production Deployment

### Build the Frontend
```bash
npm run build --prefix client
```
This generates a minified, tree-shaken static bundle in `client/dist`.

### Run Production Server
```bash
npm start --prefix server
```

The app is pre-configured for seamless deployment on **Vercel** (frontend) and **Render / Railway / Heroku** (backend).

---

## 👤 Author

**Mohd Zaid**  
- **GitHub**: [@zaid154](https://github.com/zaid154)  
- **Portfolio**: [portfolio-zeta-drab-97.vercel.app](https://portfolio-zeta-drab-97.vercel.app/)  
- **Email**: [zaidm1323@gmail.com](mailto:zaidm1323@gmail.com)

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).
