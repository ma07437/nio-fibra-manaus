import { useEffect, useRef, useState } from "react";
import { MessageCircle, Send, X } from "lucide-react";

type Message = { role: "user" | "assistant"; content: string };

const INITIAL_MESSAGE: Message = {
  role: "assistant",
  content:
    "Olá! 👋 Sou consultor da Nio Fibra. Posso te ajudar a escolher o melhor plano ou tirar dúvidas. Como posso ajudar?",
};

function renderContent(text: string) {
  // Simple markdown link parser: [label](url)
  const parts: Array<{ type: "text" | "link"; text: string; url?: string }> = [];
  const regex = /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g;
  let lastIndex = 0;
  let m: RegExpExecArray | null;
  while ((m = regex.exec(text)) !== null) {
    if (m.index > lastIndex) parts.push({ type: "text", text: text.slice(lastIndex, m.index) });
    parts.push({ type: "link", text: m[1], url: m[2] });
    lastIndex = m.index + m[0].length;
  }
  if (lastIndex < text.length) parts.push({ type: "text", text: text.slice(lastIndex) });
  return parts.map((p, i) =>
    p.type === "link" ? (
      <a
        key={i}
        href={p.url}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-2 inline-flex items-center gap-1 rounded-full px-4 py-2 text-sm font-semibold text-white shadow"
        style={{ backgroundColor: "var(--brand-pink, oklch(0.65 0.2 0))" }}
      >
        {p.text}
      </a>
    ) : (
      <span key={i} style={{ whiteSpace: "pre-wrap" }}>
        {p.text}
      </span>
    ),
  );
}

export function ChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  const send = async () => {
    const text = input.trim();
    if (!text || loading) return;
    const next: Message[] = [...messages, { role: "user", content: text }];
    setMessages(next);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next }),
      });
      if (!res.ok) throw new Error(await res.text());
      const data = (await res.json()) as { content: string };
      setMessages([...next, { role: "assistant", content: data.content }]);
    } catch {
      setMessages([
        ...next,
        {
          role: "assistant",
          content:
            "Desculpe, tive um problema para responder agora. Fale com o consultor Matheus: [Falar no WhatsApp](http://wa.me/5592984908759)",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button
        aria-label={open ? "Fechar chat" : "Abrir chat"}
        onClick={() => setOpen((o) => !o)}
        className="fixed bottom-6 right-5 z-40 grid h-14 w-14 place-items-center rounded-full text-white shadow-xl transition-transform hover:scale-105"
        style={{ backgroundColor: "oklch(0.42 0.18 145)" }}
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>

      {open && (
        <div
          className="fixed bottom-24 right-4 z-40 flex w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-2xl bg-white shadow-2xl md:right-5"
          style={{ height: "min(560px, 80vh)" }}
        >
          <div
            className="flex items-center gap-3 px-4 py-3 text-white"
            style={{ backgroundColor: "oklch(0.42 0.18 145)" }}
          >
            <div className="grid h-10 w-10 place-items-center rounded-full bg-white/20 font-bold">
              N
            </div>
            <div>
              <p className="text-sm font-bold leading-tight">Consultor Nio Fibra</p>
              <p className="text-xs opacity-90">Online agora</p>
            </div>
          </div>

          <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto bg-slate-50 px-4 py-4">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed shadow-sm ${
                    m.role === "user" ? "text-white" : "bg-white text-slate-800"
                  }`}
                  style={
                    m.role === "user"
                      ? { backgroundColor: "oklch(0.42 0.18 145)" }
                      : undefined
                  }
                >
                  {renderContent(m.content)}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="rounded-2xl bg-white px-3.5 py-2.5 text-sm text-slate-500 shadow-sm">
                  <span className="inline-flex gap-1">
                    <span className="h-2 w-2 animate-bounce rounded-full bg-slate-400" />
                    <span
                      className="h-2 w-2 animate-bounce rounded-full bg-slate-400"
                      style={{ animationDelay: "0.15s" }}
                    />
                    <span
                      className="h-2 w-2 animate-bounce rounded-full bg-slate-400"
                      style={{ animationDelay: "0.3s" }}
                    />
                  </span>
                </div>
              </div>
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              void send();
            }}
            className="flex items-center gap-2 border-t bg-white px-3 py-3"
          >
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Digite sua mensagem..."
              className="flex-1 rounded-full border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none focus:border-slate-400"
              disabled={loading}
            />
            <button
              type="submit"
              aria-label="Enviar"
              disabled={loading || !input.trim()}
              className="grid h-10 w-10 place-items-center rounded-full text-white transition-opacity disabled:opacity-40"
              style={{ backgroundColor: "oklch(0.42 0.18 145)" }}
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
