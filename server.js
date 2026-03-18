require("dotenv").config();
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);

// ✅ FIXED SOCKET CORS
const io = new Server(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"],
  },
});

// ✅ MongoDB connect
mongoose.connect(process.env.MONGO_URL)
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log(err));

// ✅ Schema
const Message = mongoose.model("Message", {
  room: String,
  user: String,
  message: String,
  time: String,
});

// ✅ Get old messages
app.get("/messages/:room", async (req, res) => {
  const messages = await Message.find({ room: req.params.room });
  res.json(messages);
});

// ✅ Socket
io.on("connection", (socket) => {
  console.log("User Connected");

  socket.on("join_room", (room) => {
    socket.join(room);
    console.log("Joined Room:", room);
  });

  socket.on("send_message", async (data) => {
    console.log("Message received:", data); // DEBUG

    await Message.create(data);

    // send to others
    socket.to(data.room).emit("receive_message", data);
  });

  socket.on("disconnect", () => {
    console.log("User Disconnected");
  });
});

// ✅ Start server
server.listen(process.env.PORT, () => {
  console.log("Server Running on port 5000");
});