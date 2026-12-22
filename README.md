# Task Management System

A RESTful API built using **Node.js, Express.js, and MongoDB** to manage tasks. This project supports creating, viewing, updating, and deleting tasks.

## 🚀 Live Demo

**Live API:** https://task-management-system-epzw.onrender.com

## 🛠️ Technologies Used

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- Postman
- Git & GitHub
- Render

## ✨ Features

- Create new tasks
- Retrieve all tasks
- Retrieve tasks by ID
- Update existing tasks
- Delete tasks
- MongoDB database integration
- REST API architecture

## 📁 Project Structure

```text
task-management-system/
│
├── config/
│   └── db.js
│
├── controllers/
│   └── taskController.js
│
├── models/
│   └── taskModel.js
│
├── routes/
│   └── taskRoutes.js
│
├── postman/
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

## ⚙️ Installation and Setup

1. Clone the repository:

```bash
git clone https://github.com/sanarajini/task-management-system.git
```

2. Navigate to the project folder:

```bash
cd task-management-system
```

3. Install dependencies:

```bash
npm install
```

4. Create a `.env` file and configure your MongoDB connection string using the environment variable expected by `config/db.js`.

5. Start the server:

```bash
npm start
```

Server runs locally at:

`http://localhost:5000`

## 🔗 API Endpoints

Base URL:

`https://task-management-system-epzw.onrender.com`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/:id` | Get a task by ID |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

## 📝 Sample Request Body

For creating a task:

```json
{
  "title": "Complete Project",
  "description": "Finish Task Management System",
  "completed": false
}
```

## 🧪 API Testing

All API endpoints were tested using **Postman**.

## ☁️ Deployment

The backend API is deployed using **Render**, and the database is hosted on **MongoDB Atlas**.

## 🔒 Environment Variables

Sensitive information is stored in the `.env` file.

- Never upload `.env` to GitHub.
- Keep MongoDB credentials private.
- Use `.env.example` with placeholder values only.

## 👩‍💻 Author

**Sana Rajini**

GitHub: https://github.com/sanarajini

## 📌 Project

She Builds – Milestone 3

Task Management System using Node.js, Express.js, and MongoDB.
