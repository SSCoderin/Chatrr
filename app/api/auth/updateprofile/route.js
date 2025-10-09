import { NextResponse } from "next/server";
import { ProtectRoute } from "../../../../middleware/auth.middleware";
import { UserModel } from "../../../../models/UserModel";
import { v2 as cloudinary } from "cloudinary";

export async function POST(req, res) {
  try {
    const protection = await ProtectRoute(request);
    if (protection) return protection;
    const { profilepic } = await req.json();
    if (!profilepic) {
      return NextResponse.json(
        { error: "Please provide a profile picture" },
        { status: 400 }
      );
    }
    const userid = req.user._id;
    const upadrespnse = await cloudinary.v2.uploader.upload(profilepic);
    const updatedUser = await UserModel.updateById(
      userid,
      { profilepic: upadrespnse.secure_url },
      {
        new: true,
      }
    );

    res.status(200).json({
      updatedUser,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: error.message });
  }
}
