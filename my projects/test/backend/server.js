require('dotenv').config();
const express = require('express');
const http = require('http');
const WebSocket = require('ws');
const jwt = require('jsonwebtoken');
const cors = require('cors');

const SECRET = process.env.SECRET || 'mysecret';
const PORT_WS = 3000;
const PORT_AUTH = 3001;

const app = express();
app.use(cors());
app.use(express.json());

// Auth endpoint
app.post('/login', (req, res) => {
  const { username } = req.body;
  if (!username) return res.status(400).json({ error: 'username required' });
  const token = jwt.sign({ username }, SECRET, { expiresIn: '1h' });
  res.json({ token });
});

app.listen(PORT_AUTH, () => console.log(`Auth server running on http://localhost:${PORT_AUTH}`));

// WebSocket server
const wss = new WebSocket.Server({ port: PORT_WS });
console.log(`WebSocket server running on ws://localhost:${PORT_WS}`);

const clients = new Map(); // ws -> username

wss.on('connection', (ws, req) => {
  // Token yoxlaması CONNECT zamanı (query param / header də istifadə edə bilərsən)
  ws.on('message', (msg) => {
    try {
      const data = JSON.parse(msg);

      if (data.type === 'connect') {
        const token = data.token;
        if (!token) return ws.close(4001, 'Token missing');

        try {
          const payload = jwt.verify(token, SECRET);
          clients.set(ws, payload.username);

          // System mesaj: join
          broadcast({
            user: 'System',
            message: `${payload.username} joined the chat`,
            time: new Date().toLocaleTimeString()
          });

          ws.send(JSON.stringify({ user: 'System', message: 'Connected!', time: new Date().toLocaleTimeString() }));
        } catch (err) {
          return ws.close(4002, 'Invalid token');
        }
      } else if (data.type === 'chat') {
        const username = clients.get(ws);
        if (!username) return ws.close(4003, 'Not authorized');

        broadcast({
          user: username,
          message: data.message,
          time: new Date().toLocaleTimeString()
        });
      }
    } catch (e) {
      console.error('Invalid message', e);
    }
  });

  ws.on('close', () => {
    const username = clients.get(ws);
    if (username) {
      broadcast({
        user: 'System',
        message: `${username} left the chat`,
        time: new Date().toLocaleTimeString()
      });
      clients.delete(ws);
    }
  });
});

// Broadcast to all clients
function broadcast(msg) {
  const data = JSON.stringify(msg);
  for (const client of clients.keys()) {
    if (client.readyState === WebSocket.OPEN) client.send(data);
  }
}
