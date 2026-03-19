const express = require("express");

const app = express();
const port = 4200;

app.get("/", (_req, res) => {
  res.json({ service: "cicd-deployment-demo", status: "running" });
});

app.get("/health", (_req, res) => {
  res.json({ ok: true, timestamp: new Date().toISOString() });
});

app.get("/logs", (_req, res) => {
  res.json([
    { level: "info", message: "deployment completed", source: "pipeline" },
    { level: "info", message: "healthcheck passed", source: "monitor" },
  ]);
});

app.listen(port, () => {
  console.log(`cicd-deployment-demo listening on ${port}`);
});
