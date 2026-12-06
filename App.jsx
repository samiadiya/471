import { useEffect, useState } from 'react';
import './App.css';

// This is the ONE line that changes between local dev and production.
// Locally it falls back to the backend running on your machine.
// In production, the build tool bakes in VITE_API_URL from the
// environment variable you set in the Vercel project dashboard.
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchTasks();
  }, []);

  async function fetchTasks() {
    try {
      setLoading(true);
      const res = await fetch(`${API_URL}/api/tasks`);
      if (!res.ok) throw new Error('Failed to load tasks');
      const data = await res.json();
      setTasks(data);
      setError('');
    } catch (err) {
      setError('Could not reach the backend. Check that VITE_API_URL is correct and the API is running.');
    } finally {
      setLoading(false);
    }
  }

  async function addTask(e) {
    e.preventDefault();
    if (!newTask.trim()) return;
    const res = await fetch(`${API_URL}/api/tasks`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: newTask }),
    });
    const task = await res.json();
    setTasks((prev) => [...prev, task]);
    setNewTask('');
  }

  async function toggleTask(id) {
    const res = await fetch(`${API_URL}/api/tasks/${id}`, { method: 'PATCH' });
    const updated = await res.json();
    setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
  }

  async function deleteTask(id) {
    await fetch(`${API_URL}/api/tasks/${id}`, { method: 'DELETE' });
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  return (
    <div className="app">
      <h1>TaskFlow</h1>
      <p className="subtitle">A tiny full-stack demo, deployed by you.</p>

      {error && <p className="error">{error}</p>}

      <form onSubmit={addTask} className="task-form">
        <input
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Add a task..."
        />
        <button type="submit">Add</button>
      </form>

      {loading ? (
        <p>Loading tasks...</p>
      ) : (
        <ul className="task-list">
          {tasks.map((task) => (
            <li key={task.id} className={task.done ? 'done' : ''}>
              <span onClick={() => toggleTask(task.id)}>{task.title}</span>
              <button onClick={() => deleteTask(task.id)} aria-label="Delete task">
                ✕
              </button>
            </li>
          ))}
        </ul>
      )}

      <footer>
        Talking to API at <code>{API_URL}</code>
      </footer>
    </div>
  );
}

export default App;
