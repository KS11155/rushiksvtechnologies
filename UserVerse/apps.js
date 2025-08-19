const express = require('express');
const app = express();
// const port = process.env.PORT || 3000;
const port = process.env.PORT || 3002;

let users = [];

app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Handle form submission
app.post('/add-user', (req, res) => {
  const { username, email } = req.body;
  users.push({ username, email });
  res.redirect('/');
});

// Send user list to frontend
app.get('/users', (req, res) => {
  res.json(users);
});

app.listen(port, () => {
  console.log(`🚀 Server running at http://localhost:${port}`);
});
