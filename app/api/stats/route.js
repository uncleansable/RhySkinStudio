import { NextResponse } from "next/server";
import { getSkinsCreated, incrementSkinsCreated } from "@/lib/stats";

export const runtime = "nodejs";

export async function GET() {
  try {
    const count = await getSkinsCreated();
    return NextResponse.json({ skinsCreated: count });
  } catch (error) {
    console.error("Stats read error:", error);
    return NextResponse.json({ skinsCreated: 0 });
  }
}

export async function POST() {
  try {
    const count = await incrementSkinsCreated();
    return NextResponse.json({ skinsCreated: count });
  } catch (error) {
    console.error("Stats increment error:", error);
    return NextResponse.json({ error: "Failed to update stats" }, { status: 500 });
  }
}
