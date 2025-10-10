import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import { UserModel } from "../models/UserModel";

dotenv.config();
export const socketAuthMiddleware = async (socket, next) => {
  try {
    // const token = socket.handshake.headers.cookie
    //   ?.split("; ")
    //   .find((row) => row.startsWith("jwt="))
    //   ?.split("=")[1];
    const cookieHeader = socket.handshake.headers.cookie;

    if (!cookieHeader) {
      console.log("Socket connection rejected: No cookies sent");
      return next(new Error("Unauthorized - No Cookie Provided"));
    }

    const token = cookieHeader
      .split("; ")
      .find((row) => row.startsWith("jwt="))
      ?.split("=")[1];

    if (!token) {
      console.log("Socket connection rejected: No token provided");
      return next(new Error("Unauthorized - No Token Provided"));
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (!decoded) {
      console.log("Socket connection rejected: Invalid token");
      return next(new Error("Unauthorized - Invalid Token"));
    }

    const user = await UserModel.findById(decoded.id);
    if (!user) {
      console.log("Socket connection rejected: User not found");
      return next(new Error("User not found"));
    }

    socket.user = user;
    socket.userId = user.id.toString();

    console.log(`Socket authenticated for user: ${user.name} (${user.id})`);

    next();
  } catch (error) {
    console.log("Error in socket authentication:", error.message);
    next(new Error("Unauthorized - Authentication failed"));
  }
};
