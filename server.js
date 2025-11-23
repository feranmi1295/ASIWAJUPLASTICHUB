const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const PORT = 3000;

app.use(express.static('public'));
app.use(express.json());

const DB_FILE = path.join(__dirname, 'messages.json');

function loadMessages() {
  try {
    return JSON.parse(fs.readFileSync(DB_FILE));
  } catch (e) {
    return [];
  }
}

function saveMessage(msg) {
  const messages = loadMessages();
  messages.push({ ...msg, receivedAt: new Date().toISOString() });
  fs.writeFileSync(DB_FILE, JSON.stringify(messages, null, 2));
}

app.get('/products', (req, res) => {
  res.json(['Plate','Bucket','Basket','Plastic Spoon','Broom','Different Kinds of Cups']);
});

app.post('/contact', (req, res) => {
  const { name, message } = req.body;
  if (!name || !message) return res.status(400).json({ error: 'Missing fields' });
  saveMessage({ name, message });
  res.json({ ok: true });
});

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
