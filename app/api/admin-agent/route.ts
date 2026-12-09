import { requireAdmin } from "../../lib/agent/backend";
import { agentPrompt } from "../../lib/agent/prompt";
import { STEP_LABEL, TOOL_DEFS, WRITE_TOOLS, runTool, selectTools, type PendingAction, type PricingSnapshot } from "../../lib/agent/tools";
import { fastAnswer } from "../../lib/agent/fast";

type ChatMsg = { role: "user" | "assistant"; content: string };
type LlmMsg =
  | { role: "system" | "user"; content: string }
  | { role: "assistant"; content: string | null; tool_calls?: { id: string; type: "function"; function: { name: string; arguments: string } }[] }
  | { role: "tool"; tool_call_id: string; content: string };

const MAX_ROUNDS = 14;
const MAX_TURNS = 8; // older turns are folded into a short note
const MAX_TOOL_CHARS = 2200;
const BIG = process.env.GROQ_AGENT_MODEL || "openai/gpt-oss-120b";
const SMALL = process.env.GROQ_AGENT_FALLBACK || "openai/gpt-oss-20b";
const FALLBACK_MODEL = SMALL;
// Per-user 60 s cache for read tools, and a per-day token counter (soft budget).
const toolCache = new Map<string, { at: number; out: unknown }>();
const usage = { day: "", tokens: 0 };
const DAILY_SOFT_LIMIT = Number(process.env.AGENT_DAILY_TOKENS || 400000);
let lastUsage = 0;
/** Heavier model only where it pays: planning, multi-part goals, analysis, research. */
const needsBig = (t: string) => /pura kaam|plan|aur .+ aur|report|analy|compare|strategy|research|market|news|negotiat|deal karun|proposal|why|kyun|sld/i.test(t) || t.length > 180;
const hits = new Map<string, number[]>();

function limited(key: string) {
  const now = Date.now();
  const list = (hits.get(key) ?? []).filter((t) => now - t < 60_000);
  list.push(now);
  hits.set(key, list);
  return list.length > 15;
}

async function complete(messages: LlmMsg[], tools: typeof TOOL_DEFS, attempt = 0, model = process.env.GROQ_AGENT_MODEL || process.env.GROQ_MODEL || "openai/gpt-oss-120b"): Promise<{ content?: string | null; tool_calls?: { id: string; type: "function"; function: { name: string; arguments: string } }[] }> {
  const key = process.env.GROQ_API_KEY;
  if (!key) throw new Error("GROQ_API_KEY is not set");
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 30000);
  try {
    const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      signal: ctrl.signal,
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model,
        temperature: 0.3,
        max_tokens: 1600,
        reasoning_effort: "low",
        tools,
        tool_choice: "auto",
        messages,
      }),
    });
    if (res.status === 429 && attempt < 2) {
      // Free-tier token limits reset within seconds; wait as told (capped) and retry.
      const wait = Math.min(15, Number(res.headers.get("retry-after")) || 5 * (attempt + 1));
      await new Promise((r) => setTimeout(r, wait * 1000));
      return complete(messages, tools, attempt + 1, model);
    }
    // Still limited: the smaller model has its own quota and also supports tools.
    if (res.status === 429) {
      const other = model === BIG ? SMALL : BIG;
      if (attempt < 9 && model !== other) return complete(messages, tools, 9, other); // switch quota pool once
    }
    if (res.status === 429) throw new Error("AI is busy (rate limit) — try again in a minute.");
    if (!res.ok) {
      const detail = await res.text().catch(() => "");
      console.error("[admin-agent] groq", res.status, detail.slice(0, 400));
      // A malformed tool call from the model: retry once without forcing tools.
      if (res.status === 400 && attempt === 0 && /tool|function|failed_generation/i.test(detail)) return complete(messages, tools, 1, model);
      throw new Error(`AI service error (${res.status})`);
    }
    const data = await res.json();
    lastUsage = Number(data.usage?.total_tokens ?? 0);
    const today = new Date().toISOString().slice(0, 10);
    if (usage.day !== today) (usage.day = today), (usage.tokens = 0);
    usage.tokens += lastUsage;
    return data.choices?.[0]?.message as { content?: string | null; tool_calls?: { id: string; type: "function"; function: { name: string; arguments: string } }[] };
  } finally {
    clearTimeout(timer);
  }
}

async function gemini(messages: LlmMsg[]) {
  const key = process.env.GEMINI_API_KEY;
  if (!key) return null;
  const sys = messages.find((m) => m.role === "system")?.content ?? "";
  const turns = messages.filter((m) => m.role === "user" || (m.role === "assistant" && m.content)) as { role: "user" | "assistant"; content: string }[];
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), 20000);
  try {
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${process.env.GEMINI_MODEL || "gemini-2.5-flash"}:generateContent`, {
      method: "POST",
      signal: ctrl.signal,
      headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify({ systemInstruction: { parts: [{ text: `${sys}\nTools are unavailable for this answer: never invent business data, prices or numbers; say what you would check.` }] }, contents: turns.slice(-8).map((m) => ({ role: m.role === "assistant" ? "model" : "user", parts: [{ text: m.content }] })), generationConfig: { temperature: 0.3, maxOutputTokens: 900 } }),
    });
    if (!res.ok) return null;
    const d = await res.json();
    return (d.candidates?.[0]?.content?.parts ?? []).map((p: { text?: string }) => p.text ?? "").join("") || null;
  } finally {
    clearTimeout(t);
  }
}

export async function POST(req: Request) {
  const session = await requireAdmin(req);
  if (session instanceof Response) return session;
  if (limited(session.user._id)) return Response.json({ error: "Too many requests — wait a minute." }, { status: 429 });

  let body: { messages?: ChatMsg[]; pricing?: PricingSnapshot };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Bad request" }, { status: 400 });
  }
  const all = (body.messages ?? []).filter((m) => (m.role === "user" || m.role === "assistant") && typeof m.content === "string");
  const recent = all.slice(-MAX_TURNS).map((m) => ({ role: m.role, content: m.content.slice(0, 4000) }));
  const older = all.slice(0, -MAX_TURNS).filter((m) => m.role === "user").map((m) => m.content.slice(0, 80)).join(" | ");
  const history = older ? [{ role: "user" as const, content: `(Earlier in this chat the owner asked: ${older.slice(0, 300)})` }, { role: "assistant" as const, content: "Noted." }, ...recent] : recent;
  if (!recent.length || recent[recent.length - 1].role !== "user") return Response.json({ error: "No question" }, { status: 400 });
  const lastQ = recent[recent.length - 1].content;

  // Deterministic answers (route, GST…) need no LLM call at all.
  const fast = fastAnswer(lastQ);
  if (fast) {
    const enc0 = new TextEncoder();
    return new Response(new ReadableStream({ start(c) { c.enqueue(enc0.encode(`event: final\ndata: ${JSON.stringify({ reply: fast, steps: [{ tool: "calculator", label: "Calculated instantly (no AI call)", ok: true }], actions: [], sources: [], usage: { tokens: 0, model: "none" } })}\n\n`)); c.close(); } }), { headers: { "Content-Type": "text/event-stream; charset=utf-8", "Cache-Control": "no-cache, no-transform" } });
  }
  const model = needsBig(recent.filter((m) => m.role === "user").slice(-2).map((m) => m.content).join(" ")) ? BIG : SMALL;
  if (usage.day === new Date().toISOString().slice(0, 10) && usage.tokens > DAILY_SOFT_LIMIT) return Response.json({ error: "Today's AI budget is used up — try again tomorrow or raise AGENT_DAILY_TOKENS." }, { status: 429 });

  const messages: LlmMsg[] = [{ role: "system", content: agentPrompt(session.user.name) }, ...history];
  const ctx = { session, pricing: body.pricing, pending: [] as PendingAction[] };
  // Route tools by what the conversation is about (recent user turns) to keep calls small.
  const tools = selectTools(history.filter((m) => m.role === "user").slice(-3).map((m) => m.content).join(" "));
  const enc = new TextEncoder();

  // Server-sent events: step / plan / final / error, so the UI shows progress live.
  const stream = new ReadableStream({
    async start(controller) {
      const send = (event: string, data: unknown) => controller.enqueue(enc.encode(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`));
      const steps: { tool: string; label: string; ok: boolean }[] = [];
      const sources: { title?: string; url?: string }[] = [];
      let plan: { goal: string; steps: string[] } | null = null;
      let runTokens = 0;
      const runCache = new Map<string, unknown>();
      try {
        for (let round = 0; round < MAX_ROUNDS; round++) {
          const msg = await complete(messages, tools, 0, model);
          runTokens += lastUsage;
          if (!msg) throw new Error("Empty AI response");
          if (!msg.tool_calls?.length) {
            const researchFailed = steps.some((st) => /web_research|market_price|competitor_scan|subsidy_policy|news_digest|tender_watch/.test(st.tool)) && !sources.length;
            const reply = researchFailed
              ? `> ⚠️ Live web research abhi kaam nahi kar raha — neeche ki koi bhi market/news jaankari verified nahi hai. Thodi der baad dobara poochiye.\n\n${msg.content ?? ""}`
              : msg.content ?? "";
            send("final", { reply, steps, plan, actions: ctx.pending, sources: [...new Map(sources.map((x) => [x.url, x])).values()], usage: { tokens: runTokens, model } });
            return;
          }
          messages.push({ role: "assistant", content: msg.content ?? null, tool_calls: msg.tool_calls });
          for (const call of msg.tool_calls) {
            let result: unknown;
            let ok = true;
            const name = call.function.name;
            send("step", { tool: name, label: STEP_LABEL[name] ?? name, ok: true, running: true });
            try {
              const args = call.function.arguments ? JSON.parse(call.function.arguments) : {};
              if (name === "make_plan" && Array.isArray(args.steps)) {
                plan = { goal: String(args.goal ?? ""), steps: args.steps.map(String).slice(0, 12) };
                send("plan", plan);
              }
              // Read tools: reuse identical calls within this run, and for 60 s per user.
              const ck = `${session.user._id}|${name}|${JSON.stringify(args)}`;
              const cached = !WRITE_TOOLS.has(name) && name !== "make_plan" ? runCache.get(ck) ?? (toolCache.get(ck) && Date.now() - toolCache.get(ck)!.at < 60000 ? toolCache.get(ck)!.out : undefined) : undefined;
              if (cached !== undefined) result = cached;
              else {
                result = await runTool(ctx, name, args);
                if (!WRITE_TOOLS.has(name) && name !== "make_plan" && !(result as { error?: string })?.error) {
                  runCache.set(ck, result);
                  toolCache.set(ck, { at: Date.now(), out: result });
                  if (toolCache.size > 300) toolCache.delete(toolCache.keys().next().value!);
                }
              }
              const src = (result as { sources?: { title?: string; url?: string }[] })?.sources;
              if (src) sources.push(...src);
              if ((result as { error?: string })?.error) ok = false;
            } catch (e) {
              ok = false;
              result = { error: e instanceof Error ? e.message : "Tool failed" };
            }
            const step = { tool: name, label: STEP_LABEL[name] ?? name, ok };
            steps.push(step);
            send("step", step);
            messages.push({ role: "tool", tool_call_id: call.id, content: JSON.stringify(result).slice(0, MAX_TOOL_CHARS) });
          }
        }
        send("final", { reply: "Ye kaam bahut steps le raha hai — maine jitna ho saka kar diya; baaki ke liye thoda chhota sawal poochiye.", steps, plan, actions: ctx.pending, sources });
      } catch (e) {
        const why = e instanceof Error ? e.message : "AI request failed";
        // Keep partial progress: queued actions and finished steps are still useful.
        if (steps.length || ctx.pending.length)
          send("final", {
            reply: `> ⚠️ ${why}\n\nIs beech ${steps.length} step(s) ho chuke hain${ctx.pending.length ? ` aur ${ctx.pending.length} action(s) approval ke liye taiyaar hain (neeche)` : ""}. Thodi der baad "continue" likhiye, main wahin se aage badhunga.`,
            steps, plan, actions: ctx.pending, sources,
          });
        else {
          // Groq exhausted: answer in plain text with Gemini (no tools, says so) rather than failing.
          const alt = await gemini(messages).catch(() => null);
          if (alt) send("final", { reply: `> ℹ️ Main AI busy tha, isliye backup AI se jawab — live data tools is jawab mein use nahi hue.\n\n${alt}`, steps, plan, actions: [], sources, usage: { tokens: runTokens, model: "gemini" } });
          else send("error", { error: why, steps });
        }
      } finally {
        controller.close();
      }
    },
  });
  return new Response(stream, { headers: { "Content-Type": "text/event-stream; charset=utf-8", "Cache-Control": "no-cache, no-transform", Connection: "keep-alive" } });
}
