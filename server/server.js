const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

console.log("Server file started");

// In-memory storage (for demo)
let users = [];
let history = [];

/* =========================
   AUTH SYSTEM
========================= */

// REGISTER
app.post("/register", (req, res) => {
  const { email, password } = req.body;

  const existing = users.find(u => u.email === email);
  if (existing) {
    return res.status(400).json({ message: "User already exists" });
  }

  users.push({ email, password });
  res.json({ message: "Registered successfully" });
});

// LOGIN
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  const user = users.find(
    u => u.email === email && u.password === password
  );

  if (user) {
    res.json({ message: "Login success" });
  } else {
    res.status(400).json({ message: "Invalid credentials" });
  }
});

/* =========================
   ANALYZE HEALTH
========================= */

app.post("/analyze", (req, res) => {
  console.log("API HIT", req.body);

  const { sleep, exercise, screen, water, junk } = req.body;

  let score = 100;

  // CURRENT SCORE
  if (sleep < 5) score -= 20;
  if (exercise < 20) score -= 15;
  if (screen > 6) score -= 15;
  if (water < 2) score -= 10;
  if (junk === "yes") score -= 10;

  // STATUS
  let status =
    score > 80 ? "Healthy" :
    score > 50 ? "Moderate Risk" :
    "High Risk";

  // 🔮 FUTURE SIMULATION
  let futureScore = score;

  if (sleep < 5) futureScore -= 15;
  if (exercise < 20) futureScore -= 15;
  if (screen > 6) futureScore -= 15;
  if (water < 2) futureScore -= 10;
  if (junk === "yes") futureScore -= 10;

  if (futureScore < 0) futureScore = 0;

  let futureStatus =
    futureScore > 80 ? "Healthy" :
    futureScore > 50 ? "Moderate Risk" :
    "High Risk";

  // 💡 RECOMMENDATIONS
  let tips = [];

  if (sleep < 6)
    tips.push("Increase sleep to 7–8 hours");

  if (exercise < 30)
    tips.push("Do at least 30 mins exercise daily");

  if (screen > 5)
    tips.push("Reduce screen time below 5 hours");

  if (water < 2)
    tips.push("Drink 2–3 liters water");

  if (junk === "yes")
    tips.push("Avoid junk food");

  const result = {
    sleep,
    exercise,
    screen,
    water,
    junk,
    score,
    status,
    futureScore,
    futureStatus,
    tips,
    date: new Date()
  };

  history.push(result);

  res.json(result);
});

/* =========================
   HISTORY
========================= */

app.get("/history", (req, res) => {
  res.json(history);
});

/* =========================
   SERVER START (IMPORTANT)
========================= */

app.listen(5000, () => {
  console.log("🚀 Server running on http://localhost:5000");
});