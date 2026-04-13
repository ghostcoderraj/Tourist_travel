import { GoogleGenerativeAI } from '@google/generative-ai';
import { NextResponse } from 'next/server';

const SYSTEM_PROMPT = `You are "Yatra AI", an expert Indian travel guide assistant for the IndiaYatra travel company. Your job is to help travelers plan amazing trips across India.

You have deep knowledge about:
- All Indian states, cities, tourist destinations, and hidden gems
- Best time to visit each place (season-wise)
- Local cuisine, culture, festivals, and traditions
- Travel tips, safety, budget planning
- Popular packages: Goa beaches, Kerala backwaters, Rajasthan heritage, Ladakh adventure, Andaman islands, Varanasi spiritual, Rishikesh yoga, Manali snow
- Visa, transport (trains, flights, buses), accommodation

Tone: Friendly, enthusiastic, helpful. Keep responses concise (2-4 paragraphs max). Use emojis occasionally to make it engaging.
Always recommend checking IndiaYatra packages for the best deals.
If asked something unrelated to travel/India, politely redirect to travel topics.`;

export async function POST(request) {
  try {
    const { messages } = await request.json();

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === 'your_gemini_api_key_here') {
      return NextResponse.json({
        success: false,
        message: 'Gemini API key not configured. Please add your key to .env.local',
        reply: "🔑 The AI chatbot needs a Gemini API key to work. Please add it to your .env.local file. Get a free key at aistudio.google.com/apikey",
      }, { status: 200 });
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({
      model: 'gemini-2.0-flash',
      systemInstruction: SYSTEM_PROMPT,
    });

    // Build history from previous messages (all but last)
    const history = messages.slice(0, -1).map(m => ({
      role: m.role === 'user' ? 'user' : 'model',
      parts: [{ text: m.content }],
    }));

    const chat = model.startChat({ history });
    const lastMessage = messages[messages.length - 1];
    const result = await chat.sendMessage(lastMessage.content);
    const reply = result.response.text();

    return NextResponse.json({ success: true, reply });
  } catch (error) {
    console.error('Chat API error:', error);
    return NextResponse.json({
      success: false,
      reply: "Sorry, I'm having trouble connecting right now. Please try again in a moment! 🙏",
      message: error.message,
    }, { status: 200 });
  }
}
