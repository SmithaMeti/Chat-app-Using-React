import React, { useEffect, useState } from "react";
import Chat from "./components/Chat";
import Login from "./components/Login";
import Register from "./components/Register";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [mode, setMode] = useState("login");


  useEffect(() => {
    const storedUsername = localStorage.getItem('username')
    if(storedUsername) {
      setUsername(storedUsername)
      setIsLoggedIn(true)
    }
  },[])

  const handleLoginSuccess = (uname) => {
    setUsername(uname)
    setIsLoggedIn(true)
    localStorage.setItem('username',uname)
  }

  const handleLogout = () => {
    setUsername("")
    setIsLoggedIn(false)
    localStorage.removeItem('username')
    setMode("login")
  }
  return (
    <>
      {!isLoggedIn && mode === "login" && (
        <Login
          onLoginSuccess={handleLoginSuccess}
          switchToRegister={() => setMode("register")}
        />
      )}

      {!isLoggedIn && mode === "register" && (
        <Register switchToLogin={() => setMode("login")} />
      )}

      {isLoggedIn && <Chat username={username} onLogout={handleLogout} />}
    </>
  );
}

export default App;
