import { Link, useParams } from "react-router-dom";
import Chat from "./Chat";
import '../styles/Chat.css'

export default function ChatRoomPage({ username, onLogout }) {
  const { roomName } = useParams();

  return (
    <div>
      <Link to="/" className="back-btn">Back to Rooms</Link>
      <Chat username={username} onLogout={onLogout} currentRoom={roomName} />
    </div>
  );
}
