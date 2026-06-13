import { NextRequest, NextResponse } from "next/server";
import { callGemini, parseJSON, isApiAvailable } from "@/lib/gemini";
import { debatePrompt } from "@/agents/prompts";
import { mockDebate } from "@/data/mockData";
import { StartupInput } from "@/types";

export async function POST(request: NextRequest) {
  try {
    const { startup, agentResults } = (await request.json()) as {
      startup: StartupInput;
      agentResults: string;
    };

    if (!isApiAvailable()) {
      await new Promise(r => setTimeout(r, 2000));
      return NextResponse.json({ result: { messages: mockDebate }, mock: true });
    }

    const prompt = debatePrompt(startup, agentResults);
    const response = await callGemini(prompt);

    if (!response) {
      return NextResponse.json({ result: { messages: mockDebate }, mock: true });
    }

    const parsed = parseJSON<{ messages: unknown[] }>(response);
    if (!parsed) {
      return NextResponse.json({ result: { messages: mockDebate }, mock: true });
    }

    return NextResponse.json({ result: parsed, mock: false });
  } catch (error) {
    console.error("Debate API error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
