import { NextResponse } from "next/server";
import { parseRhythiaSkin } from "@/lib/parseRhs";

export const runtime = "nodejs";

export async function POST(request) {
  try {
    const formData = await request.formData();
    
    const rhsFile = formData.get("rhsFile");
    if (rhsFile) {
      const bytes = await rhsFile.arrayBuffer();
      const buffer = Buffer.from(bytes);
      const analysis = parseRhythiaSkin(buffer);
      return NextResponse.json(analysis);
    }

    const skinName = formData.get("skinName");
    const settings = JSON.parse(formData.get("settings") || "{}");

    if (!skinName) {
      return NextResponse.json({ error: "Required" }, { status: 400 });
    }

    const rhythmiaConfig = {
      skin_name: skinName,
      cursor_size: settings.cursorSize || 10,
      primary_color: settings.primaryColor || "#3b82f6",
      generated_by: "RhySkin Studio",
      date: new Date().toISOString()
    };

    return NextResponse.json({
      success: true,
      message: "All things good !",
      config: rhythmiaConfig
    });

  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Erreur" }, { status: 500 });
  }
}