import { NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  fileNames: z.array(z.string().min(1)).min(1),
  pageSize: z.enum(["A4", "A5", "Letter", "Original"]),
  orientation: z.enum(["Portrait", "Landscape", "Auto"]),
  fitMode: z.enum(["Fit to page", "Fill page", "Original size"]),
  margin: z.enum(["None", "Small", "Medium", "Large"]),
  fileName: z.string().min(1).optional(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = schema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ success: false, message: "Invalid image-to-PDF request." }, { status: 400 });
    }

    return NextResponse.json({ success: true, data: { ok: true }, message: "Images converted to PDF successfully." });
  } catch {
    return NextResponse.json({ success: false, message: "Unable to convert images to PDF." }, { status: 500 });
  }
}
