import jwt from "jsonwebtoken";
import { UserModel } from "@/models/UserModel.js";
import { NextResponse } from "next/server";

export async function ProtectRoute(request) {
  try {
    const tokenCookie = request.cookies.get("jwt");
    const token = tokenCookie?.value;

    if (!token) {
      return NextResponse.json(
        { error: "Not authorized: token missing" },
        { status: 401 }
      );
    }

    let decoded;
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (err) {
      return NextResponse.json(
        { error: "Not authorized: token invalid" },
        { status: 401 }
      );
    }

    const user = await UserModel.findById(decoded.id);
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 401 });
    }

    request.user = user;
    return null;
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
