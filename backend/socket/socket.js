// socket/socket.js

const { Server } = require("socket.io");

// Stores: userId -> socketId
const onlineUsers = new Map();

const initializeSocket = (server) => {
  const io = new Server(server, {
    cors: {
      origin: "http://localhost:3000", // React frontend
      credentials: true,
      methods: ["GET", "POST"]
    }
  });

  io.on("connection", (socket) => {
    console.log("🟢 User Connected:", socket.id);

    // =========================
    // USER ONLINE
    // =========================
    socket.on("user-online", (userId) => {
      onlineUsers.set(userId, socket.id);

      console.log("Online Users:", [...onlineUsers.keys()]);

      io.emit("online-users", [...onlineUsers.keys()]);
    });

    // =========================
    // JOIN CHAT
    // =========================
    socket.on("join-chat", (chatId) => {
      socket.join(chatId);

      console.log(`${socket.id} joined room ${chatId}`);
    });

    // =========================
    // LEAVE CHAT
    // =========================
    socket.on("leave-chat", (chatId) => {
      socket.leave(chatId);

      console.log(`${socket.id} left room ${chatId}`);
    });

    // =========================
    // SEND MESSAGE
    // =========================
    socket.on("send-message", (message) => {

      /*
        message example

        {
            chatId,
            sender,
            text,
            image,
            createdAt
        }
      */

      io.to(message.chatId).emit("receive-message", message);
    });

    // =========================
    // TYPING
    // =========================
    socket.on("typing", (chatId) => {

      socket.to(chatId).emit("typing");

    });

    // =========================
    // STOP TYPING
    // =========================
    socket.on("stop-typing", (chatId) => {

      socket.to(chatId).emit("stop-typing");

    });

    // =========================
    // DISCONNECT
    // =========================
    socket.on("disconnect", () => {

      console.log("🔴 User Disconnected:", socket.id);

      for (const [userId, socketId] of onlineUsers.entries()) {

        if (socketId === socket.id) {
          onlineUsers.delete(userId);
          break;
        }

      }

      io.emit("online-users", [...onlineUsers.keys()]);
    });

  });

  return io;
};

module.exports = initializeSocket;