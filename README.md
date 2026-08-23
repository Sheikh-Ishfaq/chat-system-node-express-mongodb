# Chat System

A backend-focused chat system built using **Node.js, Express.js, MongoDB, and Mongoose**. The project demonstrates how to build a simple chat application with database integration and complete **CRUD (Create, Read, Update, Delete)** functionality for managing chat messages.

## 🚀 Features

- Create new chat messages
- View all chat messages
- View individual chat messages
- Update existing messages
- Delete messages
- MongoDB database integration
- Mongoose schema and model management
- RESTful Express.js routes
- Environment variable configuration using `.env`
- Server-side application using Node.js and Express.js

## 🛠️ Technologies Used

- **Node.js** – JavaScript runtime environment
- **Express.js** – Web application framework for Node.js
- **MongoDB** – NoSQL database for storing chat data
- **Mongoose** – ODM for MongoDB
- **dotenv** – Environment variable management
- **EJS** – Server-side templating, if applicable
- **HTML/CSS** – Frontend structure and styling, if applicable

## 📂 Project Structure

```text
chat-system/
│
├── models/
│   └── chat.js
│
├── public/
│
├── views/
│
├── .env
├── .gitignore
├── index.js
├── package.json
└── package-lock.json
```

> The exact structure may vary depending on the implementation.

## 🔄 CRUD Operations

The application implements the four fundamental database operations:

| Operation  | Description                             |
| ---------- | --------------------------------------- |
| **Create** | Add a new chat message to MongoDB       |
| **Read**   | Retrieve and display chat messages      |
| **Update** | Modify an existing chat message         |
| **Delete** | Remove a chat message from the database |

## ⚙️ Installation

### 1. Clone the repository

```bash
git clone https://github.com/your-username/your-repository-name.git
```

### 2. Navigate to the project

```bash
cd chat-system
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory:

```env
MONGODB_URI=your_mongodb_connection_string
PORT=3000
```

Make sure `.env` is included in `.gitignore` so your database credentials are not exposed.

### 5. Start the application

```bash
node index.js
```

If a start script is configured in `package.json`, you can use:

```bash
npm start
```

The application will run on:

```text
http://localhost:3000
```

## 🗄️ Database

The application uses **MongoDB** to store chat information and **Mongoose** to define schemas, models, and interact with the database.

A typical chat document can contain information such as:

```javascript
{
  from: "User 1",
  to: "User 2",
  message: "Hello!",
  createdAt: Date
}
```

## 🔐 Environment Variables

Sensitive configuration such as the MongoDB connection string is stored in `.env`.

Example:

```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/chatapp
```

**Never commit your `.env` file to GitHub.**

## 🎯 Learning Outcomes

This project helped demonstrate practical understanding of:

- Node.js backend development
- Express.js routing
- MongoDB database operations
- Mongoose models and schemas
- CRUD operations
- RESTful API concepts
- Environment variable management
- Connecting a Node.js application to MongoDB

## 🔮 Future Improvements

Possible improvements include:

- User authentication and authorization
- Real-time messaging using Socket.IO
- Private and group chats
- Message timestamps
- Message search
- Online/offline user status
- Improved UI/UX
- Message notifications

## 👨‍💻 Author

**Ishfaq Ahammad Sheikh**

Computer Science Engineer | Full-Stack Developer | AI/ML Learner

---

⭐ If you find this project useful, consider giving the repository a star!
