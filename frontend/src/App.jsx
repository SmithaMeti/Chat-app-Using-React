import React, { useEffect, useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Login from "./components/Login";
import Register from "./components/Register";
import RoomsListPage from "./components/RoomsListPage";
import ChatRoomPage from "./components/ChatRoomPage";
import { io } from "socket.io-client";
import Header from "./components/Header";

const socket = io("http://localhost:5000");

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [rooms, setRooms] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUsername = localStorage.getItem('username');
    if (storedUsername) {
      setUsername(storedUsername);
      setIsLoggedIn(true);
    }

    socket.on("room_list", (allRooms) => setRooms(allRooms));
    socket.on("room_created", (newRoom) => {
      toast.success(`Room ${newRoom.name} created!`);
      socket.emit("get_rooms");
    });
    socket.on("room_error", (err) => toast.error(err.message));

    return () => {
      socket.off("room_list");
      socket.off("room_created");
      socket.off("room_error");
    };
  }, []);

  const handleLoginSuccess = (uname) => {
    setUsername(uname);
    setIsLoggedIn(true);
    localStorage.setItem('username', uname);
    socket.emit("get_rooms");
  };

  const handleLogout = () => {
    setUsername("");
    setIsLoggedIn(false);
    localStorage.removeItem('username');
  };

  const handleCreateRoom = (roomName) => {
    socket.emit("Create_room", { name: roomName, creator: username });
  };

  const handleDeleteRoom = (roomId) => {
    socket.emit("delete_room", { roomId });
  };

  return (
    <div className="App">
      {isLoggedIn && <Header username={username} onLogout={handleLogout} />}
      <Routes>
        <Route
          path="/"
          element={
            isLoggedIn ? (
              <RoomsListPage
                rooms={rooms}
                onCreateRoom={handleCreateRoom}
                onDeleteRoom={handleDeleteRoom}
              />
            ) : (
              <Login
                onLoginSuccess={handleLoginSuccess}
                switchToRegister={() => navigate("/register")}
              />
            )
          }
        />
        <Route
          path="/chat/:roomName"
          element={
            isLoggedIn ? (
              <ChatRoomPage username={username} onLogout={handleLogout} />
            ) : (
              <Login
                onLoginSuccess={handleLoginSuccess}
                switchToRegister={() => navigate("/register")}
              />
            )
          }
        />
        <Route path="/register" element={<Register />} />
      </Routes>
      <ToastContainer />
    </div>
  );
}

export default App;
