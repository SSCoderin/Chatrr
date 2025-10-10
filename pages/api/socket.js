import { Server } from "socket.io";
import { socketAuthMiddleware } from "../../middleware/socket.auth.middleware";

const userSocketMap = {};
let io;

export function getReceiverSocketId(userId) {
  return userSocketMap[userId];
}
export function getIo() {
  if (!io) throw new Error("Socket.IO not initialized");
  return io;
}

export default function handler(req, res) {
  if (!res.socket.server.io) {
    console.log("Initializing Socket.IO server...");

    const allowedOrigins = [
      "http://localhost:3000",
      "https://chatrr-chat.vercel.app",
    ];

    io = new Server(res.socket.server, {
      path: "/api/socket",
      cors: {
        origin: function (origin, callback) {
          if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
          } else {
            callback(new Error("CORS not allowed"));
          }
        },
        credentials: true,
      },
    });

    io.use(socketAuthMiddleware);

    io.on("connection", (socket) => {
      console.log("A user connected:", socket.user?.name || socket.id);

      const userId = socket.userId;
      if (userId) userSocketMap[userId] = socket.id;

      io.emit("getOnlineUsers", Object.keys(userSocketMap));

      socket.on("disconnect", () => {
        console.log("A user disconnected:", socket.user?.name || socket.id);
        if (userId) delete userSocketMap[userId];
        io.emit("getOnlineUsers", Object.keys(userSocketMap));
      });
    });

    res.socket.server.io = io;
  } else {
    io = res.socket.server.io;
  }

  res.end();
}
