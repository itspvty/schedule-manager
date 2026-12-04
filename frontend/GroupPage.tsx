import { useEffect, useState } from "react";
import AvailabilityForm, { type Reply } from "./AvailabilityForm";
import type { Results } from "./AvailabilityCalendar";

type Group = { name: string; startDate: string; timeZone: string; calendar: string[][]; reply: Reply | null; results: Results };

export default function GroupPage({ code }: { code: string }) {
  const [group, setGroup] = useState<Group | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadGroup() {
      if (!/^[0-9A-F]{6}$/.test(code)) {
        setError("Enter the six characters from your invite code.");
        return;
      }
      try {
        const response = await fetch("/api/groups/" + code, {
          headers: { "X-Edit-Token": localStorage.getItem("edit-" + code) || "" }
        });
        if (response.status === 404) {
          setError(await response.text());
          return;
        }
        if (!response.ok) throw new Error("request failed!");
        setGroup(await response.json());
      } catch {
        setError("cant connect to server");
      }
    }
    loadGroup();
  }, [code]);

  const inviteLink = window.location.origin + "/?group=" + code;
  return (
    <main>
      <a href="/">Home</a>
      {group ? (
        <>
          <h1>{group.name}</h1>
          <p>Start date: {group.startDate} ({group.timeZone})</p>
          <p>Invite code: {code}</p>
          <p>Invite link: <a href={inviteLink}>{inviteLink}</a></p>
          <AvailabilityForm code={code} calendar={group.calendar} reply={group.reply} results={group.results} />
        </>
      ) : <p>{error || "Loading group..."}</p>}
    </main>
  );
}
