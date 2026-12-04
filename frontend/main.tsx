import { useState, type FormEvent } from "react";
import { createRoot } from "react-dom/client";
import GroupPage from "./GroupPage";

function Home() {
  const [error, setError] = useState("");
  const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;

  async function createGroup(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    try {
      const response = await fetch("/api/groups", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: form.get("name"), startDate: form.get("startDate"), timeZone })
      });
      if (response.status === 400) {
        setError(await response.text());
        return;
      }
      if (!response.ok) throw new Error("Request Failed!");
      const { code } = await response.json();
      window.location.search = "?group=" + code;
    } catch {
      setError("Can't connect to server");
    }
  }

  return (
    <main>
      <h1>Schedule Manager</h1>
      <h2>Create a group</h2>
      <form onSubmit={createGroup}>
        <p><label>Group name <input name="name" required /></label></p>
        <p><label>Start date <input name="startDate" type="date" required /></label> ({timeZone})</p>
        <button>Create group</button>
        {error && <p role="alert">{error}</p>}
      </form>
      <h2>Join a group</h2>
      <form>
        <label>Invite code <input name="group" required /></label>{" "}
        <button>Join group</button>
      </form>
    </main>
  );
}

const code = new URLSearchParams(window.location.search).get("group");
const root = createRoot(document.getElementById("root")!);
if (code === null) {
  root.render(<Home />);
} else {
  root.render(<GroupPage code={code.trim().toUpperCase()} />);
}
