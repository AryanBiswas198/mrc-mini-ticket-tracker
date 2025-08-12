export default function TicketForm({ newTicket, setNewTicket, createTicket }) {
  return (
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
        <button onClick={createTicket} disabled={newTicket.subject.length < 10}>
          Add
        </button>
      </div>
    </div>
  );
}
