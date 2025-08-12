import React, { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import "../styles/Room.css";

export default function Room({
  rooms,
  onCreateRoom,
  onDeleteRoom,
}) {
  const [showPopup, setShowPopup] = useState(false);
  const [newRoomName, setNewRoomName] = useState("");

  const handleCreateRoomClick = () => {
    const trimmed = newRoomName.trim();
    if (!trimmed) {
      toast.error("Room name cannot be empty");
      return;
    }
    onCreateRoom(trimmed);
    setShowPopup(false);
    setNewRoomName("");
  };

  const handleDeleteRoom = (roomId) => {
    onDeleteRoom(roomId);
  };

  return (
    <>
      <button onClick={() => setShowPopup(true)} className="create-room-btn">
        Create Room
      </button>
      {showPopup && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Create New Room</h3>
            <input
              type="text"
              value={newRoomName}
              onChange={(e) => setNewRoomName(e.target.value)}
              placeholder="Enter room name"
              autoFocus
            />
            <div className="modal-buttons">
              <button onClick={() => setShowPopup(false)}>Cancel</button>
              <button onClick={handleCreateRoomClick}>Create</button>
            </div>
          </div>
        </div>
      )}
      <div className="room-main-container">
        <div className="create-room-bar"></div>
        <br />
        <div className="room-cards-container">
          {rooms.map((room) => (
            <div className={`room-card`} key={room._id}>
              <Link to={`/chat/${room.name}`} className="room-link">{room.name}</Link>
              <small>Created By: {room.creator}</small>
              <button
                onClick={() => handleDeleteRoom(room._id)}
                className="delete-btn"
              >
                X
              </button>
            </div>
          ))}
        </div>
        <br />
      </div>
    </>
  );
}
