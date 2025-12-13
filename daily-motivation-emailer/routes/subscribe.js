const express = require("express");
const fs = require("fs");
const path = require("path");

const router = express.Router();
const filePath = path.join(__dirname, "../data/subscribers.json");

// Ensure data folder exists
fs.mkdirSync(path.dirname(filePath), { recursive: true });

// Test route
router.get("/", (req, res) => {
  res.send("📩 Subscription API is working");
});

router.post("/", (req, res) => {
  const { email } = req.body;
  if (!email) {
    return res.status(400).json({ message: "Email is required" });
  }

  let subscribers = [];

  if (fs.existsSync(filePath)) {
    try {
      const fileData = fs.readFileSync(filePath, "utf8");
      subscribers = fileData ? JSON.parse(fileData) : [];
    } catch (err) {
      subscribers = [];
    }
  }

  if (subscribers.includes(email)) {
    return res.json({ message: "Already subscribed" });
  }

  subscribers.push(email);
  fs.writeFileSync(filePath, JSON.stringify(subscribers, null, 2));

  res.json({ message: "✅ Subscription successful" });
});

module.exports = router;
