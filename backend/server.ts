import express from "express";
import { randomBytes } from "node:crypto";

const app = express();
const groups = new Map<string, { name: string; startDate: string }>();
app.use(express.json());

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

  let code;
  do {
    code = randomBytes(3).toString("hex").toUpperCase();
  } while (groups.has(code));

  groups.set(code, { name: name.trim(), startDate });
  res.status(201).json({ code });
});

app.get("/api/groups/:code", (req, res) => {
  const group = groups.get(req.params.code.toUpperCase());
  if (!group) return res.status(404).send("Group not found. Check your invite code.");
  res.json(group);
});

app.listen(3001, "127.0.0.1");
