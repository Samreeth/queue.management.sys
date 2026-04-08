const express = require("express");
const { db } = require("../db");

const router = express.Router();

const dbGet = (query, params = []) =>
  new Promise((resolve, reject) => {
    db.get(query, params, (err, row) => {
      if (err) {
        reject(err);
        return;
      }
      resolve(row);
    });
  });

const dbAll = (query, params = []) =>
  new Promise((resolve, reject) => {
    db.all(query, params, (err, rows) => {
      if (err) {
        reject(err);
        return;
      }
      resolve(rows);
    });
  });

const dbRun = (query, params = []) =>
  new Promise((resolve, reject) => {
    db.run(query, params, function onRun(err) {
      if (err) {
        reject(err);
        return;
      }
      resolve({ lastID: this.lastID, changes: this.changes });
    });
  });

router.post("/token", async (req, res) => {
  try {
    const maxToken = await dbGet("SELECT COALESCE(MAX(token_number), 0) AS max_token FROM tokens");
    const newTokenNumber = Number(maxToken.max_token) + 1;

    const currentServing = await dbGet(
      "SELECT id, token_number FROM tokens WHERE status = 'serving' ORDER BY token_number LIMIT 1"
    );
    const status = currentServing ? "waiting" : "serving";

    await dbRun("INSERT INTO tokens (token_number, status) VALUES (?, ?)", [newTokenNumber, status]);

    res.status(201).json({
      message: "Token created successfully",
      token: {
        token_number: newTokenNumber,
        status,
      },
    });
  } catch (error) {
    console.error("POST /token error:", error.message);
    res.status(500).json({ message: "Failed to create token" });
  }
});

router.get("/current", async (req, res) => {
  try {
    const current = await dbGet(
      "SELECT id, token_number, status, created_at FROM tokens WHERE status = 'serving' ORDER BY token_number LIMIT 1"
    );

    res.json({ current: current || null });
  } catch (error) {
    console.error("GET /current error:", error.message);
    res.status(500).json({ message: "Failed to fetch current token" });
  }
});

router.post("/next", async (req, res) => {
  try {
    await dbRun("BEGIN TRANSACTION");

    const currentServing = await dbGet(
      "SELECT id, token_number FROM tokens WHERE status = 'serving' ORDER BY token_number LIMIT 1"
    );

    if (currentServing) {
      await dbRun("UPDATE tokens SET status = 'completed' WHERE id = ?", [currentServing.id]);
    }

    const nextWaiting = await dbGet(
      "SELECT id, token_number FROM tokens WHERE status = 'waiting' ORDER BY token_number LIMIT 1"
    );

    if (nextWaiting) {
      await dbRun("UPDATE tokens SET status = 'serving' WHERE id = ?", [nextWaiting.id]);
      await dbRun("COMMIT");

      res.json({
        message: "Moved to next token",
        current: {
          token_number: nextWaiting.token_number,
          status: "serving",
        },
      });
      return;
    }

    await dbRun("COMMIT");
    res.json({
      message: "No waiting tokens",
      current: null,
    });
  } catch (error) {
    await dbRun("ROLLBACK").catch(() => {});
    console.error("POST /next error:", error.message);
    res.status(500).json({ message: "Failed to move to next token" });
  }
});

router.get("/queue", async (req, res) => {
  try {
    const queue = await dbAll(
      "SELECT id, token_number, status, created_at FROM tokens WHERE status = 'waiting' ORDER BY token_number"
    );

    res.json({ queue });
  } catch (error) {
    console.error("GET /queue error:", error.message);
    res.status(500).json({ message: "Failed to fetch queue" });
  }
});

module.exports = router;
