import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

export default function App() {
  const [userEmail, setUserEmail] = useState("admin@demo.com");
  const [tickets, setTickets] = useState([]);
  const [statusFilter, setStatusFilter] = useState("all");
  const [customerFilter, setCustomerFilter] = useState("");
  const [newTicket, setNewTicket] = useState({ subject: "", priority: "Low" });

  const fetchTickets = async () => {
    const res = await axios.get("http://localhost:5050/tickets", {
      params: { userEmail, status: statusFilter, customerEmail: customerFilter }
    });
    setTickets(res.data);
  };

  useEffect(() => {
    fetchTickets();
  }, [userEmail, statusFilter, customerFilter]);

  const createTicket = async () => {
    await axios.post("http://localhost:5050/tickets", {
      userEmail,
      subject: newTicket.subject,
      priority: newTicket.priority
    });
    setNewTicket({ subject: "", priority: "Low" });
    fetchTickets();
  };

  const updateStatus = async (id, status) => {
    await axios.put(`http://localhost:5050/tickets/${id}/status`, {
      userEmail,
      status
    });
    fetchTickets();
  };

  const isAdmin = userEmail === "admin@demo.com";

  return (
    <div className="app">
      <header className="header">
        <h1>🎫 MRC Ticket Tracker</h1>
        <select
          value={userEmail}
          onChange={(e) => setUserEmail(e.target.value)}
        >
          <option>admin@demo.com</option>
          <option>a@demo.com</option>
          <option>b@demo.com</option>
        </select>
      </header>

      <div className="filters">
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="all">All Status</option>
          <option value="open">Open</option>
          <option value="in-progress">In Progress</option>
          <option value="closed">Closed</option>
        </select>

        {isAdmin && (
          <input
            placeholder="Search by Customer Email"
            value={customerFilter}
            onChange={(e) => setCustomerFilter(e.target.value)}
          />
        )}
      </div>

      {!isAdmin && (
        <div className="create-ticket">
          <h2>Create New Ticket</h2>
          <div className="form-row">
            <input
              placeholder="Subject (min 10 chars)"
              value={newTicket.subject}
              onChange={(e) => setNewTicket({ ...newTicket, subject: e.target.value })}
            />
            <select
              value={newTicket.priority}
              onChange={(e) => setNewTicket({ ...newTicket, priority: e.target.value })}
            >
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>
            <button
              onClick={createTicket}
              disabled={newTicket.subject.length < 10}
            >
              Add
            </button>
          </div>
        </div>
      )}

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Ticket ID</th>
              {isAdmin && <th>Customer Email</th>}
              <th>Subject</th>
              <th>Priority</th>
              <th>Status</th>
              <th>Created At</th>
            </tr>
          </thead>
          <tbody>
            {tickets.map((t) => (
              <tr key={t.id}>
                <td className="mono">{t.ticket_id}</td>
                {isAdmin && <td>{t.customer_email}</td>}
                <td>{t.subject}</td>
                <td className={`priority-${t.priority.toLowerCase()}`}>{t.priority}</td>
                <td>
                  {isAdmin ? (
                    <select
                      value={t.status}
                      onChange={(e) => updateStatus(t.id, e.target.value)}
                    >
                      <option>open</option>
                      <option>in-progress</option>
                      <option>closed</option>
                    </select>
                  ) : (
                    t.status
                  )}
                </td>
                <td>{new Date(t.created_at).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
