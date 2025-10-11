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

    io = new Server(res.socket.server, {
      path: "/api/socket",
      cors: {
        origin: (origin, callback) => {
          callback(null, true);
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

export const config = {
  api: {
    bodyParser: false,
  },
};
