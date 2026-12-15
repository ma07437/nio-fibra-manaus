import { createFileRoute, Link } from "@tanstack/react-router";
import { articles } from "@/content/articles";

const SITE_URL = "https://niofibramanaus.sites-de-vendas-nio-fibra.workers.dev";
const TITLE = "Dicas e guias de internet fibra óptica | Nio Fibra";
const DESCRIPTION =
  "Guias da Nio Fibra para escolher o plano de internet fibra ideal, entender Wi-Fi 6, melhorar o sinal em casa e contratar internet para empresas.";

export const Route = createFileRoute("/dicas/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: `${SITE_URL}/dicas` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/dicas` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Dicas", item: `${SITE_URL}/dicas` },
          ],
        }),
      },
    ],
  }),
  component: DicasPage,
});

function DicasPage() {
  return (
    <main className="min-h-screen" style={{ backgroundColor: "var(--brand-cream, #fbf8f1)" }}>
      <div className="mx-auto max-w-4xl px-5 py-12">
        <nav aria-label="Navegação" className="text-sm">
          <Link to="/" className="font-semibold underline" style={{ color: "var(--brand-dark)" }}>
            Início
          </Link>{" "}
          / Dicas
        </nav>
        <h1 className="mt-6 text-3xl font-black md:text-4xl" style={{ color: "var(--brand-dark)" }}>
          Dicas e guias de internet fibra óptica
        </h1>
        <p className="mt-3 text-slate-700">
          Respostas simples para escolher e aproveitar melhor sua internet Nio Fibra.
        </p>
        <ul className="mt-8 grid gap-4 md:grid-cols-2">
          {articles.map((a) => (
            <li key={a.slug}>
              <Link
                to="/dicas/$slug"
                params={{ slug: a.slug }}
                className="block h-full rounded-2xl bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
              >
                <h2 className="text-lg font-extrabold" style={{ color: "var(--brand-dark)" }}>
                  {a.title}
                </h2>
                <p className="mt-2 text-sm text-slate-600">{a.description}</p>
              </Link>
            </li>
          ))}
        </ul>
        <Link
          to="/"
          hash="planos"
          className="mt-10 inline-block rounded-full px-6 py-3 font-semibold text-white"
          style={{ backgroundColor: "var(--brand-pink)" }}
        >
          Ver planos de internet fibra
        </Link>
      </div>
    </main>
  );
}
