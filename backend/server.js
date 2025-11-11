const express = require("express");
const fs = require("fs-extra");
const bcrypt = require("bcrypt");
const cors = require("cors");

const app = express();
const PORT = 5000;  // backend runs on 5000
const USERS_FILE = "users.json";

// Middleware
app.use(cors()); // allow React frontend to call backend
app.use(express.json());

// Helpers
async function getUsers() {
  try {
    const data = await fs.readFile(USERS_FILE, "utf-8");
    return JSON.parse(data);
  } catch {
    return [];
  }
}

async function saveUsers(users) {
  await fs.writeFile(USERS_FILE, JSON.stringify(users, null, 2));
}

// Signup
app.post("/signup", async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ message: "Username and password required" });

  const users = await getUsers();
  if (users.find(u => u.username === username)) return res.status(400).json({ message: "User already exists" });

  const hashed = await bcrypt.hash(password, 10);
  users.push({ username, password: hashed });
  await saveUsers(users);

  res.json({ message: "Signup successful" });
});

// Login
app.post("/login", async (req, res) => {
  const { username, password } = req.body;
  const users = await getUsers();
  const user = users.find(u => u.username === username);

  if (!user) return res.status(400).json({ message: "User not found" });

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) return res.status(400).json({ message: "Invalid password" });

  res.json({ message: `Welcome ${username}! You have entered the portal.` });
});

// Start server
app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`));
