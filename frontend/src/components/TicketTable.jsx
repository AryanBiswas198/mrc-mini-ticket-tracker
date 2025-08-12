export default function TicketTable({ tickets, isAdmin, updateStatus }) {
  return (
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
                  <select value={t.status} onChange={(e) => updateStatus(t.id, e.target.value)}>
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
  );
}
