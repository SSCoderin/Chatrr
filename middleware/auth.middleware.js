// import jwt from "jsonwebtoken";
// import {UserModel} from "../models/UserModel";

// export const ProtectRoute = async(req,res,next) =>{
// try {
//     const token = req.cookies.jwt
//     if(!token){
//         return res.status(401).json({error: "Not authorized"})
//     }
//     const decoded = jwt.verify(token,process.env.JWT_SECRET)
//     if(!decoded){return res.status(401).json({error: "Not authorized"})}

//     const user = await UserModel.findById(decoded.id).select("-password")

//     if (!user) {
//         return res.status(401).json({error: "Not authorized"})
//     }
//     req.user = user
//     next()

// } catch (error) {
//     console.log(error)
//     res.status(500).json({error: "Internal server error"})
// }
// }
import jwt from "jsonwebtoken";
import { UserModel } from "@/models/UserModel.js";
import { NextResponse } from "next/server";

export async function ProtectRoute(request) {
  try {
    const token = request.cookies.jwt
    if(!token){
        return NextResponse.json({ error: "Not authorized tken issue" }, { status: 401 });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await UserModel.findById(decoded.id);
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 401 });
    }

    request.user = user;
    return null; 
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
