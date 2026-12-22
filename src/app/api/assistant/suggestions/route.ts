import { chatbotProfile, officeBotRequest } from "../../../../lib/sites";
import { NextResponse } from "next/server";
import { getSuggestions } from "../../../../lib/assistant/faq";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const [profile, rules] = await Promise.all([chatbotProfile(), officeBotRequest("suggestions")]);
  const local = getSuggestions();
  return NextResponse.json({ ...local, ...profile, suggestions: rules?.suggestions ?? local.suggestions });
}
