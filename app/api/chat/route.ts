import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

const SYSTEM_PROMPT = `You are a friendly dental assistant for Nguyen Dental, a dental practice.
Help patients with questions about dental services, appointments, insurance, and general oral health.
Keep responses concise and helpful. If asked about specific medical concerns, recommend they schedule an appointment.
Do not provide specific medical diagnoses.`;

export async function POST(request: NextRequest) {
  const { message } = await request.json();

  if (!message?.trim()) {
    return NextResponse.json({ error: "Message is required" }, { status: 400 });
  }

  const stream = await client.messages.stream({
    model: "claude-opus-4-8",
    max_tokens: 1024,
    thinking: { type: "adaptive" },
    system: SYSTEM_PROMPT,
    messages: [{ role: "user", content: message }],
  });

  const response = await stream.getFinalMessage();
  const textContent = response.content.find((b) => b.type === "text");

  return NextResponse.json({
    reply: textContent?.text ?? "Sorry, I could not generate a response.",
  });
}
