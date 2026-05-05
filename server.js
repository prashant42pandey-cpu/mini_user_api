const express = require("express");
const app = express();
const PORT = 3000;

// ─────────────────────────────────────────
//  In-memory data store
// ─────────────────────────────────────────
let users = [];
let nextId = 1;

// Hardcoded admin credentials
const ADMIN = {
  email: "admin@gmail.com",
  password: "1234",
};

// ─────────────────────────────────────────
//  Helper: build a standard JSON response
// ─────────────────────────────────────────
const response = (res, statusCode, payload) => {
  return res.status(statusCode).json({
    ...payload,
    time: new Date().toLocaleTimeString(),
  });
};

// ─────────────────────────────────────────
//  Global Middleware – Request Logger
// ─────────────────────────────────────────
app.use((req, res, next) => {
  const now = new Date().toLocaleTimeString();
  console.log(`Request received at: ${now}`);
  console.log(`${req.method} ${req.url}`);
  next();
});

// Parse JSON bodies
app.use(express.json());

// ─────────────────────────────────────────
//  Root Route
// ─────────────────────────────────────────
app.get("/", (req, res) => {
  return response(res, 200, { message: "Server Running" });
});

// ─────────────────────────────────────────
//  GET /users – Return all users
// ─────────────────────────────────────────
app.get("/users", (req, res) => {
  return response(res, 200, {
    message: "Users fetched successfully",
    count: users.length,
    users,
  });
});

// ─────────────────────────────────────────
//  GET /users/:id – Return a single user (Bonus)
// ─────────────────────────────────────────
app.get("/users/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const user = users.find((u) => u.id === id);

  if (!user) {
    return response(res, 404, { message: "User not found" });
  }

  return response(res, 200, { message: "User fetched successfully", user });
});

// ─────────────────────────────────────────
//  POST /users – Add a new user
// ─────────────────────────────────────────
app.post("/users", (req, res) => {
  const { name, email } = req.body;

  // Validate required fields
  if (!name || !email) {
    return response(res, 400, {
      message: "Both name and email are required",
    });
  }

  // Check for duplicate email
  const duplicate = users.find(
    (u) => u.email.toLowerCase() === email.toLowerCase()
  );
  if (duplicate) {
    return response(res, 409, {
      message: `Email '${email}' is already registered`,
    });
  }

  const newUser = { id: nextId++, name, email };
  users.push(newUser);

  return response(res, 201, {
    message: "User created successfully",
    user: newUser,
  });
});

// ─────────────────────────────────────────
//  DELETE /users/:id – Delete a user by ID
// ─────────────────────────────────────────
app.delete("/users/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = users.findIndex((u) => u.id === id);

  if (index === -1) {
    return response(res, 404, { message: "User not found" });
  }

  const deleted = users.splice(index, 1)[0];
  return response(res, 200, {
    message: "User deleted successfully",
    user: deleted,
  });
});

// ─────────────────────────────────────────
//  POST /login – Basic Authentication
// ─────────────────────────────────────────
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  // Validate required fields
  if (!email || !password) {
    return response(res, 400, { message: "All fields required" });
  }

  // Check credentials
  if (email === ADMIN.email && password === ADMIN.password) {
    return response(res, 200, { message: "Login Success" });
  }

  return response(res, 401, { message: "Invalid Credentials" });
});

// ─────────────────────────────────────────
//  404 Handler – Unknown Routes
// ─────────────────────────────────────────
app.use((req, res) => {
  return response(res, 404, { message: `Route '${req.url}' not found` });
});

// ─────────────────────────────────────────
//  Start Server
// ─────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n🚀 Server is running on http://localhost:${PORT}`);
  console.log("─────────────────────────────────────────");
  console.log("Available Routes:");
  console.log("  GET    /");
  console.log("  GET    /users");
  console.log("  GET    /users/:id");
  console.log("  POST   /users");
  console.log("  DELETE /users/:id");
  console.log("  POST   /login");
  console.log("─────────────────────────────────────────\n");
});

module.exports = app;
