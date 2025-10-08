import { NextResponse } from "next/server";
import { ProtectRoute } from "../../../../middleware/auth.middleware";
import { MessageModel } from "../../../../models/MessageModel";
import { UserModel } from "../../../../models/UserModel";

export async function GET(request) {
  try {
    const protectedRoute = await ProtectRoute(request);
    if (protectedRoute) return protectedRoute; // means unauthorized or error

    const userid = request.user.id;
    const allchatuser = await MessageModel.ChatusersIds(userid);
    if (!allchatuser || allchatuser.length === 0) {
      return NextResponse.json({ message: "No chats yet" }, { status: 200 }); // ✅ fixed return
    }
    const userData = await Promise.all(
      allchatuser.map(async (item) => {
        const chatUser = await UserModel.findById(item.receiver_id);
        return chatUser;
      })
    );

    return NextResponse.json(userData, { status: 200 });
  } catch (error) {
    console.error("Error fetching chat users:", error);
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}
