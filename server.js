const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 4000;

// Allow requests from the frontend only. In production, set FRONTEND_URL
// to your deployed Vercel/Netlify URL (e.g. https://taskflow-demo.vercel.app).
// Locally it falls back to Vite's default dev port.
const allowedOrigin = process.env.FRONTEND_URL || 'http://localhost:5173';
app.use(cors({ origin: allowedOrigin }));
app.use(express.json());

// In-memory "database" — resets whenever the server restarts or spins down.
// Good enough for a classroom demo; swap for a real database in production.
let tasks = [
  { id: 1, title: 'Deploy the backend to Render', done: false },
  { id: 2, title: 'Deploy the frontend to Vercel', done: false },
  { id: 3, title: 'Celebrate', done: false },
];
let nextId = 4;

// Health check — the first thing to test after deploying.
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'TaskFlow API is running' });
});

app.get('/api/tasks', (req, res) => {
  res.json(tasks);
});

app.post('/api/tasks', (req, res) => {
  const { title } = req.body || {};
  if (!title || !title.trim()) {
    return res.status(400).json({ error: 'Task title is required' });
  }
  const task = { id: nextId++, title: title.trim(), done: false };
  tasks.push(task);
  res.status(201).json(task);
});

app.patch('/api/tasks/:id', (req, res) => {
  const task = tasks.find((t) => t.id === Number(req.params.id));
  if (!task) return res.status(404).json({ error: 'Task not found' });
  task.done = !task.done;
  res.json(task);
});

app.delete('/api/tasks/:id', (req, res) => {
  tasks = tasks.filter((t) => t.id !== Number(req.params.id));
  res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`TaskFlow API listening on port ${PORT}`);
});
