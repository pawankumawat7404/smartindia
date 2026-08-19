import { NextResponse } from "next/server";
import path from "path";
import fs from "fs/promises";

const UPLOAD_DIR = path.join(process.cwd(), "public", "uploads");

export async function GET() {
  try {
    await fs.mkdir(UPLOAD_DIR, { recursive: true });
    const files = await fs.readdir(UPLOAD_DIR);
    const items = files
      .filter((f) => !f.startsWith("."))
      .map((f) => ({ name: f, url: `/uploads/${f}` }));
    return NextResponse.json({ ok: true, items });
  } catch (err) {
    console.error("/api/media/list error", err);
    return NextResponse.json({ error: "Failed to list uploads" }, { status: 500 });
  }
}
