import { findUserByEmail, getTicketsFromDB, insertTicket, updateTicketStatusInDB } from "../services/tickets.services.js";

export const getTicketsController = async ({ userEmail, status, customerEmail }) => {
  const user = await findUserByEmail(userEmail);
  if (!user) throw { status: 400, message: "Invalid user" };

  return await getTicketsFromDB(user, status, customerEmail);
};

export const createTicketController = async ({ userEmail, subject, priority }) => {
  const user = await findUserByEmail(userEmail);
  if (!user || user.role !== "customer") {
    throw { status: 400, message: "Only customers can create tickets" };
  }
  await insertTicket(user, subject, priority);
};

export const updateStatusController = async (id, { userEmail, status }) => {
  const user = await findUserByEmail(userEmail);
  if (!user || user.role !== "admin") {
    throw { status: 403, message: "Only admin can update status" };
  }
  await updateTicketStatusInDB(id, status);
};