import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";

function App() {
  const [status, setStatus] = useState("connecting");

  useEffect(() => {
    async function checkServer() {
      try {
        const response = await fetch("/api/health");
        if (!response.ok) throw new Error("request failed!");
        setStatus(await response.text());
      } catch {
        setStatus("cant connect to server");
      }
    }
    checkServer();
  }, []);

  return (
    <main>
      <h1>Schedule Manager</h1>
      <p>{status}</p>
    </main>
  );
}

createRoot(document.getElementById("root")!).render(<App />);
