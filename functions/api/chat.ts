// Cloudflare Pages Function — POST /api/chat
// GROQ_API_KEY harus diset sebagai Secret di Cloudflare Pages.
import { getSystemPrompt } from "../../api/chat";

interface Env {
  GROQ_API_KEY?: string;
}

const MAX_MESSAGES = 20;
const MAX_TEXT = 4000;

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });

export const onRequestPost = async (context: { request: Request; env: Env }) => {
  const { request, env } = context;
  try {
    const body: any = await request.json().catch(() => ({}));
    const { messages, language = "id" } = body ?? {};

    const groqApiKey = env.GROQ_API_KEY;
    if (!groqApiKey) return json({ error: "Layanan AI belum dikonfigurasi di server." }, 503);
    if (!Array.isArray(messages) || messages.length === 0) return json({ error: "Pesan tidak valid." }, 400);

    const chatMessages = messages
      .slice(-MAX_MESSAGES)
      .filter((m: any) => m && (m.role === "user" || m.role === "model") && typeof m.text === "string")
      .map((m: any) => ({
        role: m.role === "model" ? "assistant" : "user",
        content: (m.text as string).slice(0, MAX_TEXT),
      }));

    if (chatMessages.length === 0) return json({ error: "Pesan tidak valid." }, 400);

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${groqApiKey}` },
      body: JSON.stringify({
        model: "openai/gpt-oss-120b",
        messages: [{ role: "system", content: getSystemPrompt(String(language)) }, ...chatMessages],
        max_tokens: 2048,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      console.error("Groq API error:", response.status, await response.text());
      return json({ error: "Terjadi kesalahan saat menghubungi NUMATIK AI." }, 502);
    }

    const data = (await response.json()) as { choices?: { message?: { content?: string } }[] };
    return json({ text: data.choices?.[0]?.message?.content ?? "" });
  } catch (error) {
    console.error("AI chat error:", error);
    return json({ error: "Terjadi kesalahan saat menghubungi NUMATIK AI." }, 500);
  }
};

export const onRequest = async () => json({ error: "Method not allowed" }, 405);
