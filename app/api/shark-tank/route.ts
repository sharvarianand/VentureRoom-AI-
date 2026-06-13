import { NextRequest, NextResponse } from "next/server";
import { callGemini, parseJSON, isApiAvailable } from "@/lib/gemini";
import { StartupInput, PersonaVerdict, SharkResponse } from "@/types";

export async function POST(request: NextRequest) {
  try {
    const { startup, personas, founderResponse } = await request.json() as {
      startup: StartupInput;
      personas: PersonaVerdict[];
      founderResponse: string;
    };

    if (!isApiAvailable()) {
      // Mock response
      const mockResponses: SharkResponse[] = personas.map((p, i) => {
        if (i % 2 === 0) {
          return {
            persona: p.persona,
            personaName: p.personaName,
            verdict: 'OFFER',
            reasoning: `I really like how you addressed the profitability issue. The idea of leasing the hardware directly to governments on a B2B Enterprise SaaS model is incredibly impactful. It turns a massive capital sink into a high-margin recurring revenue stream with a 75% gross margin. ${p.reasoning}. Here's an improvement tip: consider patenting the weather-resistance drone materials to build an impenetrable hardware moat.`,
            offer: {
              amount: startup.investmentAsked,
              equity: (parseFloat(startup.equityOffered || '10') + 5) + '%',
              conditions: "Board seat required. Focus on improving customer acquisition cost as a priority."
            }
          };
        }
        return {
          persona: p.persona,
          personaName: p.personaName,
          verdict: 'OUT',
          reasoning: `Your response didn't convince me about the moat. ${p.reasoning}. Also, you should improve your go-to-market strategy. I am out.`
        };
      });
      
      return NextResponse.json(mockResponses);
    }

    const prompt = `
You are simulating an interactive Shark Tank investor panel.
You are given the startup details, the initial investor analysis, and the founder's response to the investors' questions.

Startup Name: ${startup.name}
Description: ${startup.description}
Investment Asked: ${startup.investmentAsked}
Equity Offered: ${startup.equityOffered}

Founder's Response to Investors:
"${founderResponse}"

Initial Investor Context:
${personas.map(p => `- ${p.personaName} (${p.persona}): Initial Verdict was ${p.verdict}. They asked: "${p.keyQuestion}"`).join('\n')}

Based on the founder's response and the initial context, determine the final decision for EACH of the ${personas.length} investors.
If they invest, they should propose an offer (amount and equity). They might negotiate and ask for more equity. They MUST also provide a brief improvement tip to help the startup scale.
If they are out, they should explain why and provide SUGGESTIONS FOR IMPROVEMENT.

Respond with a JSON array of objects exactly matching this structure:
[
  {
    "persona": "the original persona id",
    "personaName": "the original persona name",
    "verdict": "OFFER" or "OUT",
    "reasoning": "Detailed reasoning for their decision, including suggestions for improvement if they are out.",
    "offer": {
      "amount": "string, e.g., $500,000",
      "equity": "string, e.g., 15%",
      "conditions": "string, any conditions"
    } // offer object is only required if verdict is OFFER
  }
]
`;

    const resultText = await callGemini(prompt);
    if (!resultText) {
      return NextResponse.json({ error: "Failed to generate AI response" }, { status: 500 });
    }
    const result = parseJSON<SharkResponse[]>(resultText);

    return NextResponse.json(result);
  } catch (error) {
    console.error("API Route Error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
