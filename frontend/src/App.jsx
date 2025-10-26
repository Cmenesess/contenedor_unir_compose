// frontend/src/App.jsx
import { useEffect, useState } from 'react';

export default function App() {
  const [clients, setClients] = useState([]);
  const api = import.meta.env.VITE_API_URL;

  useEffect(() => {
    fetch(`${api}/api/clients`)
      .then(r => r.json())
      .then(setClients)
      .catch(console.error);
  }, [api]);

  return (
    <main style={{padding: 24}}>
      <h1>Gestión Financiera</h1>
      <ul>
        {clients.map(c => (
          <li key={c.id}>{c.name} — {c.email}</li>
        ))}
      </ul>
    </main>
  );
}
