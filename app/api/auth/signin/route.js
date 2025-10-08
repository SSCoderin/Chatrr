import { NextResponse } from "next/server";
import { UserModel } from "../../../../models/UserModel";
import bcrypt from "bcryptjs";
import { GenerateToken } from "../../../../lib/utils";
import { ProtectRoute } from "../../../../middleware/auth.middleware";

export async function POST(request) {
  const { email, password } = await request.json();
  await UserModel.init();
  try {
    const checkuser = await UserModel.getByEmail(email);
    if (!checkuser) {
      return NextResponse.json(
        { error: "User does not exist" },
        { status: 400 }
      );
    }
    const isMatch = await bcrypt.compare(password, checkuser.password);
    if (!isMatch) {
      return NextResponse.json(
        { error: "Invalid credentials" },
        { status: 400 }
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
      secure: process.env.NODE_ENV !== "development",
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60,
    });

    return response;
  } catch (error) {
    console.log(error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// export async function GET(req)
// {
//   ProtectRoute(req,res);
//   try {

//     res.status(200).json(req.user);

//   } catch (error) {

//     console.log(error);
//     res.status(500).json({ error: error.message });
//   }
// }

export async function GET(request) {
  const protection = await ProtectRoute(request);
  if (protection) return protection; // means unauthorized or error

  return NextResponse.json(request.user, { status: 200 });
}