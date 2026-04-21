import { NextResponse } from 'next/server';
import { YoutubeTranscript } from 'youtube-transcript';
import OpenAI from 'openai';

export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  try {
    const isGroq = !!process.env.GROQ_API_KEY;
    const openai = new OpenAI({
      apiKey: process.env.GROQ_API_KEY || process.env.OPENAI_API_KEY,
      baseURL: isGroq ? "https://api.groq.com/openai/v1" : undefined
    });

    const { url, isDetailed } = await req.json();

    if (!url) {
      return NextResponse.json({ error: 'URL is required' }, { status: 400 });
    }

    let fullText = "";

    // 1. Attempt to fetch real transcript (Will fail on Vercel Edge networks)
    const transcriptData = await YoutubeTranscript.fetchTranscript(url, { lang: 'en' }).catch(() => null);
    
    if (transcriptData && transcriptData.length > 0) {
        fullText = transcriptData.map((t) => t.text).join(' ').substring(0, 15000);
    } else {
        // 2. FALLBACK BYPASS: If Vercel IP is blocked by YouTube, use the official oEmbed API!
        const oembedUrl = `https://www.youtube.com/oembed?url=${encodeURIComponent(url)}&format=json`;
        const oembedRes = await fetch(oembedUrl);
        
        if (!oembedRes.ok) {
            return NextResponse.json({ error: 'Could not fetch video data at all. Ensure the URL is public.' }, { status: 400 });
        }
        
        const metadata = await oembedRes.json();
        const title = metadata.title || "Unknown Video";
        const author = metadata.author_name || "Unknown Creator";
        
        fullText = `[Vercel Anti-Bot Fallback Triggered via Title Parsing] The video is titled "${title}" by the creator "${author}". Please generate a theoretical summary of what this video is likely about based on its title and creator.`;
    }

    const systemInstruction = isDetailed 
      ? "You are a brilliant AI video summarizer. The user will provide either a full raw transcript, or a fallback metadata title. Extract the core insights in high detail. Return a JSON object with three fields exactly: 'tldr' (a concise 2-sentence summary), 'detailedAnalysis' (a comprehensive 3-paragraph detailed exploration of the topics discussed), and 'notes' (an array of 8 top actionable key takeaways). DO NOT return markdown chunks, return ONLY valid JSON."
      : "You are a brilliant AI video summarizer. The user will provide either a full raw transcript, or a fallback metadata title. Extract the core insights or generate a theoretical overview. Return a JSON object with two fields exactly: 'tldr' (a concise 2-sentence summary) and 'notes' (an array of 5 top actionable key takeaway strings). DO NOT return markdown chunks, return ONLY valid JSON.";

    // 3. Perform AI Summarization
    const completion = await openai.chat.completions.create({
      messages: [
        { 
          role: "system", 
          content: systemInstruction
        },
        { 
          role: "user", 
          content: `Here is the data:\n\n${fullText}`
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
    return NextResponse.json({ error: error.message || 'Something went wrong processing the video' }, { status: 500 });
  }
}
