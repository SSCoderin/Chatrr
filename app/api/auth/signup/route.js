import { NextResponse } from "next/server";
import { UserModel } from "../../../../models/UserModel";
import { ArcjetProtection } from "../../../../middleware/arcjet.middleware";
import { GenerateToken } from "../../../../lib/utils";
export async function POST(request) {
  const { name, email, password } = await request.json();
  await UserModel.init();
  console.log("this is a sign up request ", request);
  console.log("this is a sign up request ", name, email, password);

  try {
    // const protectionResponse = await ArcjetProtection(request);
    // if (protectionResponse) return protectionResponse;

    if (!name || !email || !password) {
      return NextResponse.json(
        { error: "Please fill all the fields" },
        { status: 400 }
      );
    }
    if (password.length < 6) {
      return NextResponse.json(
        { error: "Password must be at least 6 characters" },
        { status: 400 }
      );
    }

    const emailregex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailregex.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address" },
        { status: 400 }
      );
    }

    const userexists = await UserModel.getByEmail(email);
    if (userexists) {
      return NextResponse.json(
        { error: "User already exists" },
        { status: 400 }
      );
    }

    const userid = await UserModel.create({ name, email, password });
    if (userid) {
      const token = await GenerateToken(userid);
      const response = NextResponse.json(
        {
          _id: userid,
          name: name,
          email: email,
        },
        { status: 200 }
      );

      response.cookies.set("jwt", token, {
        httpOnly: true,
        sameSite: "strict",
        maxAge: 7 * 24 * 60 * 60,
      });

      return response;
    } else {
      return NextResponse.json({ error: "Invalid data " }, { status: 400 });
    }
  } catch (error) {
    console.log(error);
    console.log(" this is a  sign up error ", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
