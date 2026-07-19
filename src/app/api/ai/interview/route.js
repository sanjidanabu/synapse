import { NextResponse } from 'next/server';
import Groq from 'groq-sdk';

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function POST(req) {
  try {
    const { skillName, difficulty } = await req.json();

    if (!skillName) {
      return NextResponse.json({ error: 'Skill name is required' }, { status: 400 });
    }

    const prompt = `Generate a list of 5 technical interview questions along with their ideal answers for the skill: "${skillName}". The target difficulty level is: ${difficulty || 'Intermediate'}.`;

    const chatCompletion = await groq.chat.completions.create({
      messages: [{ role: 'user', content: prompt }],
      model: 'llama-3.1-8b-instant',
    });

    const result = chatCompletion.choices[0]?.message?.content || '';

    return NextResponse.json({ result });
  } catch (error) {
    console.error('Groq Interview Error:', error);
    return NextResponse.json({ error: error.message || 'Failed to generate interview prep' }, { status: 500 });
  }
}