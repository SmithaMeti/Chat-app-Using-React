export default function Header({ username, onLogout }) {

  return (
    <div>
      <header className="chat-header">
        <h2 className="chat-title">Welcome, {username}</h2>
          <button onClick={onLogout} className="logout">Logout</button>
      </header>
    </div>
  );
}
