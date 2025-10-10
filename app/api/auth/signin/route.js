import { NextResponse } from "next/server";
import { UserModel } from "../../../../models/UserModel";
import bcrypt from "bcryptjs";
import { GenerateToken } from "../../../../lib/utils";
import { ProtectRoute } from "../../../../middleware/auth.middleware";

export async function POST(request) {
  const { email, password } = await request.json();
  console.log("email", email);
  console.log("password", password);

  await UserModel.init();
  try {
    const checkuser = await UserModel.getByEmail(email);
    if (!checkuser) {
      return NextResponse.json(
        { error: "User does not exist" },
        { status: 404 }
      );
    }
    const isMatch = await bcrypt.compare(password, checkuser.password);
    if (!isMatch) {
      return NextResponse.json(
        { error: "Invalid credentials" },
        { status: 401 }
      );
    }
    const token = await GenerateToken(checkuser.id);
    const response = NextResponse.json(
      {
        _id: checkuser.id,
        name: checkuser.name,
        email: checkuser.email,
      },
      { status: 200 }
    );

    response.cookies.set("jwt", token, {
      httpOnly: true,
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60,
    });

    return response;
  } catch (error) {
    console.log(error);
    console.log(" fom the signin page ");
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function GET(request) {
  const protection = await ProtectRoute(request);
  if (protection) return protection;

  return NextResponse.json(request.user, { status: 200 });
}
