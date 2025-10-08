// arcjet.middleware.js
import { isSpoofedBot } from "@arcjet/inspect";
import { NextResponse } from "next/server";
import aj from "../lib/arcjet";

export const ArcjetProtection = async (request) => {
  try {
    const decision = await aj.protect(request);
    if (decision.isDenied) {
      if (decision.reason.isRateLimit()) {
        return NextResponse.json(
          { error: "Too many requests, please try again later." },
          { status: 429 }
        );
      }
      if (decision.reason.isBot() || decision.reason.isSpam()) {
        return NextResponse.json(
          { error: "This is a bot, please use a real user." },
          { status: 429 }
        );
      }
    }

    if (decision.results.some(isSpoofedBot)) {
      return NextResponse.json(
        { error: "This is a bot, please use a real user." },
        { status: 429 }
      );
    }

    return null;
  } catch (error) {
    console.log(error, "Arcjet protection error");
    return null;
  }
};
