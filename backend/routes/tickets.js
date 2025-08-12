import express from "express";
import dbPromise from "../db.js";

const router = express.Router();

// Get tickets
router.get("/", async (req, res) => {
  const { userEmail, status, customerEmail } = req.query;
  const db = await dbPromise;

  const user = await db.get("SELECT * FROM users WHERE email = ?", [userEmail]);
  if (!user) return res.status(400).json({ error: "Invalid user" });

  let query = `
    SELECT tickets.*, users.email AS customer_email
    FROM tickets
    JOIN users ON tickets.customer_user_id = users.id
    WHERE 1=1
  `;
  const params = [];

  if (user.role === "customer") {
    query += " AND users.email = ?";
    params.push(userEmail);
  } else if (customerEmail) {
    query += " AND users.email = ?";
    params.push(customerEmail);
  }

  if (status && status !== "all") {
    query += " AND tickets.status = ?";
    params.push(status);
  }

  const tickets = await db.all(query, params);
  res.json(tickets);
});

// Create ticket (Customer only)
router.post("/", async (req, res) => {
  try {
    const { userEmail, subject, priority } = req.body;
    const db = await dbPromise;

    const user = await db.get("SELECT * FROM users WHERE email = ?", [userEmail]);
    if (!user || user.role !== "customer") {
      return res.status(400).json({ error: "Only customers can create tickets" });
    }

    const count = await db.get("SELECT COUNT(*) as total FROM tickets");
    const ticketId = `TT-${String(count.total + 1).padStart(4, "0")}`;
    const createdAt = new Date().toISOString();

    const result = await db.run(
      "INSERT INTO tickets (ticket_id, customer_user_id, subject, priority, status, created_at) VALUES (?, ?, ?, ?, ?, ?)",
      [ticketId, user.id, subject, priority, "open", createdAt]
    );

    console.log("Inserted ticket:", result);

    res.json({ message: "Ticket created" });
  } catch (err) {
    console.error("Error creating ticket:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});


// Update status (Admin only)
router.put("/:id/status", async (req, res) => {
  const { userEmail, status } = req.body;
  const { id } = req.params;
  const db = await dbPromise;

  const user = await db.get("SELECT * FROM users WHERE email = ?", [userEmail]);
  if (!user || user.role !== "admin")
    return res.status(403).json({ error: "Only admin can update status" });

  await db.run("UPDATE tickets SET status = ? WHERE id = ?", [status, id]);
  res.json({ message: "Status updated" });
});

export default router;
