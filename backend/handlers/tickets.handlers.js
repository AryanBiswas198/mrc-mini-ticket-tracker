import { getTicketsController, createTicketController, updateStatusController } from "../controllers/tickets.controllers.js";

export const getTicketsHandler = async (req, res) => {
  try {
    const tickets = await getTicketsController(req.query);
    res.json(tickets);
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message || "Internal server error" });
  }
};

export const createTicketHandler = async (req, res) => {
  try {
    await createTicketController(req.body);
    res.json({ message: "Ticket created" });
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message || "Internal server error" });
  }
};

export const updateStatusHandler = async (req, res) => {
  try {
    await updateStatusController(req.params.id, req.body);
    res.json({ message: "Status updated" });
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message || "Internal server error" });
  }
};