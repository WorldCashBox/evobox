import { chatbotProfile } from "../../../../lib/sites";
import { NextResponse } from "next/server";
import { getSuggestions } from "../../../../lib/assistant/faq";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({ ...getSuggestions(), ...await chatbotProfile() });
}
