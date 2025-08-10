import React, { useState } from "react";
import "../styles/Room.css";

export default function Room({ currentRoom, onSelectionRoom, rooms, onCreateRoom }) {
  const [showPopup, setShowPopup] = useState(false);
  const [newRoomName, setNewRoomName] = useState("");

  const handleCreateRoomClick = () => {
    const trimmed = newRoomName.trim()
    if(!trimmed) alert("room name cannot be empty")
    onCreateRoom(trimmed)
    setShowPopup(false);
    setNewRoomName("");
  };
  return (
    <>
      <button onClick={() => setShowPopup(true)} className="create-room-btn">
        Create Room
      </button>
      {showPopup && (
        <div className="popup-overlay">
          <div className="popup">
            <h3>RoomName: </h3>
            <input
              type="text"
              value={newRoomName}
              onChange={(e) => setNewRoomName(e.target.value)}
              placeholder="Enter the room name"
              autoFocus
            />
          </div>
          <div className="popup-buttons">
            <button onClick={handleCreateRoomClick}>create</button>
            <button onClick={() => setShowPopup(false)}>Cancel</button>
          </div>
        </div>
      )}
      <div className="room-main-container">
        <div className="create-room-bar"></div>
        <br />
        <div className="room-cards-container">
          {rooms.map((room) => (
            <>
            <div className={`room-card ${room.name === currentRoom ? "active-room": ""}`} key={room._id} onClick={() => onSelectionRoom(room.name)} >
              {room.name}
             <small>Created By: {room.creator}</small> 
            </div>
             </>
          ))}
        </div>
        <br />
      </div>
    </>
  );
}
