import { NextRequest, NextResponse } from "next/server";
import { callGemini, parseJSON, isApiAvailable } from "@/lib/gemini";
import { committeePrompt } from "@/agents/prompts";
import { mockCommittee } from "@/data/mockData";
import { StartupInput, CommitteeReport } from "@/types";

export async function POST(request: NextRequest) {
  try {
    const { startup, agentResults, debateTranscript } = (await request.json()) as {
      startup: StartupInput;
      agentResults: string;
      debateTranscript: string;
    };

    if (!isApiAvailable()) {
      await new Promise(r => setTimeout(r, 2000));
      return NextResponse.json({ result: mockCommittee, mock: true });
    }

    const prompt = committeePrompt(startup, agentResults, debateTranscript);
    const response = await callGemini(prompt);

    if (!response) {
      return NextResponse.json({ result: mockCommittee, mock: true });
    }

    const parsed = parseJSON<CommitteeReport>(response);
    if (!parsed) {
      return NextResponse.json({ result: mockCommittee, mock: true });
    }

    return NextResponse.json({ result: parsed, mock: false });
  } catch (error) {
    console.error("Committee API error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
