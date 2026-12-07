import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ShoppingCart,
  Wifi,
  Wallet,
  PlayCircle,
  WifiHigh,
  Sparkles,
  Shield,
  MonitorSmartphone,
  ArrowUp,
  Plus,
  User,
  Accessibility,
  Smartphone,
} from "lucide-react";
import awardImg from "@/assets/award.jpg";
import { ChatBot } from "@/components/ChatBot";
import { articles } from "@/content/articles";
import headerImg from "@/assets/rodape-superior.png.asset.json";
import whatsappLogo from "@/assets/whatsapp-logo.png.asset.json";

import planEssencial from "@/assets/plan-essencial.jpg";
import planSuper from "@/assets/plan-super.jpg";
import planUltra from "@/assets/plan-ultra.jpg";
import buildingImg from "@/assets/building-balloon.jpg";
import heroHouse from "@/assets/hero-house.jpg";

const SITE_URL = "https://niofibrainternet.lovable.app";
const HOME_TITLE =
  "Internet Fibra Nio em Manaus — 600 Mega a 1 Giga | Matheus Almeida";
const HOME_DESCRIPTION =
  "Internet fibra Nio em Manaus: 600 Mega R$ 110/mês, 800 Mega R$ 140/mês e 1 Giga a partir de R$ 170/mês. Wi-Fi 6, Globoplay incluso, preço fixo até janeiro de 2030 e instalação grátis sujeita à viabilidade. Consulte a cobertura pelo CEP no WhatsApp (92) 98490-8759.";
const HOME_OG_IMAGE =
  "https://storage.googleapis.com/gpt-engineer-file-uploads/attachments/og-images/f166180e-6de3-4a41-a637-1d73856b5bc4";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: HOME_TITLE },
      { name: "description", content: HOME_DESCRIPTION },
      { property: "og:title", content: HOME_TITLE },
      { property: "og:description", content: HOME_DESCRIPTION },
      { property: "og:url", content: SITE_URL + "/" },
      { property: "og:image", content: HOME_OG_IMAGE },
      { property: "og:image:alt", content: "Nio Internet — Fibra Óptica com Wi-Fi 6" },
      { name: "twitter:title", content: HOME_TITLE },
      { name: "twitter:description", content: HOME_DESCRIPTION },
      { name: "twitter:image", content: HOME_OG_IMAGE },
    ],
    links: [{ rel: "canonical", href: SITE_URL + "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "Internet Fibra Óptica",
          provider: { "@type": "Organization", name: "Nio Internet", url: SITE_URL },
          areaServed: {
            "@type": "City",
            name: "Manaus",
            containedInPlace: { "@type": "State", name: "Amazonas", containedInPlace: { "@type": "Country", name: "Brasil" } },
          },
          telephone: "+55-92-98490-8759",
          description:
            "Planos de internet fibra óptica residencial e empresarial com Wi-Fi 6, alta velocidade e internet ilimitada.",
          offers: [
            { "@type": "Offer", name: "Nio Fibra Essencial 600 Mega", price: "110.00", priceCurrency: "BRL", category: "Internet Residencial" },
            { "@type": "Offer", name: "Nio Fibra Super 800 Mega", price: "140.00", priceCurrency: "BRL", category: "Internet Residencial" },
            { "@type": "Offer", name: "Nio Fibra Ultra 1 Giga", price: "170.00", priceCurrency: "BRL", category: "Internet Residencial" },
          ],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "InternetServiceProvider",
          name: "Matheus Almeida — Nio Fibra Manaus",
          description:
            "Consultor Nio Fibra em Manaus. Internet fibra óptica residencial e empresarial de 600 Mega a 1 Giga, com Wi-Fi 6, preço fixo até janeiro de 2030 e instalação grátis sujeita à viabilidade.",
          url: SITE_URL,
          telephone: "+55-92-98490-8759",
          priceRange: "R$ 110 - R$ 200",
          areaServed: {
            "@type": "City",
            name: "Manaus",
            containedInPlace: { "@type": "State", name: "Amazonas", containedInPlace: { "@type": "Country", name: "Brasil" } },
          },
          sameAs: [
            "https://sites.google.com/view/nio-fibra-manaus",
            "https://www.tiktok.com/@nio.fibra",
            "https://www.facebook.com/100006195881493",
          ],
          contactPoint: {
            "@type": "ContactPoint",
            telephone: "+55-92-98490-8759",
            contactType: "sales",
            areaServed: "BR-AM",
            availableLanguage: "Portuguese",
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "A Nio Fibra atende em Manaus?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Sim. A Nio Fibra atende Manaus, com cobertura que varia por CEP e bairro. Envie seu CEP no WhatsApp (92) 98490-8759 para confirmar a cobertura e agendar a instalação.",
              },
            },
            {
              "@type": "Question",
              name: "A Nio Internet oferece Wi-Fi 6?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Sim. Todos os planos Nio incluem roteador Wi-Fi 6 para maior velocidade e estabilidade.",
              },
            },
            {
              "@type": "Question",
              name: "A internet da Nio é ilimitada?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Sim. Todos os planos de fibra óptica da Nio são ilimitados, sem franquia de dados.",
              },
            },
            {
              "@type": "Question",
              name: "A Nio atende empresas?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Sim. A Nio oferece planos empresariais de fibra óptica com alta velocidade e suporte dedicado.",
              },
            },
            {
              "@type": "Question",
              name: "Como saber se a Nio chegou na minha região?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Você pode consultar a disponibilidade via WhatsApp (92) 98490-8759 e nossa equipe confirma a cobertura.",
              },
            },
          ],
        }),
      },
    ],
  }),
  component: Index,
});

const NioLogo = ({ className = "" }: { className?: string }) => (
  <svg
    viewBox="0 0 124 60"
    className={`h-8 w-auto ${className}`}
    role="img"
    aria-label="Nio"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <g fill="var(--brand-green)">
      {/* n */}
      <path d="M4 56 V22 h11 v5 c3.2-3.8 7.6-6 12.8-6 C36 21 41 26.4 41 35.2 V56 H30 V37.6 c0-4.4-2.2-7-6-7-4 0-6.8 2.8-6.8 7.4 V56 Z" />
      {/* i stem */}
      <rect x="48" y="22" width="11" height="34" rx="2" />
      {/* i dot */}
      <circle cx="53.5" cy="12" r="6" />
      {/* o */}
      <path d="M85 21 c11 0 19 7.8 19 18 s-8 18-19 18 -19-7.8-19-18 8-18 19-18 z m0 10 c-4.6 0-8 3.4-8 8 s3.4 8 8 8 8-3.4 8-8-3.4-8-8-8 z" />
    </g>
  </svg>
);

const WHATSAPP_NUMBER = "5592984908759";
const waLink = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

const Header = () => (
  <header className="sticky top-0 z-40 w-full">
    <a
      href="http://niointernet.com.br/ajuda"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Já sou cliente - Central de ajuda Nio"
    >
      <img
        src={headerImg.url}
        alt="Nio - Já sou cliente"
        className="block w-full h-auto"
      />
    </a>
  </header>
);

type Slide = {
  key: string;
  image: string;
  imageAlt: string;
  imageClass: string;
  title: React.ReactNode;
  caption: string;
};

const heroSlides: Slide[] = [
  {
    key: "award",
    image: awardImg,
    imageAlt: "Troféu Opensignal Nio Brazil 2025",
    imageClass: "w-[230px] md:w-[340px]",
    title: (
      <>
        Eleita a Internet fixa{" "}
        <span
          className="inline-block rounded-full px-3 py-0.5"
          style={{ backgroundColor: "var(--brand-green)", color: "var(--brand-dark)" }}
        >
          mais confiável
        </span>{" "}
        do Brasil
      </>
    ),
    caption:
      "Opensignal Awards – Experiência em Confiabilidade, Brasil, Relatório FBBE, Outubro de 2025",
  },
  {
    key: "preco",
    image: heroHouse,
    imageAlt: "Casa 3D com ícones de wifi, controle e raio",
    imageClass: "w-[280px] md:w-[420px]",
    title: (
      <>
        A internet fibra{" "}
        <span style={{ color: "var(--brand-green)" }}>com preço fixo</span> até janeiro de 2030
      </>
    ),
    caption: "Planos a partir de R$ 110/mês — sem reajuste surpresa.",
  },
];

const Hero = () => {
  const [idx, setIdx] = useState(0);
  const total = heroSlides.length;

  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % total), 5500);
    return () => clearInterval(t);
  }, [total]);

  const go = (dir: number) => setIdx((i) => (i + dir + total) % total);

  return (
    <section
      className="relative overflow-hidden"
      style={{ backgroundColor: "var(--brand-cream)" }}
    >
      <div
        className="absolute -left-20 top-10 h-[420px] w-[260px] rounded-full opacity-90"
        style={{ backgroundColor: "var(--brand-green)" }}
      />

      <div className="relative">
        <div className="mx-auto max-w-6xl px-5 pt-8 md:pt-10">
          <h1 className="text-center text-2xl font-black leading-tight tracking-tight md:text-left md:text-3xl" style={{ color: "oklch(0.32 0.12 145)" }}>
            Internet Fibra Nio em Manaus — Fibra Óptica de Alta Velocidade com Wi-Fi 6
          </h1>
        </div>
        <div
          className="flex transition-transform duration-700 ease-out"
          style={{ transform: `translateX(-${idx * 100}%)` }}
        >
          {heroSlides.map((s, i) => {
            const active = i === idx;
            return (
              <div
                key={s.key}
                className="min-w-full px-5 pb-16 pt-6 md:pt-8"
                aria-hidden={!active}
              >
                <div className="mx-auto grid max-w-6xl items-center gap-6 md:grid-cols-2">
                  <div
                    className="relative z-10 flex justify-center transition-all duration-700"
                    style={{
                      opacity: active ? 1 : 0,
                      transform: active ? "translateY(0) scale(1)" : "translateY(20px) scale(0.95)",
                    }}
                  >
                    <img
                      src={s.image}
                      alt={s.imageAlt}
                      width={420}
                      height={520}
                      loading="lazy"
                      decoding="async"
                      className={`h-auto ${s.imageClass} drop-shadow-xl`}
                    />
                  </div>
                  <div
                    className="relative z-10 transition-all duration-700 delay-150"
                    style={{
                      opacity: active ? 1 : 0,
                      transform: active ? "translateX(0)" : "translateX(30px)",
                    }}
                  >
                    <h2
                      className="text-[2.5rem] font-black leading-[1.05] tracking-tight md:text-6xl"
                      style={{ color: "oklch(0.32 0.12 145)" }}
                    >
                      {s.title}
                    </h2>
                    <p className="mt-6 max-w-md text-sm text-muted-foreground md:text-base">
                      {s.caption}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <button
          aria-label="anterior"
          onClick={() => go(-1)}
          className="absolute left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-md transition-transform hover:scale-110"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          aria-label="próximo"
          onClick={() => go(1)}
          className="absolute right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-md transition-transform hover:scale-110"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        <div className="absolute inset-x-0 bottom-2 z-20 flex justify-center gap-2">
          {heroSlides.map((s, i) => (
            <button
              key={s.key}
              onClick={() => setIdx(i)}
              aria-label={`Slide ${i + 1}`}
              className="h-2 rounded-full transition-all duration-300"
              style={{
                width: i === idx ? 28 : 8,
                backgroundColor: i === idx ? "var(--brand-dark)" : "oklch(0.7 0.05 150)",
              }}
            />
          ))}
        </div>
      </div>

    </section>
  );
};

type Plan = {
  name: string;
  speed: string;
  price: string;
  cardPrice: string;
  image: string;
  features: { icon: React.ReactNode; label: React.ReactNode }[];
  description: string;
  badge?: string;
};

const plans: Plan[] = [
  {
    name: "Nio Fibra Essencial",
    speed: "600 Mega",
    price: "110",
    cardPrice: "95",
    image: planEssencial,
    features: [
      { icon: <Wifi className="h-5 w-5" />, label: "Roteador Wi-Fi" },
      { icon: <Wallet className="h-5 w-5" />, label: "Menor preço, mais economia" },
    ],
    description: "Ideal pra quem quer resolver a internet de casa com praticidade, estabilidade e economia.",
  },
  {
    name: "Nio Fibra Super",
    speed: "800 Mega",
    price: "140",
    cardPrice: "125",
    image: planSuper,
    features: [
      {
        icon: <Smartphone className="h-5 w-5" />,
        label: (
          <span>
            1 chip <span className="font-bold">5G 10 GB</span>
          </span>
        ),
      },
      {
        icon: <PlayCircle className="h-5 w-5" />,
        label: (
          <span>
            <span className="font-extrabold" style={{ color: "var(--brand-pink)" }}>
              globoplay
            </span>
            <br />
            <span className="text-xs text-muted-foreground">12 meses por nossa conta</span>
          </span>
        ),
      },
      {
        icon: <WifiHigh className="h-5 w-5" />,
        label: (
          <span>
            Roteador <span className="font-bold" style={{ color: "oklch(0.42 0.22 142)" }}>Wi-Fi 6</span>
            <br />
            <span className="text-xs text-muted-foreground">mais estabilidade, menos latência</span>
          </span>
        ),
      },
    ],
    description: "Pra quem quer subir o nível da internet e conectar vários dispositivos sem complicação.",
  },

  {
    name: "Nio Fibra Ultra",
    speed: "1 Giga",
    price: "170",
    cardPrice: "155",

    image: planUltra,
    features: [
      {
        icon: <Smartphone className="h-5 w-5" />,
        label: (
          <span>
            1 chip <span className="font-bold">5G 20 GB</span>
          </span>
        ),
      },
      {
        icon: <PlayCircle className="h-5 w-5" />,
        label: (
          <span>
            <span className="font-extrabold" style={{ color: "var(--brand-pink)" }}>
              globoplay
            </span>
            <br />
            <span className="text-xs text-muted-foreground">12 meses por nossa conta</span>
          </span>
        ),
      },
      {
        icon: <WifiHigh className="h-5 w-5" />,
        label: (
          <span>
            Roteador <span className="font-bold" style={{ color: "oklch(0.42 0.22 142)" }}>Wi-Fi 6</span>
            <br />
            <span className="text-xs text-muted-foreground">mais estabilidade, menos latência</span>
          </span>
        ),
      },
      {
        icon: <Sparkles className="h-5 w-5" />,
        label: (
          <span>
            1 ponto extra <span className="font-bold" style={{ color: "oklch(0.42 0.22 142)" }}>Wi-Fi 6 Mesh</span>
            <br />
            <span className="text-xs text-muted-foreground">cobertura ampliada</span>
          </span>
        ),
      },
    ],
    description: "Pra você que quer potência máxima e mais alcance do Wi-Fi.",
  },
];

const PlanCard = ({ plan }: { plan: Plan }) => (
  <article
    className="flex w-[300px] shrink-0 snap-center flex-col overflow-hidden rounded-[2rem] shadow-sm md:w-[340px]"
    style={{ backgroundColor: "var(--brand-cream)" }}
  >
    <div className="relative h-[220px]">
      <img
        src={plan.image}
        alt={plan.name}
        width={680}
        height={440}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/15 to-transparent" />
      {plan.badge && (
        <div className="absolute right-4 top-4 rounded-full bg-red-600 px-3 py-1 text-xs font-bold text-white shadow-md">
          {plan.badge}
        </div>
      )}
      <div className="absolute left-5 top-5 text-white">
        <p className="text-sm font-medium opacity-95">{plan.name}</p>
        <p className="text-4xl font-black leading-none">{plan.speed}</p>
      </div>
    </div>
    <div className="px-6 pt-5 text-right">
      <p className="text-2xl font-extrabold" style={{ color: "oklch(0.42 0.22 142)" }}>
        R$ {plan.price} <span className="text-sm font-medium text-muted-foreground">/mês</span>
      </p>
      <p className="text-xs text-muted-foreground">Ou R$ {plan.cardPrice} /mês no cartão</p>
    </div>
    <div className="px-6 py-5">
      <a
        href={waLink(
          `Olá! Tenho interesse no plano ${plan.name} (${plan.speed}) por R$ ${plan.price}/mês. Poderia me passar mais informações?`
        )}
        target="_blank"
        rel="noopener noreferrer"
        className="flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-sm font-semibold text-white transition-transform hover:scale-[1.01]"
        style={{ backgroundColor: "var(--brand-dark)" }}
      >
        <ShoppingCart className="h-4 w-4" />
        Selecionar plano
      </a>
    </div>
    <div className="space-y-4 px-6 pb-5">
      {plan.features.map((f, i) => (
        <div key={i} className="flex items-start gap-3" style={{ color: "var(--brand-dark)" }}>
          <span className="mt-0.5 shrink-0">{f.icon}</span>
          <div className="text-sm leading-snug">{f.label}</div>
        </div>
      ))}
    </div>
    <p className="px-6 pb-6 text-center text-sm leading-relaxed" style={{ color: "var(--brand-dark)" }}>
      {plan.description}
    </p>
    <p className="pb-5 text-center text-xs text-muted-foreground">Termos e condições</p>
  </article>
);

const Plans = () => (
  <section id="planos" className="py-14" style={{ backgroundColor: "var(--brand-cream)" }}>
    <div className="mx-auto max-w-6xl px-5">
      <h2 className="text-center text-3xl font-black md:text-4xl" style={{ color: "var(--brand-dark)" }}>
        Qual plano combina mais com você?
      </h2>
      <p className="mx-auto mt-4 max-w-xl text-center text-base text-muted-foreground">
        Informe seu CEP e descubra os planos e descontos disponíveis para sua região.
      </p>
    </div>
    <div className="mt-10 overflow-x-auto pb-4">
      <div className="flex snap-x snap-mandatory gap-5 px-5 md:justify-center">
        {plans.map((p) => (
          <PlanCard key={p.name} plan={p} />
        ))}
      </div>
    </div>
  </section>
);

const Business = () => {
  const benefits = [
    { icon: <Sparkles className="h-5 w-5" />, text: "Maquininha grátis PagBank com taxas exclusivas" },
    { icon: <Shield className="h-5 w-5" />, text: "Antivírus EXA Segurança incluso" },
    { icon: <MonitorSmartphone className="h-5 w-5" />, text: "Wi-Fi de alta performance para sua equipe" },
  ];
  return (
    <section className="bg-white py-16">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 md:grid-cols-2">
        <div className="flex justify-center">
          <img
            src={buildingImg}
            alt="Prédio inflável verde representando Nio para empresas"
            width={600}
            height={600}
            loading="lazy"
            className="h-auto w-[280px] md:w-[420px]"
          />
        </div>
        <div>
          <h2 className="text-4xl font-black" style={{ color: "var(--brand-dark)" }}>
            Nio pra empresas
          </h2>
          <p className="mt-3 text-lg" style={{ color: "var(--brand-dark)" }}>
            internet que acelera seu negócio
          </p>
          <div
            className="mt-6 rounded-3xl p-6"
            style={{ backgroundColor: "var(--brand-cream)" }}
          >
            <h3 className="text-xl font-extrabold" style={{ color: "oklch(0.32 0.1 150)" }}>
              Nossos benefícios
            </h3>
            <ul className="mt-5 space-y-5">
              {benefits.map((b) => (
                <li key={b.text} className="flex items-start gap-4">
                  <span
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-full"
                    style={{ backgroundColor: "oklch(0.9 0.04 140)", color: "oklch(0.32 0.1 150)" }}
                  >
                    {b.icon}
                  </span>
                  <p className="pt-1.5 text-base" style={{ color: "var(--brand-dark)" }}>
                    {b.text}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

const faqs = [
  "O telemarketing da Nio é feito apenas pelo prefixo 0303",
  "Saiba como bloquear ligações indesejadas no seu telefone",
  "Participe da pesquisa de satisfação da Anatel",
];

const Footer = () => {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <footer className="text-white" style={{ backgroundColor: "var(--brand-dark)" }}>
      <div className="mx-auto max-w-6xl px-5 py-14">
        <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm">
          <span>Repositório de ofertas</span>
          <span className="opacity-50">|</span>
          <span>Devolução de crédito ex-cliente</span>
          <span className="opacity-50">|</span>
          <span>Interrupção de serviços</span>
        </div>

        <h3 className="mt-12 text-lg font-bold">Fique por dentro</h3>
        <div className="mt-5 space-y-3">
          {faqs.map((f, i) => (
            <button
              key={f}
              onClick={() => setOpen(open === i ? null : i)}
              className="flex w-full items-start justify-between gap-4 rounded-2xl border border-white/15 px-5 py-5 text-left transition-colors hover:bg-white/5"
            >
              <span className="font-semibold leading-snug">{f}</span>
              <Plus
                className="h-5 w-5 shrink-0 transition-transform"
                style={{
                  color: "var(--brand-green)",
                  transform: open === i ? "rotate(45deg)" : "none",
                }}
              />
            </button>
          ))}
        </div>

        <h3 className="mt-12 text-lg font-bold">Dicas de internet fibra</h3>
        <ul className="mt-4 grid gap-2 text-sm md:grid-cols-2">
          {articles.map((a) => (
            <li key={a.slug}>
              <Link to="/dicas/$slug" params={{ slug: a.slug }} className="underline-offset-4 hover:underline">
                {a.title}
              </Link>
            </li>
          ))}
          <li>
            <Link to="/dicas" className="font-semibold underline">Ver todas as dicas</Link>
          </li>
        </ul>

        <div className="mt-14 flex flex-wrap gap-6 text-sm font-semibold">
          <a href="#">Segurança</a>
          <a href="#">Privacidade</a>
        </div>

        <div className="mt-10 flex flex-wrap items-end justify-between gap-6">
          <NioLogo className="!text-5xl" />
          <div className="text-sm leading-relaxed opacity-90">
            <p>Client Co Serviços de Rede Nordeste S.A.</p>
            <p>Todos os direitos reservados.</p>
          </div>
        </div>
      </div>

      <div className="px-5 pb-8 pt-2">
        <a
          href={waLink(
            "Olá! Gostaria de saber se a Nio já chegou no meu endereço. Pode me ajudar com a consulta?"
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="flex w-full items-center justify-center gap-3 rounded-full py-5 text-center text-base font-semibold text-white shadow-lg"
          style={{ backgroundColor: "var(--brand-pink)" }}
        >
          <img
            src={whatsappLogo.url}
            alt="WhatsApp"
            width={28}
            height={28}
            className="h-7 w-7 shrink-0 rounded-full bg-white p-0.5"
          />
          <span>
            Será que a Nio chegou aí?
            <br />
            <span className="font-bold">Clique aqui e confira</span>
          </span>
        </a>
      </div>
    </footer>
  );
};

const FloatingActions = () => (
  <>
    <button
      aria-label="acessibilidade"
      className="fixed right-0 top-32 z-30 rounded-l-xl p-3 text-white shadow-lg"
      style={{ backgroundColor: "oklch(0.62 0.15 240)" }}
    >
      <Accessibility className="h-6 w-6" />
    </button>
    <button
      aria-label="voltar ao topo"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-24 right-5 z-30 grid h-12 w-12 place-items-center rounded-full text-white shadow-lg"
      style={{ backgroundColor: "oklch(0.45 0.02 150)" }}
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  </>
);

const CookieBar = () => {
  const [show, setShow] = useState(true);
  if (!show) return null;
  return (
    <div className="fixed inset-x-3 bottom-3 z-40 mx-auto max-w-3xl rounded-2xl bg-white/95 px-5 py-4 shadow-2xl backdrop-blur">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="max-w-xs text-sm" style={{ color: "var(--brand-dark)" }}>
          Usamos cookies pra melhorar a navegação.
          <br />
          Leia a{" "}
          <a href="#" className="font-bold underline" style={{ color: "oklch(0.42 0.22 142)" }}>
            Política de Privacidade.
          </a>
        </p>
        <button
          onClick={() => setShow(false)}
          className="rounded-full px-6 py-2.5 text-sm font-semibold"
          style={{ backgroundColor: "var(--brand-green)", color: "var(--brand-dark)" }}
        >
          Entendi
        </button>
      </div>
    </div>
  );
};

function Index() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Plans />
        <section className="py-14" style={{ backgroundColor: "var(--brand-cream)" }}>
          <div className="mx-auto max-w-4xl px-5 text-center">
            <h2 className="text-3xl font-black md:text-4xl" style={{ color: "var(--brand-dark)" }}>
              Internet Fibra Nio em Manaus
            </h2>
            <p className="mt-4 leading-relaxed text-slate-700">
              A Nio Fibra atende Manaus com fibra óptica até dentro de casa, roteador incluído e preço fixo até janeiro de 2030. A cobertura varia por CEP e bairro, com atendimento em regiões como Centro, Nova Cidade, Zona Leste, São José Operário e Novo Aleixo.
            </p>
            <a
              href="https://wa.me/5592984908759"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-block rounded-full px-6 py-3 font-semibold text-white"
              style={{ backgroundColor: "var(--brand-pink)" }}
            >
              Consultar cobertura no WhatsApp
            </a>
          </div>
        </section>
        <Business />
      </main>
      <Footer />
      <FloatingActions />
      <ChatBot />
      <CookieBar />
    </div>
  );
}
