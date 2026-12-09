import type { Result, Values } from "./engine";

/**
 * Placeholder for a future AI explanation of the result (Groq / Gemini).
 * Add a server route (e.g. app/api/calc-explain/route.ts) that keeps the API key server-side,
 * then call it from here. Returns null until that exists, and the UI hides the block.
 */
export async function explainResult(_service: string, _input: Values, _result: Result): Promise<string | null> {
  return null;
}
