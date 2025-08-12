import axios from "axios";
const API_BASE_URL = "http://localhost:5050";

export const fetchTickets = (userEmail, status, customerEmail) => {
  return axios.get(`${API_BASE_URL}/tickets`, {
    params: { userEmail, status, customerEmail }
  });
};

export const createTicket = (userEmail, subject, priority) => {
  return axios.post(`${API_BASE_URL}/tickets`, {
    userEmail,
    subject,
    priority
  });
};

export const updateTicketStatus = (id, userEmail, status) => {
  return axios.put(`${API_BASE_URL}/tickets/${id}/status`, {
    userEmail,
    status
  });
};
