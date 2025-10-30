const express = require("express");
const app = express();

const PORT = process.env.PORT || 80;

app.get("/", (req, res) => {
  res.send(`🚀 Node.js app is running on port ${PORT}!`);
});

app.get("/health", (req, res) => {
  res.json({ status: "ok", message: "Server is healthy ✅" });
});

app.listen(PORT, () => {
  console.log(`✅ Server started on port ${PORT}`);
});
