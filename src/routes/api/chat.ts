import { createFileRoute } from "@tanstack/react-router";

// Cloudflare copy: the original chat called the Lovable AI gateway with
// LOVABLE_API_KEY, which does not exist outside Lovable. This handler keeps
// the same chat UI and response shape ({ content }) but hands the visitor
// off to the consultant's WhatsApp instead of calling an AI API.
const WHATSAPP_REPLY =
  "Oi! 💚 Para te atender melhor e confirmar a cobertura no seu endereço, fala direto com o consultor Matheus no WhatsApp: [Falar no WhatsApp](https://wa.me/5592984908759) — manda seu CEP por lá que ele confirma na hora. 📶";

export const Route = createFileRoute("/api/chat")({
  server: {
    handlers: {
      POST: async () => {
        return Response.json({ content: WHATSAPP_REPLY });
      },
    },
  },
});
