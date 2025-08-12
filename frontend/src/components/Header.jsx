export default function Header({ userEmail, setUserEmail }) {
  return (
    <header className="header">
      <h1>🎫 MRC Ticket Tracker</h1>
      <select value={userEmail} onChange={(e) => setUserEmail(e.target.value)}>
        <option>admin@demo.com</option>
        <option>a@demo.com</option>
        <option>b@demo.com</option>
      </select>
    </header>
  );
}
