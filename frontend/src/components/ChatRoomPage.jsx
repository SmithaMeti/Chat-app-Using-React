import React from "react";
import { Link, useParams } from "react-router-dom";
import Chat from "./Chat";

export default function ChatRoomPage({ username, onLogout }) {
  const { roomName } = useParams();

  return (
    <div>
      <Link to="/">Back to Rooms</Link>
      <Chat username={username} onLogout={onLogout} currentRoom={roomName} />
    </div>
  );
}
