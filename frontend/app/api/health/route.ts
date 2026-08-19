import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    status: "healthy",
    app: "SHE-SAFE Next.js Frontend",
    timestamp: new Date().toISOString(),
  });
}
