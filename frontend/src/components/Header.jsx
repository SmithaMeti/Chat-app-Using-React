import { Link } from "react-router-dom";
import '../styles/Chat.css'

export default function Header({ username, onLogout }) {

  return (
    <div>
      <header className="chat-header">
        <Link to="/" className="chat-title">Welcome, {username}</Link>
          <button onClick={onLogout} className="logout">Logout</button>
      </header>
    </div>
  );
}
