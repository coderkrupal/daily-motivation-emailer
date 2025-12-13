require("dotenv").config();
const express = require("express");
const path = require("path");

const startScheduler = require("./utils/scheduler"); //  ADD THIS

const app = express();

app.use(express.json());

// serve frontend
app.use(express.static(path.join(__dirname, "public")));

// routes
app.use("/subscribe", require("./routes/subscribe"));

// test route
app.get("/test", (req, res) => {
  res.json({ ok: true });
});

// 🔥 START SCHEDULER
startScheduler();

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("🚀 Server running on port", PORT);
});
