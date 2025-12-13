// email logic
const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

function sendEmail(to, quote) {
  return transporter.sendMail({
    from: process.env.EMAIL_USER,
    to,
    subject: "🌞 Your Daily Motivation",
    text: quote,
  });
}

module.exports = sendEmail;
