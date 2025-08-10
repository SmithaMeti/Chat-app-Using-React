import React, { useEffect, useState } from "react";
import { io } from "socket.io-client";
import "../styles/Chat.css";
import Header from "./Header";
import Room from "./Room";

const socket = io("http://localhost:5000");

export default function Chat({ username, onLogout }) {
  const [currentRoom, setCurrentRoom] = useState(null);
  const [rooms, setRooms] = useState([]);
  const [chat, setChat] = useState([]);
  const [message, setMessage] = useState("");

  // Fetch rooms and listen to socket events
  useEffect(() => {
    socket.on("room_list", (allRooms) => setRooms(allRooms));
    socket.on("room_created", (room) => setRooms((prev) => [...prev, room]));
    socket.on("room_error", (err) => alert(err.message));

    socket.on("receive_message", (data) => {
      if (data.room === currentRoom) {
        setChat((prev) => [...prev, data]);
      }
    });

    socket.on("room_message_history", (messages) => {
      setChat(messages);
    });

    return () => {
      socket.off("room_list");
      socket.off("room_created");
      socket.off("room_error");
      socket.off("receive_message");
      socket.off("room_message_history");
    };
  }, [currentRoom]);

  // Join room when currentRoom changes
  useEffect(() => {
    if (currentRoom) {
      socket.emit("join_room", currentRoom);
    }

  },[currentRoom])

  const handleCreateRoom = (roomName) => {
    socket.emit("Create_room", { name: roomName, creator: username });
  };

  const sendMessage = () => {
    if (!message.trim() || !currentRoom) return;

    const messageData = {
      room: currentRoom,
      username,
      message,
      timeStamp: new Date(),
    };

    socket.emit("send_message", messageData);
    setMessage("");
  };

  return (
    <div className="whole-container">
      <div className="chat-container">
        <Header username={username} onLogout={onLogout} />

        {!currentRoom && (
          <Room
            currentRoom={currentRoom}
            rooms={rooms}
            onCreateRoom={handleCreateRoom}
            onSelectionRoom={setCurrentRoom}
          />
        )}

        {currentRoom && (
          <>
            <div className="room-header">
              <h3>Room: {currentRoom}</h3>
              <button
                onClick={() => {
                  setCurrentRoom(null);
                  setChat([]);
                }}
                className="leave-room-btn"
              >
                Leave Room
              </button>
            </div>

            <div className="chat-box">
              <div className="chat-messages">
                {chat.map((msg, index) => (
                  <>
                  <div
                    key={index}
                    className={`chat-message ${
                      msg.username === username ? "own-message" : ""
                    }`}
                  >
                    <strong>{msg.username}:</strong> {msg.message}
                    <div className="time">
                      {new Date(msg.timeStamp).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </div>
                  </div>
                    </>
                ))}
              </div>
              <div className="chat-input-area">
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Type your message..."
                  onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                />
                <button onClick={sendMessage} className="sendBtn">Send</button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
