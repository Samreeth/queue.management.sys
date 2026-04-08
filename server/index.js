const express = require("express");
const cors = require("cors");
const { initDb } = require("./db");
const tokenRoutes = require("./routes/tokens");

const app = express();
const PORT = process.env.PORT || 5000;

initDb();

process.on("unhandledRejection", (reason) => {
  console.error("Unhandled Promise Rejection:", reason);
  process.exit(1);
});

process.on("uncaughtException", (error) => {
  console.error("Uncaught Exception:", error);
  process.exit(1);
});

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Queue Management API is running" });
});

app.use("/", tokenRoutes);

app.use((err, req, res, next) => {
  console.error("Express error middleware:", err);
  res.status(500).json({ message: "Internal server error" });
});

const server = app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`);
});

server.on("error", (error) => {
  if (error && error.code === "EADDRINUSE") {
    console.error(`Port ${PORT} is already in use. Stop the other process or run with a different PORT.`);
    process.exit(1);
  }

  console.error("Server failed to start:", error);
  process.exit(1);
});
