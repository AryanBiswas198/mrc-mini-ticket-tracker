import { useState, useEffect } from "react";
import "./App.css";
import Header from "./components/Header";
import Filters from "./components/Filters";
import TicketForm from "./components/TicketForm";
import TicketTable from "./components/TicketTable";
import { fetchTickets, createTicket, updateTicketStatus } from "./api/apiClient";

export default function App() {
  const [userEmail, setUserEmail] = useState("admin@demo.com");
  const [tickets, setTickets] = useState([]);
  const [statusFilter, setStatusFilter] = useState("all");
  const [customerFilter, setCustomerFilter] = useState("");
  const [newTicket, setNewTicket] = useState({ subject: "", priority: "Low" });

  const loadTickets = async () => {
    const res = await fetchTickets(userEmail, statusFilter, customerFilter);
    setTickets(res.data);
  };

  useEffect(() => {
    loadTickets();
  }, [userEmail, statusFilter, customerFilter]);

  const handleCreateTicket = async () => {
    await createTicket(userEmail, newTicket.subject, newTicket.priority);
    setNewTicket({ subject: "", priority: "Low" });
    loadTickets();
  };

  const handleUpdateStatus = async (id, status) => {
    await updateTicketStatus(id, userEmail, status);
    loadTickets();
  };

  const isAdmin = userEmail === "admin@demo.com";

  return (
    <div className="app">
      <Header userEmail={userEmail} setUserEmail={setUserEmail} />
      <Filters
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
        isAdmin={isAdmin}
        customerFilter={customerFilter}
        setCustomerFilter={setCustomerFilter}
      />
      {!isAdmin && (
        <TicketForm
          newTicket={newTicket}
          setNewTicket={setNewTicket}
          createTicket={handleCreateTicket}
        />
      )}
      <TicketTable
        tickets={tickets}
        isAdmin={isAdmin}
        updateStatus={handleUpdateStatus}
      />
    </div>
  );
}
