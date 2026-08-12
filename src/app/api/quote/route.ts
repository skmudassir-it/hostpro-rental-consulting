import { NextResponse } from "next/server";
import { z } from "zod";

export const runtime = "nodejs";

const quoteSchema = z.object({
  name: z.string().trim().min(2, "Name is required"),
  email: z.string().trim().email("A valid email is required"),
  phone: z.string().trim().optional(),
  propertyType: z.string().trim().min(1, "Property type is required"),
  bedrooms: z.coerce.number().int().min(0).max(100).optional(),
  message: z.string().trim().max(2000).optional(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = quoteSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          errors: parsed.error.issues.map((i) => ({
            path: i.path.join("."),
            message: i.message,
          })),
        },
        { status: 400 }
      );
    }
    return NextResponse.json({
      success: true,
      message: "Quote request received — the HostPro team will reply within 24 hours.",
      data: parsed.data,
    });
  } catch {
    return NextResponse.json(
      { success: false, errors: [{ path: "body", message: "Invalid request payload" }] },
      { status: 400 }
    );
  }
}
