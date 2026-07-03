# WorkDex ☕️✨

WorkDex is a premium, gamified productivity workspace designed to help students, developers, and professionals organize their tasks, track their study sessions, manage timers, and build positive routines. 

This repository houses a **Vite + React frontend** styled with **Tailwind CSS** and **Framer Motion**, powered by a **Node.js + Express backend** connecting to **MongoDB Atlas** with secure **JWT authentication** for custom multi-user states.

---

## 🌟 Key Features

*   **Custom User Accounts & Isolated State**: Secure registration and login using JSON Web Tokens (JWT) and hashed passwords (`bcryptjs`). Each user accesses their own customized dashboard, tasks, notes, and stats.
*   **Aesthetics & Theme**: Elegant visual design with glassmorphic cards, mesh gradients, floating animations, and full dark-mode synchronization.
*   **Advanced Task Management**: Create, edit, prioritize (high, medium, low), categorize (Work, Personal, Study, Health), and complete tasks with audio cues and confetti effects.
*   **Study Room**: Organize your learning by adding study subjects, logging time, and taking notes (mark important notes, search content, edit details).
*   **Pomodoro Focus Timer**: Customizable focus/break interval timer with browser-wide background sync.
*   **Important Date Tracker**: Log and repeat events, birthdays, once-off, or yearly anniversaries.
*   **Gamified Statistics & Leveling**: Earn points for focus sessions and completed tasks. Level up your profile, maintain daily streaks, and watch achievements grow.

---

## 🛠️ Technology Stack

| Layer | Technology | Key Uses |
| :--- | :--- | :--- |
| **Frontend** | **React 19 & Vite** | Fast rendering, hot reloading, modular layout |
| **Styling** | **Tailwind CSS** | Premium responsive grid system, dark mode adaptive |
| **Animation** | **Framer Motion** | Soft page shifts, spring gestures, form toggles |
| **State** | **Zustand** | Centralized global application store & localStorage sync |
| **Backend** | **Node.js & Express** | RESTful endpoint server, secure auth middleware |
| **Database** | **MongoDB Atlas** | Document storage, Mongoose schemas, persistent indexes |
| **Auth** | **jsonwebtoken & bcryptjs** | Signed JWT headers, password hashing |

---

## 📁 Repository Structure

```text
react-todo-list/
├── src/                      # React Frontend Source
│   ├── components/           # Reusable UI widgets & Route Guards
│   ├── pages/                # Page views (Tasks, Study, Pomodoro, Login, etc.)
│   ├── store/                # Zustand global state manager
│   ├── utils/                # API Client, sound controllers, helper scripts
│   ├── App.jsx               # App routing config
│   └── main.jsx              # App entry mount
├── todo-list/server/         # Express Node Backend Server
│   ├── config/               # DB connections
│   ├── controllers/          # Business logic handlers
│   ├── middleware/           # JWT auth gatekeepers
│   ├── models/               # Mongoose database models
│   ├── routes/               # Express endpoints routers
│   ├── package.json          # Server dependencies
│   └── server.js             # Main server entrypoint
├── package.json              # Client dependencies
└── tailwind.config.js        # Style tokens
```

---

## 🚀 Setup & Installation

### Prerequisite
Make sure you have [Node.js](https://nodejs.org) installed on your machine.

### 1. Database Setup (MongoDB Atlas)
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) and log in.
2. Spin up a new free cluster database.
3. Under Database Access, create a user with a secure password.
4. Copy your connection URL: `mongodb+srv://<username>:<password>@<cluster>.mongodb.net/...`
   *(Ensure you URL-encode passwords containing special characters like `@` as `%40`)*

### 2. Configure Backend Server
Navigate to the server directory and create a `.env` configuration file:

```bash
cd todo-list/server
```

Create a `.env` file inside `todo-list/server/` and fill in the details:
```env
PORT=5001
MONGO_URI=your_mongodb_connection_url_here
JWT_SECRET=choose_a_long_secret_key_here
JWT_EXPIRES_IN=7d
NODE_ENV=development
```

Install server packages and run backend dev environment:
```bash
npm install
npm run dev
```
The server starts listening on [http://localhost:5001](http://localhost:5001).

### 3. Configure Frontend Client
In a new terminal window, navigate to the project root directory:

```bash
cd react-todo-list
```

Install frontend packages and run Vite development server:
```bash
npm install
npm run dev
```
The app will run locally on [http://localhost:5173](http://localhost:5173) (or next available port).

---

## 📡 REST API Reference

| Method | Endpoint | Description | Protected? |
| :--- | :--- | :--- | :--- |
| **POST** | `/api/auth/register` | Create user account, returns user & JWT | No |
| **POST** | `/api/auth/login` | Login existing user, returns user & JWT | No |
| **GET** | `/api/auth/me` | Fetch active user credentials and all states | **Yes** |
| **GET** | `/api/tasks` | Get all tasks for active user | **Yes** |
| **POST** | `/api/tasks` | Create a new task | **Yes** |
| **PUT** | `/api/tasks/:id` | Update task details or complete state | **Yes** |
| **DELETE**| `/api/tasks/:id` | Remove a task | **Yes** |
| **POST** | `/api/study/sessions`| Log completed focus session | **Yes** |
| **POST** | `/api/study/subjects`| Create a study subject | **Yes** |
| **GET** | `/api/study/notes` | Fetch notes for subjects | **Yes** |
| **PUT** | `/api/user/settings` | Save toggle details (dark mode, sounds) | **Yes** |
| **PUT** | `/api/user/stats` | Save gamification progress (points, levels) | **Yes** |
