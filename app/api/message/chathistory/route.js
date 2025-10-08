import { NextResponse } from "next/server";
import { ProtectRoute } from "./middleware/auth.middleware";
import { UserModel } from "./models/UserModel";
import { MessageModel } from "./models/MessageModel";

export async function GET(req) {
  try {
    const protect = await ProtectRoute(req);
    if (protect) return protect;
    const myid = req.user.id;
    const { id: usetToChatid } = req.query;

    const chatmessages = await MessageModel.getMessages(myid, usetToChatid);
    return NextResponse.json(chatmessages, { status: 200 });
  } catch (error) {
    console.log(error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
