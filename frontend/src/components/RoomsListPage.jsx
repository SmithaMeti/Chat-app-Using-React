import React, { useEffect } from "react";
import Room from "./Room";
import { io } from "socket.io-client";

const socket = io("http://localhost:5000");

export default function RoomsListPage({ rooms, onCreateRoom, onDeleteRoom }) {
  useEffect(() => {
    socket.emit("get_rooms");
  }, []);

  return (
    <div>
      <Room
        rooms={rooms}
        onCreateRoom={onCreateRoom}
        onDeleteRoom={onDeleteRoom}
      />
    </div>
  );
}
