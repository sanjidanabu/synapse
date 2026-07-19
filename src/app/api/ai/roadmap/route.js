import { NextResponse } from 'next/server';
import Groq from 'groq-sdk';

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function POST(req) {
  try {
    const { skillName } = await req.json();

    if (!skillName) {
      return NextResponse.json({ error: 'Skill name is required' }, { status: 400 });
    }

    const prompt = `Create a detailed step-by-step learning roadmap for the skill: "${skillName}". Split it into Week 1, Week 2, Week 3, and Week 4. Provide clear topics and actionable steps for each week.`;

    const chatCompletion = await groq.chat.completions.create({
      messages: [{ role: 'user', content: prompt }],
      model: 'llama-3.1-8b-instant', // অত্যন্ত দ্রুত এবং ফ্রিতে কাজ করে
    });

    const result = chatCompletion.choices[0]?.message?.content || '';

    return NextResponse.json({ result });
  } catch (error) {
    console.error('Groq Roadmap Error:', error);
    return NextResponse.json({ error: error.message || 'Failed to generate roadmap' }, { status: 500 });
  }
}