import dbPromise from "../db.js";

export const findUserByEmail = async (email) => {
  const db = await dbPromise;
  return db.get("SELECT * FROM users WHERE email = ?", [email]);
};

export const getTicketsFromDB = async (user, status, customerEmail) => {
  const db = await dbPromise;

  let query = `
    SELECT tickets.*, users.email AS customer_email
    FROM tickets
    JOIN users ON tickets.customer_user_id = users.id
    WHERE 1=1
  `;
  const params = [];

  if (user.role === "customer") {
    query += " AND users.email = ?";
    params.push(user.email);
  } else if (customerEmail) {
    query += " AND users.email = ?";
    params.push(customerEmail);
  }

  if (status && status !== "all") {
    query += " AND tickets.status = ?";
    params.push(status);
  }

  return db.all(query, params);
};

export const insertTicket = async (user, subject, priority) => {
  const db = await dbPromise;

  const count = await db.get("SELECT COUNT(*) as total FROM tickets");
  const ticketId = `TT-${String(count.total + 1).padStart(4, "0")}`;
  const createdAt = new Date().toISOString();

  return db.run(
    "INSERT INTO tickets (ticket_id, customer_user_id, subject, priority, status, created_at) VALUES (?, ?, ?, ?, ?, ?)",
    [ticketId, user.id, subject, priority, "open", createdAt]
  );
};

export const updateTicketStatusInDB = async (id, status) => {
  const db = await dbPromise;
  return db.run("UPDATE tickets SET status = ? WHERE id = ?", [status, id]);
};