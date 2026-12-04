import express from "express";
import { randomBytes } from "node:crypto";
import { addDays, parseISO, setHours } from "date-fns";
import { tz } from "@date-fns/tz";

type Reply = { name: string; slots: string[] };
type Group = {
  name: string;
  startDate: string;
  timeZone: string;
  calendar: string[][];
  replies: Map<string, Reply>;
};

const app = express();
const groups = new Map<string, Group>();
app.use(express.json());

function makeCalendar(startDate: string, timeZone: string) {
  const hours = [9, 10, 11, 12, 13, 14, 15, 16, 17];
  const firstDay = parseISO(startDate, { in: tz(timeZone) });
  return [0, 1, 2].map(offset => {
    const day = addDays(firstDay, offset);
    return hours.map(hour => new Date(setHours(day, hour)).toISOString());
  });
}

function scoreGroup(group: Group) {
  const counts: Record<string, number> = {};
  for (const slot of group.calendar.flat()) counts[slot] = 0;
  for (const reply of group.replies.values()) {
    for (const slot of reply.slots) counts[slot]++;
  }
  return { counts, total: group.replies.size, best: Math.max(...Object.values(counts)) };
}

app.get("/api/health", (_req, res) => {
  res.type("text").send("Server connected.");
});

app.post("/api/groups", (req, res) => {
  const { name, startDate } = req.body ?? {};
  if (typeof name !== "string" || !name.trim()) {
    return res.status(400).send("Enter a group name.");
  }

  const date = new Date(typeof startDate === "string" ? startDate : "");
  if (isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== startDate) {
    return res.status(400).send("Choose a valid start date.");
  }

  let timeZone: string;
  try {
    timeZone = new Intl.DateTimeFormat("en", { timeZone: req.body.timeZone }).resolvedOptions().timeZone;
  } catch {
    return res.status(400).send("Unknown time zone.");
  }

  let code;
  do {
    code = randomBytes(3).toString("hex").toUpperCase();
  } while (groups.has(code));

  groups.set(code, { name: name.trim(), startDate, timeZone, calendar: makeCalendar(startDate, timeZone), replies: new Map() });
  res.status(201).json({ code });
});

app.get("/api/groups/:code", (req, res) => {
  const group = groups.get(req.params.code.toUpperCase());
  if (!group) return res.status(404).send("Group not found. Check your invite code.");
  const reply = group.replies.get(req.get("X-Edit-Token") || "");
  res.set("Cache-Control", "no-store");
  res.json({
    name: group.name, startDate: group.startDate, timeZone: group.timeZone, calendar: group.calendar,
    reply: reply || null, results: scoreGroup(group)
  });
});

app.put("/api/groups/:code/availability", (req, res) => {
  const group = groups.get(req.params.code.toUpperCase());
  if (!group) return res.status(404).send("Group not found. Check your invite code.");
  const token = req.get("X-Edit-Token");
  const { name, slots } = req.body ?? {};
  if (!token) return res.status(400).send("Missing edit token.");
  if (typeof name !== "string" || !name.trim()) return res.status(400).send("Enter your name.");
  const choices = group.calendar.flat();
  if (!Array.isArray(slots) || slots.some(slot => !choices.includes(slot))) {
    return res.status(400).send("Choose times from this group's calendar.");
  }
  // use a token to distinguish people with same name (happened in test lol)
  group.replies.set(token, { name: name.trim(), slots: [...new Set<string>(slots)] });
  res.json(scoreGroup(group));
});

app.listen(3001, "127.0.0.1");
