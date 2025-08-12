import express from "express";
import { getTicketsHandler, createTicketHandler, updateStatusHandler } from "../handlers/tickets.handlers.js";

const router = express.Router();

router.get("/", getTicketsHandler);
router.post("/", createTicketHandler);
router.put("/:id/status", updateStatusHandler);

export default router;