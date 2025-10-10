import { NextResponse } from "next/server";
import { ProtectRoute } from "../../../../middleware/auth.middleware";
// import { UserModel } from "../../../../models/UserModel";
import { MessageModel } from "../../../../models/MessageModel";
import { v2 as cloudinary } from "cloudinary";
// import { getReceiverSocketId, getIo } from "../../../../pages/api/socket";
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});
export async function POST(req) {
  await MessageModel.init();
  try {
    const protect = await ProtectRoute(req);
    if (protect) return protect;
    const { message, image } = await req.json();
    const { searchParams } = new URL(req.url);
    const receiverId = searchParams.get("id");
    const senderId = req.user.id;

    if (!receiverId)
      return NextResponse.json(
        { error: "receiver id is required", msg: "error sending the message" },
        { status: 400 }
      );

    let imageurl = "";
    if (image) {
      const result = await cloudinary.uploader.upload(image);
      imageurl = result.secure_url;
    }
    const newMessageId = await MessageModel.createMessage(
      senderId,
      receiverId,
      message,
      imageurl || null
    );

    // const recieversocetid = getReceiverSocketId(receiverId);
    // let io;
    // try {
    //   io = getIo();
    // } catch {
    //   console.log("Socket.IO not initialized, skipping emit");
    // }
    // if (recieversocetid && io) {
    //   io.to(recieversocetid).emit("newMessage", {
    //     sender_id: senderId,
    //     receiver_id: receiverId,
    //     message: message,
    //     image: imageurl,
    //     timestamp: new Date().toISOString(),
    //   });
    // }

    return NextResponse.json(
      { msg: "message sent successfully", message: newMessageId },
      { status: 200 }
    );
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: error.message, msg: "error sending the message" },
      { status: 500 }
    );
  }
}
