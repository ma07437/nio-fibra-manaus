import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { articles, getArticle } from "@/content/articles";

const SITE_URL = "https://niofibramanaus.sites-de-vendas-nio-fibra.workers.dev";
const WA = "5592984908759";

export const Route = createFileRoute("/dicas/$slug")({
  loader: ({ params }) => {
    const article = getArticle(params.slug);
    if (!article) throw notFound();
    return { article };
  },
  head: ({ params, loaderData }) => {
    const a = loaderData?.article;
    if (!a) return { meta: [{ title: "Artigo não encontrado | Nio Fibra" }, { name: "robots", content: "noindex" }] };
    const url = `${SITE_URL}/dicas/${params.slug}`;
    return {
      meta: [
        { title: a.seoTitle },
        { name: "description", content: a.description },
        { property: "og:title", content: a.seoTitle },
        { property: "og:description", content: a.description },
        { property: "og:type", content: "article" },
        { property: "og:url", content: url },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: a.title,
            description: a.description,
            inLanguage: "pt-BR",
            mainEntityOfPage: url,
            author: { "@id": `${SITE_URL}/#organization` },
            publisher: { "@id": `${SITE_URL}/#organization` },
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
              { "@type": "ListItem", position: 2, name: "Dicas", item: `${SITE_URL}/dicas` },
              { "@type": "ListItem", position: 3, name: a.title, item: url },
            ],
          }),
        },
      ],
    };
  },
  component: ArticlePage,
  notFoundComponent: () => (
    <main className="mx-auto max-w-2xl px-5 py-20 text-center">
      <h1 className="text-2xl font-black">Artigo não encontrado</h1>
      <Link to="/dicas" className="mt-4 inline-block underline">Ver todas as dicas</Link>
    </main>
  ),
  errorComponent: () => (
    <main className="mx-auto max-w-2xl px-5 py-20 text-center">
      <h1 className="text-2xl font-black">Não foi possível carregar o artigo</h1>
      <Link to="/dicas" className="mt-4 inline-block underline">Ver todas as dicas</Link>
    </main>
  ),
});

function ArticlePage() {
  const { article: a } = Route.useLoaderData();
  const others = articles.filter((x) => x.slug !== a.slug).slice(0, 3);
  return (
    <main className="min-h-screen" style={{ backgroundColor: "var(--brand-cream, #fbf8f1)" }}>
      <article className="mx-auto max-w-3xl px-5 py-12 text-slate-800">
        <nav aria-label="Navegação" className="text-sm">
          <Link to="/" className="font-semibold underline" style={{ color: "var(--brand-dark)" }}>Início</Link>
          {" / "}
          <Link to="/dicas" className="font-semibold underline" style={{ color: "var(--brand-dark)" }}>Dicas</Link>
        </nav>
        <h1 className="mt-6 text-3xl font-black leading-tight md:text-4xl" style={{ color: "var(--brand-dark)" }}>
          {a.title}
        </h1>
        <p className="mt-4 text-lg">{a.intro}</p>
        {a.sections.map((s) => (
          <section key={s.heading} className="mt-8">
            <h2 className="text-2xl font-extrabold" style={{ color: "var(--brand-dark)" }}>{s.heading}</h2>
            {s.paragraphs.map((p) => (
              <p key={p} className="mt-3 leading-relaxed">{p}</p>
            ))}
            {s.bullets && (
              <ul className="mt-3 list-disc space-y-1 pl-6">
                {s.bullets.map((b) => <li key={b}>{b}</li>)}
              </ul>
            )}
          </section>
        ))}
        <section className="mt-10">
          <h2 className="text-2xl font-extrabold" style={{ color: "var(--brand-dark)" }}>Dúvidas comuns</h2>
          {a.faq.map((f) => (
            <div key={f.q} className="mt-4">
              <h3 className="font-bold">{f.q}</h3>
              <p className="mt-1">{f.a}</p>
            </div>
          ))}
        </section>
        <div className="mt-10 flex flex-wrap gap-3">
          <a
            href={`https://wa.me/${WA}?text=${encodeURIComponent(`Olá! ${a.cta}`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full px-6 py-3 font-semibold text-white"
            style={{ backgroundColor: "var(--brand-pink)" }}
          >
            Falar com consultor no WhatsApp
          </a>
          <Link to="/" hash="planos" className="rounded-full border-2 px-6 py-3 font-semibold" style={{ borderColor: "var(--brand-dark)", color: "var(--brand-dark)" }}>
            Ver planos e preços
          </Link>
        </div>
        <aside className="mt-12">
          <h2 className="text-xl font-extrabold" style={{ color: "var(--brand-dark)" }}>Leia também</h2>
          <ul className="mt-3 space-y-2">
            {others.map((o) => (
              <li key={o.slug}>
                <Link to="/dicas/$slug" params={{ slug: o.slug }} className="underline">{o.title}</Link>
              </li>
            ))}
          </ul>
        </aside>
      </article>
    </main>
  );
}
