import { NextRequest, NextResponse } from "next/server";
import { suprsonicCall } from "@/lib/suprsonic";

export async function POST(req: NextRequest) {
  const { action, payload } = (await req.json()) as { action: string; payload: Record<string, unknown> };
  const routes: Record<string, string> = {
    scrape: "/v1/scrape",
    search: "/v1/search",
    siteIntel: "/v1/sites/intel",
    emailVerify: "/v1/emails/verify",
    tts: "/v1/speech/synthesize",
  };
  const path = routes[action];
  if (!path) return NextResponse.json({ error: `Unknown action: ${action}` }, { status: 400 });
  const data = await suprsonicCall(path, payload);
  return NextResponse.json(data);
}
