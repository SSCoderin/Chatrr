import { NextResponse } from "next/server";
import { ProtectRoute } from "../../../../middleware/auth.middleware";
import { UserModel } from "../../../../models/UserModel";
import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export async function POST(req) {
  try {
    const protection = await ProtectRoute(req);
    if (protection) return protection;

    const { profilepic } = await req.json();

    if (!profilepic) {
      return NextResponse.json(
        { error: "Please provide a profile picture" },
        { status: 400 }
      );
    }

    const userid = req.user.id;
    const uploadResponse = await cloudinary.uploader.upload(profilepic);
    console.log("Image uploaded to Cloudinary:", uploadResponse.secure_url);

    const updatedUser = await UserModel.updateById(
      userid,
      { profilepic: uploadResponse.secure_url },
      { new: true }
    );

    return NextResponse.json(
      {
        message: "Profile picture updated successfully",
        profilepic: updatedUser.profilepic,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error updating profile picture:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
