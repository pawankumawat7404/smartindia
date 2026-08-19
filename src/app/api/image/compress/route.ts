import { NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  fileName: z.string().min(1),
  fileType: z.enum(["image/jpeg", "image/png", "image/webp", "image/avif"]),
  quality: z.number().min(0.2).max(1),
  targetSize: z.number().positive().optional(),
  unit: z.enum(["KB", "MB", "GB"]).default("MB"),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = schema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ success: false, message: "Invalid image compression request." }, { status: 400 });
    }

    return NextResponse.json({ success: true, data: { ok: true }, message: "Image processed successfully." });
  } catch {
    return NextResponse.json({ success: false, message: "Unable to process the uploaded file." }, { status: 500 });
  }
}
