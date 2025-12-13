const cron = require("node-cron");
const fs = require("fs");
const path = require("path");
const sendMail = require("./mailer");

const filePath = path.join(__dirname, "../data/subscribers.json");

const messages = [
  "Believe in yourself 💪",
  "Every day is a new chance 🌱",
  "Small steps lead to big success 🚀",
  "You are capable of amazing things ✨",
];

function startScheduler() {
  console.log("⏰ Scheduler initialized");

  cron.schedule("* * * * *", async () => {
    console.log("📨 Sending motivation emails...");

    if (!fs.existsSync(filePath)) return;

    const subscribers = JSON.parse(fs.readFileSync(filePath, "utf8"));

    if (!subscribers.length) return;

    const message = messages[Math.floor(Math.random() * messages.length)];

    for (const email of subscribers) {
      await sendMail(email, "🌞 Daily Motivation", message);
    }
  });
}

module.exports = startScheduler;
