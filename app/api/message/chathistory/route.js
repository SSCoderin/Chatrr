import { NextResponse } from "next/server";
import { ProtectRoute } from "../../../../middleware/auth.middleware";
import { MessageModel } from "../../../../models/MessageModel";

export async function GET(req) {
  try {
    const protect = await ProtectRoute(req);
    if (protect) return protect;
    const myid = req.user.id;
    const { searchParams } = new URL(req.url);
    const userToChatId = searchParams.get("id");
    if (!userToChatId) {
      return NextResponse.json({ error: "Missing user ID" }, { status: 400 });
    }

    const chatmessages = await MessageModel.getMessages(myid, userToChatId);
    return NextResponse.json(chatmessages, { status: 200 });
  } catch (error) {
    console.log(error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
