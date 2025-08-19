const express = require('express');
const app = express();
const port = process.env.PORT || 3002;

console.log("✅ Starting UserVerse server...");

let users = [];

app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.post('/add-user', (req, res) => {
  console.log("📥 Received form submission:", req.body);
  const { username, email } = req.body;
  users.push({ username, email });
  res.redirect('/');
});

app.get('/users', (req, res) => {
  console.log("📤 Sending user list");
  res.json(users);
});

app.listen(port, () => {
  console.log(`🚀 Server running at http://localhost:${port}`);
});
