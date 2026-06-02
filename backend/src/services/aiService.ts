import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
if (!apiKey) {
  throw new Error('Missing Gemini API key. Set GEMINI_API_KEY or GOOGLE_API_KEY in backend/.env');
}

const ai = new GoogleGenAI({ apiKey, apiVersion: 'v1alpha' });

export interface ViralStrategyResult {
  trendScore: number;
  viralityScore: number;
  audienceMatch: number;
  bestPostingTime: string;
  generatedHook: string;
  scriptOutline: string[];
  instagramCaption: string;
  hashtags: string[];
  caption: string;
  linkedinPost: string;
}

export interface BattleVersion {
  id: string;
  title: string;
  emoji: string;
  content: string;
  viralityScore: number;
  engagementPrediction: string;
  shareability: number;
  color: string;
  isWinner?: boolean;
}

export interface TrendPoint {
  label: string;
  score: number;
  color: string;
}

function safeParseJson<T>(raw: string): T {
  const trimmed = raw.trim();
  const objectStart = trimmed.indexOf('{');
  const objectEnd = trimmed.lastIndexOf('}');
  const arrayStart = trimmed.indexOf('[');
  const arrayEnd = trimmed.lastIndexOf(']');

  let candidate = trimmed;

  if (objectStart !== -1 && objectEnd !== -1 && objectEnd > objectStart) {
    candidate = trimmed.slice(objectStart, objectEnd + 1);
  } else if (arrayStart !== -1 && arrayEnd !== -1 && arrayEnd > arrayStart) {
    candidate = trimmed.slice(arrayStart, arrayEnd + 1);
  }

  candidate = candidate.replace(/,\s*([}\]])/g, '$1');

  try {
    return JSON.parse(candidate) as T;
  } catch (error) {
    throw new Error(`Failed to parse Gemini JSON response. Raw response: ${raw}`);
  }
}

async function generateGeminiContent(prompt: string): Promise<string> {
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: prompt,
    temperature: 0.24,
  });

  const text = (response as any).text ?? '';
  if (!text || typeof text !== 'string') {
    throw new Error('Gemini returned an unexpected response format.');
  }

  return text.trim();
}

export async function getViralStrategy(topic: string, niche?: string): Promise<ViralStrategyResult> {
  const prompt = `You are an elite creator growth strategist building an AI-powered content playbook. Provide only valid JSON. Do not include any explanation or markdown.

Topic: ${topic}
Niche: ${niche ?? 'General Creator'}

Return a JSON object with these keys:
- trendScore (integer 0-100)
- viralityScore (integer 0-100)
- audienceMatch (integer 0-100)
- bestPostingTime (string)
- generatedHook (string)
- scriptOutline (array of 4 to 6 short strings)
- instagramCaption (string)
- hashtags (array of hashtag strings)
- caption (string)
- linkedinPost (string)
`;

  const raw = await generateGeminiContent(prompt);
  return safeParseJson<ViralStrategyResult>(raw);
}

export async function getBattleVersions(topic: string): Promise<BattleVersion[]> {
  const prompt = `You are an expert viral marketing strategist. Create exactly three content versions for the topic: ${topic}. Return only valid JSON.

Each version must include:
- id: safe, trending, or aggressive
- title
- emoji
- content
- viralityScore (integer 0-100)
- engagementPrediction (short string)
- shareability (integer 0-100)
- color (hex or gradient descriptor)
- isWinner (boolean)

Return a JSON array with three objects only.`;

  const raw = await generateGeminiContent(prompt);
  return safeParseJson<BattleVersion[]>(raw).map((version) => ({
    ...version,
    color: version.color || '#7C3AED',
  }));
}

export async function getTrendRadar(topic: string): Promise<TrendPoint[]> {
  const prompt = `You are a trend analyst for creators. For the topic: ${topic}, return only valid JSON, with an array of 5 objects. Each object must include:\n- label\n- score (integer 60-100)\n- color (hex code)\n
Return the array only.`;

  const raw = await generateGeminiContent(prompt);
  return safeParseJson<TrendPoint[]>(raw).map((trend) => ({
    ...trend,
    score: Math.min(100, Math.max(0, Number(trend.score) || 0)),
    color: trend.color || '#7C3AED',
  }));
}
