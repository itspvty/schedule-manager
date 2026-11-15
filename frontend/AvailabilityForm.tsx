import { useState, type FormEvent } from "react";
import { format, parseISO } from "date-fns";
import "./calendar.css";

export type Reply = { name: string; slots: string[] };
type Props = { code: string; calendar: string[][]; reply: Reply | null };

export default function AvailabilityForm({ code, calendar, reply }: Props) {
  const [name, setName] = useState(reply?.name || "");
  const [slots, setSlots] = useState<string[]>(reply?.slots || []);
  const [message, setMessage] = useState("");
  const saving = message === "Saving...";

  function toggle(slot: string) {
    if (slots.includes(slot)) {
      setSlots(slots.filter(time => time !== slot));
    } else {
      setSlots([...slots, slot]);
    }
  }

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("Saving...");
    try {
      const key = "edit-" + code;
      let token = localStorage.getItem(key);
      if (!token) {
        token = crypto.getRandomValues(new Uint32Array(4)).join("-");
        localStorage.setItem(key, token);
      }
      const response = await fetch("/api/groups/" + code + "/availability", {
        method: "PUT",
        headers: { "Content-Type": "application/json", "X-Edit-Token": token },
        body: JSON.stringify({ name, slots })
      });
      if (response.ok) setMessage("Availability saved.");
      else setMessage((await response.text()) || "Could not save your availability.");
    } catch {
      setMessage("Could not save your availability.");
    }
  }

  return (
    <form onSubmit={save} onChange={() => setMessage("")}>
      <h2>Your availability</h2>
      <label>Your name <input required value={name} disabled={saving} onChange={e => setName(e.target.value)} /></label>
      <p>Check the hours you can meet in your group's time zone. Leave all hours blank if none work.</p>
      <div className="days">
        {calendar.map(day => (
          <fieldset key={day[0]} disabled={saving}>
            <legend>{format(parseISO(day[0]), "EEE, MMM d")}</legend>
            {day.map(slot => (
              <label key={slot}>
                <input type="checkbox" checked={slots.includes(slot)} onChange={() => toggle(slot)} />
                {format(parseISO(slot), "h a")}
              </label>
            ))}
          </fieldset>
        ))}
      </div>
      <button disabled={saving}>Save availability</button>
      <p role="status">{message}</p>
    </form>
  );
}
