import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || '',
  baseURL: 'https://api.deepseek.com/v1',
});

export async function POST(req: NextRequest) {
  try {
    const { brandName, industry, description, targetAudience, tone } = await req.json();

    const prompt = `You are a senior brand strategist and visual identity designer. Create a comprehensive brand style guide for:

Brand: ${brandName}
Industry: ${industry}
Tone/Personality: ${tone}
${description ? `Description: ${description}` : ''}
${targetAudience ? `Target Audience: ${targetAudience}` : ''}

Generate a detailed, professional brand style guide in markdown format with these sections:

# ${brandName} Brand Style Guide

## Brand Overview
## Color Palette (with hex codes - primary, secondary, accent, neutral)
## Typography System (heading, body, monospace font recommendations)
## Logo Usage Rules
## Voice & Tone Guidelines
## Imagery & Photography Style
## Iconography Style
## Pattern & Texture Direction
## Motion & Animation Principles
## Brand Do's and Don'ts

Make the guide actionable, specific, and professional. Include hex codes for all colors.`;

    const completion = await openai.chat.completions.create({
      model: 'deepseek-chat',
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 1200,
      temperature: 0.8,
    });

    const output = completion.choices[0].message.content || 'No output generated.';
    return NextResponse.json({ output });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Generation failed' }, { status: 500 });
  }
}
