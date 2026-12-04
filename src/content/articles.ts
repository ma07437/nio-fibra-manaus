export type ArticleSection = { heading: string; paragraphs: string[]; bullets?: string[] };
export type Article = {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  intro: string;
  sections: ArticleSection[];
  faq: { q: string; a: string }[];
  cta: string;
};

export const articles: Article[] = [
  {
    slug: "como-escolher-plano-internet-fibra-optica",
    title: "Como escolher um plano de internet fibra óptica?",
    seoTitle: "Como escolher um plano de internet fibra óptica | Nio Fibra",
    description:
      "Veja como escolher o plano de internet fibra óptica ideal: quantas pessoas usam, quantos aparelhos, Wi-Fi 6, preço fixo e o que comparar antes de contratar.",
    intro:
      "Escolher internet fibra óptica fica fácil quando você olha para o uso real da casa: quantas pessoas, quantos aparelhos e o que cada um faz ao mesmo tempo.",
    sections: [
      {
        heading: "1. Conte pessoas e aparelhos conectados",
        paragraphs: [
          "Celulares, TVs, notebooks, videogames e câmeras dividem a mesma conexão. Quanto mais aparelhos usando ao mesmo tempo, mais velocidade você precisa para ninguém travar.",
        ],
        bullets: [
          "1 a 2 pessoas: 600 Mega atende bem streaming, estudos e trabalho remoto.",
          "3 a 4 pessoas: 800 Mega dá folga para vários vídeos e chamadas ao mesmo tempo.",
          "Casa cheia, gamers ou criadores de conteúdo: 1 Giga.",
        ],
      },
      {
        heading: "2. Verifique a qualidade do Wi-Fi",
        paragraphs: [
          "Não adianta ter muita velocidade se o roteador não entrega o sinal pela casa. Roteadores Wi-Fi 6 lidam melhor com muitos aparelhos conectados.",
        ],
      },
      {
        heading: "3. Compare preço e condições",
        paragraphs: [
          "Olhe o valor mensal, o desconto no pagamento com cartão de crédito e se o preço é fixo por um período. Isso evita surpresas na fatura.",
        ],
      },
    ],
    faq: [
      { q: "Fibra óptica é melhor que internet via rádio ou cabo?", a: "Em geral sim: a fibra oferece mais estabilidade e velocidades mais altas, inclusive de upload." },
      { q: "Posso mudar de plano depois?", a: "Sim. Fale com o consultor pelo WhatsApp para ver as opções disponíveis no seu endereço." },
    ],
    cta: "Quero ajuda para escolher meu plano de internet fibra.",
  },
  {
    slug: "diferenca-600-mega-800-mega-1-giga",
    title: "Qual a diferença entre 600 Mega, 800 Mega e 1 Giga?",
    seoTitle: "600 Mega, 800 Mega ou 1 Giga: qual escolher? | Nio Fibra",
    description:
      "Entenda a diferença entre internet de 600 Mega, 800 Mega e 1 Giga, para quem cada velocidade é indicada e quanto custa cada plano Nio Fibra.",
    intro:
      "A diferença entre os planos é quanta coisa a sua casa consegue fazer ao mesmo tempo sem perder qualidade. Veja qual combina com você.",
    sections: [
      {
        heading: "Nio Fibra Essencial — 600 Mega",
        paragraphs: [
          "Indicado para casal, estudos e streaming. R$ 110,00/mês ou R$ 95,00/mês no cartão de crédito.",
        ],
      },
      {
        heading: "Nio Fibra Super — 800 Mega",
        paragraphs: [
          "Para famílias com vários aparelhos ligados ao mesmo tempo. R$ 140,00/mês ou R$ 125,00/mês no cartão de crédito. Inclui 1 chip 5G 10 GB.",
        ],
      },
      {
        heading: "Nio Fibra Ultra — 1 Giga",
        paragraphs: [
          "Para casas muito conectadas, jogos online, downloads pesados e trabalho com arquivos grandes. R$ 170,00/mês ou R$ 155,00/mês no cartão de crédito. Inclui 1 chip 5G 20 GB e Globoplay 12 meses.",
        ],
      },
      {
        heading: "Como decidir",
        paragraphs: [
          "Se hoje a internet trava quando todo mundo está em casa, suba um nível. Se mora sozinho ou a dois, o 600 Mega costuma sobrar.",
        ],
      },
    ],
    faq: [
      { q: "1 Giga faz diferença no celular?", a: "Faz quando vários aparelhos usam a rede juntos. Um único celular raramente usa 1 Giga sozinho." },
      { q: "A velocidade é a mesma no Wi-Fi e no cabo?", a: "No cabo a velocidade chega mais perto do contratado. No Wi-Fi ela depende da distância, de paredes e do aparelho." },
    ],
    cta: "Quero saber qual plano de fibra é ideal para minha casa.",
  },
  {
    slug: "o-que-e-wi-fi-6",
    title: "O que é Wi-Fi 6 e quais são suas vantagens?",
    seoTitle: "O que é Wi-Fi 6 e quais as vantagens | Nio Fibra",
    description:
      "Saiba o que é Wi-Fi 6, a diferença para o Wi-Fi 5 e por que ele melhora a internet em casas com muitos aparelhos conectados.",
    intro:
      "Wi-Fi 6 (padrão 802.11ax) é a geração mais recente de Wi-Fi amplamente usada em roteadores. Ele foi pensado para casas com muitos aparelhos ligados ao mesmo tempo.",
    sections: [
      {
        heading: "Principais vantagens",
        paragraphs: ["Comparado ao Wi-Fi 5, o Wi-Fi 6 traz:"],
        bullets: [
          "Melhor desempenho com muitos aparelhos conectados.",
          "Menor latência, bom para jogos e chamadas de vídeo.",
          "Mais eficiência de bateria em celulares e dispositivos compatíveis.",
        ],
      },
      {
        heading: "Preciso de aparelhos compatíveis?",
        paragraphs: [
          "Para aproveitar tudo, sim. Mas aparelhos antigos continuam funcionando normalmente em um roteador Wi-Fi 6.",
        ],
      },
    ],
    faq: [
      { q: "Wi-Fi 6 aumenta a velocidade contratada?", a: "Não aumenta o plano, mas ajuda a entregar melhor a velocidade contratada pela casa." },
    ],
    cta: "Quero internet fibra com Wi-Fi 6.",
  },
  {
    slug: "como-melhorar-sinal-internet-em-casa",
    title: "Como melhorar o sinal de internet em casa?",
    seoTitle: "Como melhorar o sinal de Wi-Fi em casa | Nio Fibra",
    description:
      "Dicas práticas para melhorar o sinal do Wi-Fi em casa: posição do roteador, interferências, rede 5 GHz e quando usar cabo.",
    intro: "Pequenos ajustes costumam resolver boa parte dos problemas de sinal fraco.",
    sections: [
      {
        heading: "Dicas rápidas",
        paragraphs: ["Antes de trocar de plano, teste estas dicas:"],
        bullets: [
          "Deixe o roteador em lugar alto, central e aberto, longe de armários.",
          "Afaste de micro-ondas, espelhos e aquários.",
          "Use a rede 5 GHz perto do roteador e a 2,4 GHz em cômodos distantes.",
          "Ligue TV e videogame no cabo de rede sempre que puder.",
          "Reinicie o roteador se a conexão ficar instável.",
        ],
      },
      {
        heading: "Quando pensar em mais velocidade",
        paragraphs: [
          "Se o sinal está bom mas a internet fica lenta quando todos usam juntos, talvez seja hora de um plano mais rápido.",
        ],
      },
    ],
    faq: [
      { q: "Repetidor resolve?", a: "Pode ajudar em casas grandes, mas o melhor resultado costuma vir de um bom roteador bem posicionado." },
    ],
    cta: "Minha internet está fraca, quero ajuda.",
  },
  {
    slug: "velocidade-ideal-para-videos-e-jogos",
    title: "Qual velocidade de internet é ideal para assistir a vídeos e jogar?",
    seoTitle: "Velocidade de internet ideal para streaming e jogos | Nio Fibra",
    description:
      "Descubra quanta internet você precisa para assistir vídeos em HD e 4K, jogar online e fazer chamadas de vídeo sem travar.",
    intro:
      "Cada atividade usa uma parte da conexão. O que pesa é somar tudo que acontece ao mesmo tempo na casa.",
    sections: [
      {
        heading: "Streaming de vídeo",
        paragraphs: [
          "Um vídeo em 4K costuma usar cerca de 25 Mbps por tela. Com várias TVs ligadas, o consumo se soma.",
        ],
      },
      {
        heading: "Jogos online",
        paragraphs: [
          "Para jogar, a estabilidade e a baixa latência importam mais que a velocidade. A fibra óptica ajuda nisso. Já baixar jogos e atualizações é mais rápido com mais velocidade.",
        ],
      },
      {
        heading: "Resumo",
        paragraphs: [],
        bullets: [
          "Poucas telas e jogos casuais: 600 Mega.",
          "Várias telas em 4K ao mesmo tempo: 800 Mega.",
          "Gamers, downloads grandes e casa cheia: 1 Giga.",
        ],
      },
    ],
    faq: [
      { q: "Ping baixo depende do plano?", a: "Depende mais da tecnologia e da rede. Usar cabo no videogame também ajuda bastante." },
    ],
    cta: "Quero internet fibra para jogar e assistir sem travar.",
  },
  {
    slug: "como-funciona-internet-fibra-optica",
    title: "Internet fibra óptica: como funciona?",
    seoTitle: "Como funciona a internet fibra óptica | Nio Fibra",
    description:
      "Entenda como funciona a internet fibra óptica, por que ela é mais rápida e estável e o que muda na instalação da sua casa.",
    intro:
      "Na fibra óptica, os dados viajam como pulsos de luz dentro de fios finos de vidro, em vez de sinais elétricos em cabos de cobre.",
    sections: [
      {
        heading: "Por que é mais rápida e estável",
        paragraphs: [
          "A luz sofre pouca interferência elétrica e perde pouco sinal na distância. Por isso a fibra mantém a velocidade mais estável, inclusive em horários de pico.",
        ],
      },
      {
        heading: "Como é a instalação",
        paragraphs: [
          "Um técnico leva a fibra até a sua casa e instala um equipamento que converte a luz em internet para o roteador Wi-Fi.",
        ],
      },
    ],
    faq: [
      { q: "Fibra óptica cai com chuva?", a: "A fibra não sofre interferência elétrica, por isso tende a ser mais estável que outras tecnologias." },
    ],
    cta: "Quero saber se a fibra Nio chega no meu endereço.",
  },
  {
    slug: "internet-para-pequenas-empresas",
    title: "Como escolher internet para pequenas empresas?",
    seoTitle: "Internet fibra para pequenas empresas (CNPJ) | Nio Fibra",
    description:
      "Veja o que avaliar na internet da sua empresa: estabilidade, Wi-Fi para clientes, segurança e o plano Nio Fibra Ultra Empresarial de 1 Giga.",
    intro:
      "Na empresa, internet parada é venda perdida. Maquininha, sistema, atendimento e Wi-Fi de clientes dependem dela.",
    sections: [
      {
        heading: "O que avaliar",
        paragraphs: [],
        bullets: [
          "Estabilidade para maquininhas e sistemas de gestão.",
          "Wi-Fi que cubra todo o espaço, inclusive para clientes.",
          "Segurança digital para os computadores da empresa.",
          "Preço previsível para planejar o caixa.",
        ],
      },
      {
        heading: "Nio Fibra Ultra Empresarial — 1 Giga",
        paragraphs: [
          "Plano para CNPJ com Wi-Fi 6 Mesh, McAfee e preço fixo até 2030: R$ 160,00/mês ou R$ 145,00/mês no cartão de crédito.",
        ],
      },
    ],
    faq: [
      { q: "Preciso ter CNPJ?", a: "Sim, o plano empresarial é para empresas com CNPJ." },
    ],
    cta: "Quero internet fibra para minha empresa.",
  },
];

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);
