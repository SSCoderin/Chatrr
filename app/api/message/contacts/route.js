import { NextResponse } from "next/server";
import { UserModel } from "../../../../models/UserModel";
import { ProtectRoute } from "../../../../middleware/auth.middleware";

export async function GET(req) {
  try {
    const protect = await ProtectRoute(req);
    if (protect) return protect;

    const alluser = await UserModel.getAll(req.user.id);
    console.log(alluser);

    return NextResponse.json(alluser, { status: 200 });
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
