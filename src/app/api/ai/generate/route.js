import { GoogleGenAI } from '@google/genai';
import { NextResponse } from 'next/server';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function POST(request) {
  try {
    const { topic, contentType, length } = await request.json();
    
    const prompt = `Write a ${length || 'medium'} size ${contentType} about: ${topic}.`;
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return NextResponse.json({ result: response.text });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}