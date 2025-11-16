import { NextResponse } from "next/server";
import { runJobAgent, type PreferenceInput } from "@/lib/jobAgent";

export async function POST(request: Request) {
  const payload = (await request.json()) as Partial<PreferenceInput>;

  const preference: PreferenceInput = {
    role: payload.role?.trim() ?? "",
    location: payload.location?.trim() ?? "",
    salary: typeof payload.salary === "number" ? payload.salary : null,
    workplace: payload.workplace ?? "any",
    keywords: Array.isArray(payload.keywords)
      ? payload.keywords
          .map((item) => `${item}`.trim())
          .filter(Boolean)
      : []
  };

  const result = runJobAgent(preference);

  return NextResponse.json(result);
}
