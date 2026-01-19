# 🚀 Learning Fastify

![Node.js](https://img.shields.io/badge/Node.js-18%2B-green?logo=node.js)
![Fastify](https://img.shields.io/badge/Fastify-v5-blue?logo=fastify)
![MongoDB](https://img.shields.io/badge/MongoDB-NoSQL-green?logo=mongodb)
![License](https://img.shields.io/badge/License-ISC-lightgrey)
![Status](https://img.shields.io/badge/Status-Learning%20Project-yellow)
![Swagger](https://img.shields.io/badge/API-Swagger-green?logo=swagger)
![OpenAPI](https://img.shields.io/badge/OpenAPI-3.0-blue)

A **Fastify + MongoDB** learning project focused on building clean, fast, and scalable REST APIs.  
This repository is part of my backend learning journey using modern Node.js tools.

---

## ✨ Features

- ⚡ Fastify server with logging enabled
- 🍃 MongoDB integration using `@fastify/mongodb`
- ✅ Request & response validation using schemas
- 📦 Modular route structure
- 🔍 Simple CRUD APIs for users
- ♻️ Auto-reload during development with Nodemon
- 📘 Interactive API documentation using Swagger (OpenAPI)

---

## 🧰 Tech Stack

| Technology            | Description                       |
| --------------------- | --------------------------------- |
| **Node.js**           | JavaScript runtime                |
| **Fastify**           | Fast & low-overhead web framework |
| **MongoDB**           | NoSQL database                    |
| **@fastify/mongodb**  | MongoDB plugin for Fastify        |
| **Swagger (OpenAPI)** | API documentation                 |
| **Nodemon**           | Development auto-restart tool     |

---

## 📂 Project Structure

```

learning-fastify/
├── server.js
├── src/
│   └── routes/
│       └── user.js
├── .env
├── .env.example
├── package.json
└── README.md

```

---

## ⚙️ Getting Started

### 1️⃣ Clone the repository

```bash
git clone https://github.com/OwaisZakir/learning-fastify.git
cd learning-fastify
```

### 2️⃣ Install dependencies

```bash
npm install
```

### 3️⃣ Environment configuration

Create a `.env` file in the root directory:

```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/learning_fastify
```

> ⚠️ Never commit `.env` files. Use `.env.example` for reference.

---

### 4️⃣ Run the project

```bash
npm run dev
```

Server will start at:

```
http://localhost:3000
```

---

## 📘 Swagger API Documentation

Interactive API documentation is available via **Swagger UI**.

### 🔗 Swagger UI URL

```
http://localhost:3000/docs
```

### 🧪 You can:

- View all available endpoints
- Inspect request & response schemas
- Test APIs directly from the browser

---

## 📌 API Endpoints

### 🟢 Health Check

**GET** `/`

Response:

```json
{
  "message": "Welcome To Auth Service!"
}
```

---

### ➕ Create User

**POST** `/api/user`

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "123456"
}
```

---

### 📄 Get All Users

**GET** `/api/user`

---

### 🔍 Search Users by Name

**GET** `/api/user?q=john`

---

### 👤 Get User by ID

**GET** `/api/user/:id`

---

## ⚠️ Security Notice

- Passwords are stored as **plain text**
- This is **ONLY for learning purposes**
- In real-world applications:
  - Hash passwords using **bcrypt**
  - Add authentication (JWT)
  - Validate inputs more strictly

---

## 🛣️ Roadmap

- [ ] Password hashing with bcrypt
- [ ] JWT authentication
- [ ] Swagger security (JWT auth)
- [ ] Controller & service layer
- [ ] Centralized error handling
- [ ] Unit & integration testing

---

## 🧑‍💻 Author

**Owais Zakir**
Backend Developer (Learning Phase 🚀)

- GitHub: [@OwaisZakir](https://github.com/OwaisZakir)

---

## ⭐ Support

If you found this project helpful, consider giving it a ⭐
It really helps and motivates me to keep learning!
