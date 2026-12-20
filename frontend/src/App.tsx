import { useEffect, useState } from "react";

export default function App() {
  const [status, setStatus] = useState("checking...");

  useEffect(() => {
    fetch("http://localhost:8000/health")
      .then((r) => r.json())
      .then((d) => setStatus(d.status))
      .catch(() => setStatus("backend not reachable"));
  }, []);

  return (
    <div style={{ padding: 32 }}>
      <h1>AlgoMetrics</h1>
      <p>Learn • Practice • Improve</p>
      <p>Backend status: {status}</p>
    </div>
  );
}