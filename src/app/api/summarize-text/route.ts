import { NextResponse } from 'next/server';
import OpenAI from 'openai';

export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  try {
    const isGroq = !!process.env.GROQ_API_KEY;
    const openai = new OpenAI({
      apiKey: process.env.GROQ_API_KEY || process.env.OPENAI_API_KEY,
      baseURL: isGroq ? "https://api.groq.com/openai/v1" : undefined
    });

    const { text, isDetailed } = await req.json();

    if (!text) {
      return NextResponse.json({ error: 'Raw text is required' }, { status: 400 });
    }

    const systemInstruction = isDetailed 
      ? "You are a brilliant AI text analyzer. The user will provide a massive block of raw text. Extract the core insights in high detail. Return a JSON object with three fields exactly: 'tldr' (a concise 2-sentence summary), 'detailedAnalysis' (a comprehensive 3-paragraph detailed evaluation of the entire topic), and 'notes' (an array of 8 actionable key takeaways). DO NOT return markdown chunks, return ONLY valid JSON."
      : "You are a brilliant AI text analyzer. The user will provide a massive block of raw text. Extract the core insights. Return a JSON object with two fields exactly: 'tldr' (a concise 2-sentence summary) and 'notes' (an array of 5 actionable key takeaway strings). DO NOT return markdown chunks, return ONLY valid JSON.";

    // Perform massive text AI Summarization
    const completion = await openai.chat.completions.create({
      messages: [
        { 
          role: "system", 
          content: systemInstruction
        },
        { 
          role: "user", 
          content: `Here is the text:\n\n${text.substring(0, 20000)}`
        }
      ],
      model: isGroq ? "llama-3.1-8b-instant" : "gpt-3.5-turbo",
      temperature: 0.3,
      max_tokens: 4000,
      response_format: { type: "json_object" }
    });

    const aiContent = completion.choices[0].message?.content;
    const parsed = JSON.parse(aiContent || '{}');

    return NextResponse.json(parsed);

  } catch (error: any) {
    console.error('API Error:', error);
    return NextResponse.json({ error: error.message || 'Something went wrong processing text' }, { status: 500 });
  }
}
