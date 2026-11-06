import express from "express";

const app = express();

app.get("/api/health", (_req, res) => {
  res.type("text").send("Server connected.");
});

app.listen(3001, "127.0.0.1");
