const express = require('express');
const app = express();
const cors = require('cors');
app.use(cors());

app.use(express.json());

// بيانات وهمية
let users = [
  { id: 1, name: 'Basmala' },
  { id: 2, name: 'Sara' },
];

// GET - جيب كل المستخدمين
app.get('/users', (req, res) => {
  res.json(users);
});

// POST - ضيف مستخدم جديد
app.post('/users', (req, res) => {
  const newUser = { id: users.length + 1, name: req.body.name };
  users.push(newUser);
  res.json(newUser);
});

// DELETE - امسح مستخدم
app.delete('/users/:id', (req, res) => {
  users = users.filter(u => u.id !== parseInt(req.params.id));
  res.json({ message: 'Deleted' });
});

// تشغيل السيرفر
app.listen(3000, () => {
  console.log('The server is working successfully http://localhost:3000');
});