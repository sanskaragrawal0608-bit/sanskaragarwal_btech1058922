# 📋 Task Management Kanban App

A robust, full-stack **Task Management Application** featuring a drag-and-drop Kanban board, secure user authentication, and a responsive dark-mode UI. Built using the **MERN Stack** (MongoDB, Express, React, Node.js).

---

## 🚀 Key Features

* **Drag-and-Drop Kanban:** Intuitive task movement across stages using `@hello-pangea/dnd`.
* **JWT Authentication:** Secure login and registration with stateless token management.
* **Full CRUD:** Create, read, update, and delete tasks with instant UI updates.
* **Dark Mode UI:** Modern, responsive design built with Tailwind CSS.
* **Persistent Storage:** Data persistence via MongoDB Atlas.

---

## 🛠️ Tech Stack Used

### Frontend
* **React.js (Vite):** High-performance frontend framework.
* **Tailwind CSS:** Modern utility-first CSS for responsive styling.
* **@hello-pangea/dnd:** Accessible library for Drag-and-Drop functionality.
* **Axios:** For handling HTTP requests.

### Backend
* **Node.js & Express.js:** RESTful API architecture.
* **MongoDB & Mongoose:** NoSQL database with schema validation.
* **JWT (JSON Web Tokens):** Secure, stateless authentication.
* **Bcrypt.js:** Password hashing for security.

---

## ⚙️ Installation & Setup

### 1. Backend Setup
Navigate to the backend directory and install dependencies:
```bash
cd backend
npm install
````

Configure Environment Variables:

Create a .env file in the backend/ directory:

Code snippet

```
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/taskapp
JWT_SECRET=your_super_secret_key
```

**Start the Server:**

Bash

```
npm run dev
```

### 2. Frontend Setup

Open a new terminal, navigate to the frontend directory, and install dependencies:

Bash

```
cd frontend
npm install
```

**Start the Development Server:**

Bash

```
npm run dev
```

_The app will be available at `http://localhost:5173`._

---

## 📡 API Overview

| **Method** | **Endpoint**         | **Description**        |
| ---------- | -------------------- | ---------------------- |
| **POST**   | `/api/auth/register` | Register a new user    |
| **POST**   | `/api/auth/login`    | Login & receive JWT    |
| **GET**    | `/api/tasks`         | Get all tasks for user |
| **POST**   | `/api/tasks`         | Create a new task      |
| **PUT**    | `/api/tasks/:id`     | Update task or status  |
| **DELETE** | `/api/tasks/:id`     | Delete a task          |

---

## 📸 Screenshots

![login/signup](./.screenshots/3.png)V
![login/dashboard](./.screenshots/2.png)
![profile](./.screenshots/1.png)
