export default function Filters({ statusFilter, setStatusFilter, isAdmin, customerFilter, setCustomerFilter }) {
  return (
    <div className="filters">
      <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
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
  );
}
