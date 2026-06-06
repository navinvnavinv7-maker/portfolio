# 🚀 Navin Portfolio

A full-stack MERN portfolio application showcasing projects, skills, and a live guestbook.

## 🌐 Live Demo

| | URL |
|---|---|
| 🖥️ Frontend | https://portfolio-navin6.vercel.app |
| ⚙️ Backend API | https://navin-portfolio-server.onrender.com/api/portfolio |
| 🐙 GitHub | https://github.com/navinvnavinv7-maker/portfolio |

> ⚠️ Backend is on Render free tier — first load may take 30–50 seconds to wake up.

---

## ✨ Features

- ⚛️ React frontend powered by Vite
- 🟢 Express backend serving portfolio data and guestbook messages
- 🍃 MongoDB Atlas cloud database for projects, skills, and messages
- 📖 Live guestbook — visitors can leave messages stored in MongoDB
- 🌗 Dark theme responsive UI
- 🚀 Deployed on Vercel + Render + MongoDB Atlas

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React.js, Vite, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Deployment | Vercel (frontend), Render (backend) |

---

## 📁 Project Structure

```
portfolio/
├── client/                  # React frontend (Vite)
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.jsx
│   │   │   ├── Hero.jsx
│   │   │   ├── SkillsSection.jsx
│   │   │   ├── ProjectsSection.jsx
│   │   │   └── Guestbook.jsx
│   │   ├── config.js        # API URL config
│   │   ├── App.jsx
│   │   └── index.css
│   └── package.json
│
├── server/                  # Node.js + Express backend
│   ├── models/
│   │   ├── Message.js
│   │   ├── Project.js
│   │   └── Skill.js
│   ├── routes/
│   │   ├── messages.js
│   │   └── portfolio.js
│   ├── server.js
│   ├── seed.js
│   └── package.json
│
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

---

## ⚙️ Prerequisites

- Node.js 18+ (or compatible)
- MongoDB running locally **or** MongoDB Atlas account

---

## 🚀 Setup & Run Locally

### 1. Clone the repository
```bash
git clone https://github.com/navinvnavinv7-maker/portfolio.git
cd portfolio
```

### 2. Install all dependencies
```bash
npm install
npm run install-all
```

### 3. Setup environment variables
```bash
# Create server/.env file:
MONGODB_URI=mongodb://localhost:27017/navin_portfolio
PORT=5000
NODE_ENV=development
```

### 4. Seed sample data
```bash
npm run seed
```

### 5. Run both frontend and backend
```bash
npm run dev
```

- Frontend: http://localhost:5173
- Backend API: http://localhost:5000

---

## 🔧 Run Separately

### Backend only
```bash
cd server
npm run dev
```

### Frontend only
```bash
cd client
npm run dev
```

---

## 🌍 Production Deployment

| Service | Platform | Config |
|---|---|---|
| Frontend | Vercel | Root: client, Build: npm run build |
| Backend | Render | Root: server, Start: node server.js |
| Database | MongoDB Atlas | Free M0 cluster |

### Environment Variables for Production

Render (Backend):
```
MONGODB_URI = mongodb+srv://<user>:<password>@cluster.mongodb.net/navin_portfolio
PORT = 5000
NODE_ENV = production
```

Vercel (Frontend):
```
VITE_API_URL = https://navin-portfolio-server.onrender.com
```

---

## 📝 Notes

- Keep .env local — never commit it
- .env.example is a safe template for required variables
- Render free tier sleeps after inactivity — first load takes ~30s
- MongoDB Atlas free tier — 512MB storage

---

## 👨‍💻 Author

**Navin V**
B.E. Information Technology — APEC College of Engineering and Technology
Anna University | R-2021

- Email: navinvnavinv7@gmail.com
- GitHub: github.com/navinvnavinv7-maker
- LinkedIn: linkedin.com/in/navin-navin-72330637a

---

## 📄 License

MIT License
