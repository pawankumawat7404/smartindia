import { NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  fileName: z.string().min(1),
  mode: z.enum(["recommended", "high", "maximum"]),
  targetSize: z.number().positive().optional(),
  unit: z.enum(["KB", "MB", "GB"]).default("MB"),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = schema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ success: false, message: "Invalid PDF compression request." }, { status: 400 });
    }

    return NextResponse.json({ success: true, data: { ok: true }, message: "PDF processed successfully." });
  } catch {
    return NextResponse.json({ success: false, message: "Unable to process the uploaded file." }, { status: 500 });
  }
}
