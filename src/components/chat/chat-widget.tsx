"use client";

import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from "react";

import { IconWhatsApp } from "@/components/ui/icon-whatsapp";
import { whatsappHref } from "@/lib/config/site";
import { ChatMarkdown } from "./chat-markdown";

/**
 * "Ask a question" assistant, bottom right above the WhatsApp button on every page.
 *
 * Talks to /api/chat (a Vercel Function), which answers from the site's own content and
 * streams the reply back as plain text. The conversation lives in sessionStorage only,
 * so it survives moving between pages and is gone when the tab closes.
 */
type Msg = { role: "user" | "assistant"; content: string; error?: boolean };

const STORE = "viora-chat-v1";
const MAX_INPUT = 1500;
const SUGGESTIONS = [
  "How does co-hosting work?",
  "What does a co-host cost?",
  "Do I need a licence in Waterloo?",
  "Which areas do you serve?",
];
const GREETING =
  "Hi! I can answer questions about co-hosting with Viora, our homes, and short-term rental rules in Ontario. What would you like to know?";

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const panelId = useId();
  const titleId = useId();
  const launcher = useRef<HTMLButtonElement>(null);
  const field = useRef<HTMLTextAreaElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const abort = useRef<AbortController | null>(null);

  // Restore this tab's conversation.
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(STORE);
      const parsed: unknown = saved ? JSON.parse(saved) : null;
      // Only restore well-formed messages; anything else in storage is ignored.
      if (Array.isArray(parsed))
        setMessages(
          parsed
            .filter(
              (m): m is Msg =>
                !!m && typeof m === "object" && (m.role === "user" || m.role === "assistant") && typeof m.content === "string",
            )
            .map((m) => ({ role: m.role, content: m.content.slice(0, 8000), ...(m.error ? { error: true } : {}) }))
            .slice(-30),
        );
    } catch {
      /* storage blocked: start empty */
    }
    return () => abort.current?.abort();
  }, []);

  useEffect(() => {
    if (busy) return; // save finished replies, not every streamed character
    try {
      sessionStorage.setItem(STORE, JSON.stringify(messages.slice(-30)));
    } catch {
      /* ignore */
    }
  }, [messages, busy]);

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight });
  }, [messages, open]);

  useEffect(() => {
    if (open) field.current?.focus();
  }, [open]);

  const close = useCallback(() => {
    setOpen(false);
    launcher.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  async function send(text: string) {
    const question = text.trim().slice(0, MAX_INPUT);
    if (!question || busy) return;
    const history: Msg[] = [...messages.filter((m) => !m.error), { role: "user", content: question }];
    setMessages([...history, { role: "assistant", content: "" }]);
    setInput("");
    setBusy(true);
    const controller = new AbortController();
    abort.current = controller;
    const fail = (content: string) =>
      setMessages((prev) => [...prev.slice(0, -1), { role: "assistant", content, error: true }]);
    try {
      const res = await fetch("/api/chat/", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ messages: history.map(({ role, content }) => ({ role, content })) }),
        signal: controller.signal,
      });
      if (!res.ok || !res.body) {
        const data = (await res.json().catch(() => null)) as { error?: string } | null;
        fail(data?.error ?? "Sorry, the assistant is unavailable right now. Please message us on WhatsApp.");
        return;
      }
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let reply = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        reply += decoder.decode(value, { stream: true });
        const current = reply;
        setMessages((prev) => [...prev.slice(0, -1), { role: "assistant", content: current }]);
      }
      if (!reply.trim()) fail("Sorry, I didn't get an answer for that. Please try again, or message us on WhatsApp.");
    } catch (e) {
      if ((e as Error).name !== "AbortError") fail("Sorry, I couldn't connect. Check your connection and try again.");
    } finally {
      setBusy(false);
      abort.current = null;
    }
  }

  function reset() {
    abort.current?.abort();
    setMessages([]);
    setBusy(false);
    field.current?.focus();
  }

  return (
    <>
      <button
        ref={launcher}
        type="button"
        onClick={() => (open ? close() : setOpen(true))}
        aria-expanded={open}
        aria-controls={panelId}
        className="chat-float fixed z-30 inline-flex items-center gap-2 rounded-full bg-evergreen-900 p-3.5 text-[0.9375rem] font-semibold text-linen-50 shadow-lifted transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass-500 sm:py-3 sm:pl-3.5 sm:pr-4"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6 text-brass-300" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.9A8 8 0 1 1 21 12Z" />
          <path d="M8.5 10.5h7M8.5 13.5h4.5" />
        </svg>
        <span className="sr-only sm:not-sr-only">{open ? "Close chat" : "Ask a question"}</span>
      </button>

      <div
        id={panelId}
        role="dialog"
        aria-modal="false"
        aria-labelledby={titleId}
        hidden={!open}
        className="chat-panel fixed z-50 flex flex-col overflow-hidden border border-line bg-surface-raised text-ink shadow-lifted"
      >
        <header className="flex items-center gap-3 bg-evergreen-900 px-4 py-3 text-linen-50">
          <svg viewBox="0 0 28 28" aria-hidden="true" className="h-7 w-7 shrink-0" fill="none">
            <path d="M4 9.5 14 3l10 6.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="text-brass-300" />
            <path d="M8.5 11.5 14 23l5.5-11.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <div className="min-w-0 flex-1">
            <h2 id={titleId} className="font-display text-lg leading-tight">Viora assistant</h2>
            <p className="text-xs text-linen-300">Answers from our website · usually instant</p>
          </div>
          {messages.length > 0 && (
            <button type="button" onClick={reset} className="rounded-full px-2.5 py-1 text-xs font-medium text-linen-200 hover:bg-evergreen-800 hover:text-linen-50 focus-visible:outline-2 focus-visible:outline-brass-300">
              New chat
            </button>
          )}
          <button type="button" onClick={close} aria-label="Close chat" className="rounded-full p-1.5 text-linen-200 hover:bg-evergreen-800 hover:text-linen-50 focus-visible:outline-2 focus-visible:outline-brass-300">
            <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </header>

        <div ref={scroller} className="flex-1 space-y-3 overflow-y-auto px-4 py-4 text-[0.9375rem] leading-relaxed" aria-live="polite" aria-busy={busy}>
          <Bubble role="assistant">{GREETING}</Bubble>
          {messages.length === 0 && (
            <div className="flex flex-wrap gap-2 pt-1">
              {SUGGESTIONS.map((s) => (
                <button key={s} type="button" onClick={() => send(s)} className="rounded-full border border-line-strong bg-surface px-3 py-1.5 text-sm text-ink hover:border-evergreen-600 hover:bg-evergreen-50 focus-visible:outline-2 focus-visible:outline-evergreen-700">
                  {s}
                </button>
              ))}
            </div>
          )}
          {messages.map((m, i) =>
            m.role === "user" ? (
              <Bubble key={i} role="user">{m.content}</Bubble>
            ) : (
              <Bubble key={i} role="assistant" error={m.error}>
                {m.content ? <ChatMarkdown text={m.content} /> : <Typing />}
              </Bubble>
            ),
          )}
        </div>

        <div className="border-t border-line bg-surface px-3 pb-3 pt-2.5">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void send(input);
            }}
            className="flex items-end gap-2"
          >
            <label htmlFor={`${panelId}-input`} className="sr-only">Your question</label>
            <textarea
              ref={field}
              id={`${panelId}-input`}
              rows={1}
              value={input}
              maxLength={MAX_INPUT}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  void send(input);
                }
              }}
              placeholder="Type your question…"
              className="max-h-32 min-h-11 flex-1 resize-none rounded-2xl border border-line-strong bg-surface-raised px-3.5 py-2.5 text-[0.9375rem] text-ink placeholder:text-ink-subtle focus:border-evergreen-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-evergreen-200"
            />
            <button
              type="submit"
              disabled={busy || !input.trim()}
              aria-label="Send"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-evergreen-900 text-linen-50 hover:bg-evergreen-800 disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-evergreen-700"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
          </form>
          <div className="mt-2 flex items-center justify-between gap-3 text-[0.75rem] leading-snug text-ink-subtle">
            <p>
              AI answers can be wrong, and aren&apos;t legal or tax advice. Please don&apos;t share personal details.{" "}
              <a href="/legal/privacy-policy/#sharing" className="underline underline-offset-2 hover:text-ink">Privacy</a>
            </p>
            <a
              href={whatsappHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#25D366] px-2.5 py-1 font-semibold text-[#0b3d20] hover:brightness-95"
            >
              <IconWhatsApp className="h-3.5 w-3.5" />
              WhatsApp
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

function Bubble({ role, error, children }: { role: Msg["role"]; error?: boolean; children: ReactNode }) {
  if (role === "user")
    return (
      <div className="ml-10 flex justify-end">
        <div className="whitespace-pre-wrap rounded-2xl rounded-br-md bg-evergreen-800 px-3.5 py-2 text-linen-50">{children}</div>
      </div>
    );
  return (
    <div className="mr-8">
      <div className={`rounded-2xl rounded-bl-md px-3.5 py-2 ${error ? "border border-brass-300 bg-brass-50 text-ink" : "bg-evergreen-50 text-ink"}`}>{children}</div>
    </div>
  );
}

function Typing() {
  return (
    <span className="inline-flex gap-1 py-1" aria-label="Typing">
      {[0, 1, 2].map((i) => (
        <span key={i} className="chat-dot h-1.5 w-1.5 rounded-full bg-evergreen-500" style={{ animationDelay: `${i * 150}ms` }} />
      ))}
    </span>
  );
}
