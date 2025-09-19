const express = require('express');
const bodyParser = require('body-parser');
const nodemailer = require('nodemailer');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.static('public'));

// Email transporter setup
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

// Handle registration form
app.post('/register', (req, res) => {
  const { name, email, phone, course } = req.body;
  console.log(`📩 New registration: ${name}, ${email}, ${phone}, ${course}`);

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: email,
    subject: `Welcome to ${course} Course`,
    text: `Hi ${name},\n\nThanks for registering for the ${course} course.\nHere is your syllabus: ${process.env.SYLLABUS_LINK}\n\nBest regards,\nRushik SV Technologies`
  };

  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      console.error('❌ Email error:', error.message);
      res.status(500).send('<h3>Failed to send email. Please try again later.</h3>');
    } else {
      console.log('✅ Email sent:', info.response);
      res.send('<h3>Registration successful! Check your email for the syllabus.</h3>');
    }
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
