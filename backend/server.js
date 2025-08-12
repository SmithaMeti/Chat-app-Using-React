const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const http = require("http");
const bcrypt = require("bcrypt");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"],
  },
});

app.use(cors());
app.use(express.json());

mongoose
  .connect("mongodb://127.0.0.1:27017/chatapp")
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB error:", err));


const userSchema = new mongoose.Schema({
  username: { type: String, unique: true, required: true },
  password: { type: String, required: true },
});

const messageSchema = new mongoose.Schema({
  room: { type: String, required: true },
  username: { type: String, required: true },
  message: { type: String, required: true },
  timeStamp: { type: Date, default: Date.now },
});

const roomSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  creator: { type: String, required: true },
  creatorAt: { type: Date, default: Date.now },
});

const User = mongoose.model("User", userSchema);
const Message = mongoose.model("Message", messageSchema);
const Room = mongoose.model("Room", roomSchema);


app.post("/register", async (req, res) => {
  const { username, password } = req.body;
  console.log("Register request body:", req.body);
  if (!username || !password)
    return res.status(404).json({ message: "Username and password are required" });

  try {
    const existingUser = await User.findOne({ username });
    if (existingUser)
      return res.status(409).json({ message: "Username already taken" });

    const hashPassword = await bcrypt.hash(password, 10);
    await new User({ username, password: hashPassword }).save();
    res.status(201).json({ message: "User registered successfully" });
  } catch (err) {
    console.error("Register error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

app.post("/login", async (req, res) => {
  const { username, password } = req.body;
  const user = await User.findOne({ username });

  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({ message: "Invalid username or password" });
  }
  res.status(200).json({ message: "Login successful" });
});


io.on("connection", async (socket) => {
  console.log("User connected:", socket.id);

  // Send all rooms on connect
  socket.on("get_rooms", async () => {
    try {
      const rooms = await Room.find({});
      socket.emit("room_list", rooms);
    } catch (err) {
      console.error("Error fetching rooms:", err);
    }
  });

  try {
    const rooms = await Room.find({});
    socket.emit("room_list", rooms);
  } catch (err) {
    console.error("Error fetching rooms:", err);
  }

  // Create a room
  socket.on("Create_room", async ({ name, creator }) => {
    try {
      const exists = await Room.findOne({ name });
      if (exists) {
        socket.emit("room_error", { message: "Room already exists" });
        return;
      }
      const newRoom = new Room({ name, creator });
      await newRoom.save();
      console.log("Room created:", newRoom);
      io.emit("room_created", newRoom);
    } catch (err) {
      console.error("Error creating room:", err);
      socket.emit("room_error", { message: "Server error" });
    }
  });

  socket.on("delete_room", async ({ roomId }) => {
    try {
      await Room.findByIdAndDelete(roomId);
      const rooms = await Room.find({});
      io.emit("room_list", rooms);
    } catch (err) {
      console.error("Error deleting room:", err);
      socket.emit("room_error", { message: "Server error" });
    }
  });

  // Join a room and send history
  socket.on("join_room", async (roomName) => {
    socket.join(roomName);
    console.log(`${socket.id} joined room ${roomName}`);

    try {
      const roomMessages = await Message.find({ room: roomName })
        .sort({ timeStamp: 1 })
        .limit(100);
      socket.emit("room_message_history", roomMessages);
    } catch (err) {
      console.error(`Error fetching messages for ${roomName}:`, err);
    }
  });

  // Send a message
  socket.on("send_message", async (msgData) => {
    try {
      if (!msgData.room || !msgData.username || !msgData.message) {
        socket.emit("room_error", { message: "Missing required fields" });
        return;
      }

      const msg = new Message({
        room: msgData.room,
        username: msgData.username,
        message: msgData.message,
        timeStamp: msgData.timeStamp || new Date(),
      });

      await msg.save();
      io.to(msgData.room).emit("receive_message", {
        room: msg.room,
        username: msg.username,
        message: msg.message,
        timeStamp: msg.timeStamp,
      });
    } catch (err) {
      console.error("Error saving message:", err);
      socket.emit("room_error", { message: "Failed to save message" });
    }
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

const PORT = 5000;
server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
