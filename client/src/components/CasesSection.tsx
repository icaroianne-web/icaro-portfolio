/* ============================================================
   DESIGN: "Deep Space Broadcast" — Cases Section
   Grid simétrico com Dossiê Transmídia, Indicador UX e Imagens Reais do Site da EDS
   ============================================================ */

import { useEffect, useRef, useState } from "react";
import { ExternalLink, Globe, Building2, TrendingUp, Sparkles, ChevronDown, ChevronUp } from "lucide-react";
import EvidenceGallery, { type Evidence } from "./EvidenceGallery";

const CASES_BG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663747808873/FfsF68pckBa2uV6MzkU5TV/cases-bg-QeazzTAEWuWpntiEmDoMC7.webp";

const cases = [
  {
    id: 1,
    tag: "Gestão Pública & Crise",
    icon: Building2,
    title: "Prefeitura de Santa Fé do Sul",
    subtitle: "Estratégia Ágil, Contenção de Danos e Mobilização Comunitária",
    year: "2020-2021",
    location: "São Paulo, Brasil",
    desafios: [
      "Prazo Crítico de Entrega: Assumi a assessoria de comunicação a apenas quatro dias da entrega da campanha audiovisual do maior projeto turístico da história da cidade (Orla do Sol), cuja proposta ainda estava em fase de formulação e precisava ser viabilizada com urgência para captação de emendas parlamentares.",
      "Crise Hídrica Severa: Necessidade de conter o iminente pânico populacional e garantir transparência em tempo real sobre as obras de engenharia emergencial (poço profundo) da prefeitura.",
      "Combate à Desinformação na Pandemia: Administrar o alto volume de boatos/fake news e a sobrecarga de atendimentos dos canais de saúde pública durante a Covid-19.",
      "Isolamento Social & Engajamento Cultural: Manter a comunidade culturalmente ativa, unida e informada de forma dinâmica durante os meses de isolamento social."
    ],
    solucoes: [
      "Imersão & Produção Audiovisual Acelerada: Roteirizei, editei, inseri trilha sonora e criei a marca oficial da Orla do Sol em tempo recorde (símbolo oficial até hoje). Incluí uma animação georreferenciada com planta 3D da orla para busca de emendas.",
      "Boletins Diários de Transparência: Conduzi cobertura jornalística in loco das obras emergenciais com informativos diários em vídeo direto do campo, estabelecendo um canal direto e confiável com a população.",
      "Chatbot de Triagem e Informação: Desenvolvi e implementei um chatbot automatizado no WhatsApp para triagem de sintomas de Covid-19, envio de boletins epidemiológicos e agendamentos de vacinação.",
      "Programas Digitais SECTUR: Criei o canal de Turismo no YouTube e produzi programas originais ('Memórias', 'Rolê da Estância', 'Biblioteca em Casa') para valorização cultural e estímulo à leitura infantil."
    ],
    impactos: [
      "Credibilidade e Recursos Federais: A campanha elevou a credibilidade da proposta, que avançou do nível estadual (Invest-SP) para o federal. Hoje, o projeto está em execução com recursos da União.",
      "Estabilidade e Aprovação Histórica (70%): A transparência da crise de abastecimento combateu a desinformação. O acervo serviu como ativo na campanha eleitoral, contribuindo para a reeleição histórica do prefeito.",
      "90% de Cobertura Vacinal: O chatbot otimizou a comunicação e a logística de vacinação de Covid-19, permitindo que a cidade superasse as metas de imunização do estado de São Paulo.",
      "Legado de Audiência e Acervo: O canal oficial de Turismo permanece ativo no YouTube, servindo como patrimônio histórico digital com milhares de visualizações orgânicas."
    ],
    results: ["Recursos Federais", "90% Cobertura Vacinal", "70% Aprovação Pública", "Canal SECTUR (YouTube)"],
    color: "#00D4FF",
    image: "/assets/orla_do_sol_header.png",
    videoDriveLink: "https://drive.google.com/drive/u/0/folders/1b_Q64rA8E6hux6nlBc6_2afuAX_MidB_",
    evidences: [
      { type: "image", url: "/assets/orla_lancamento_video.png", caption: "Lançamento oficial do Programa Orla do Sol (Facebook, mar/2021)" },
      { type: "image", url: "/assets/orla_render_3d_projeto.png", caption: "Identidade visual criada + renders 3D da avenida (ciclovia e orla)" },
      { type: "image", url: "/assets/orla_rota_aerea_mapa.png", caption: "Mapeamento aéreo do traçado da Avenida Orla do Sol" },
      { type: "image", url: "/assets/orla_apresentacao_sp_secretario.png", caption: "Apresentação em São Paulo ao Secretário Estadual de Turismo (jul/2021)" }
    ] as Evidence[]
  },
  {
    id: 2,
    tag: "Impacto Global",
    icon: Globe,
    title: "COP28 Dubai — EDS",
    subtitle: "Comunicação de Impacto: Da Amazônia ao Palco Global da ONU",
    year: "2023",
    location: "Dubai, Emirados Árabes",
    desafios: [
      "Desalinhamento Criativo e Retrabalho: Agências parceiras não dominavam a complexidade e sensibilidade do tema indígena, gerando propostas inadequadas e retrabalho constante para o time da ONG.",
      "Tradução de Projetos Complexos sob Pressão: Como convidada especial da COP28 pelo próprio presidente da conferência (Sultão Al Jaber), a EDS precisava converter programas assistenciais de saúde em produtos de comunicação claros e atraentes em tempo recorde.",
      "Tangibilização do Impacto Climático: Como provar em números, para líderes mundiais do clima e grandes investidores na COP28, que a saúde indígena é diretamente responsável pela preservação ambiental?"
    ],
    solucoes: [
      "Guia de Governança Indígena: Criei um manual focado em povos isolados que padronizou nomenclaturas e estabeleceu diretrizes éticas rigorosas para imagens e hierarquia de órgãos competentes.",
      "Arsenal Transmídia & Pitch de Guerrilha: Empacotei a ONG em Cardápios de Investimento e Catálogos premium. Na COP28, armei a equipe com iPads contendo vídeos cinematográficos e dossiês compartilháveis via QR Code.",
      "O Carbono como Moeda de Valor: Utilizamos o coeficiente de retenção de carbono das terras demarcadas como 'moeda'. A narrativa provou que o indígena saudável configura a maior barreira de preservação da Amazônia."
    ],
    impactos: [
      "Governança Ética e Conformidade: O alinhamento reduziu o retrabalho das agências parceiras a zero. A pertinência do Guia de Comunicação foi tão alta que ele passou a integrar o Manual de Conduta oficial dos médicos voluntários da ONG.",
      "Reconhecimento Histórico: A apresentação transmídia institucional pavimentou a recepção da ONG pelo presidente da COP28 e coroou o prêmio de Inovação Tecnológica (Centro Cirúrgico Móvel).",
      "Captação Global (+15%): A narrativa do carbono e o Cardápio de Investimentos aumentaram em 15% a base de doadores internacionais e garantiram parcerias gigantescas com indústrias farmacêuticas para as próximas expedições."
    ],
    results: ["Primeira ONG (COP28)", "+15% Doações Internacionais", "Reconhecimento FUNAI & OMS", "4 Logotipos + Guia de Governança"],
    color: "#C9A84C",
    image: "/assets/eds_cop28_header.jpg",
    evidences: [
      { type: "video", url: "https://www.youtube.com/watch?v=34d7U08nFec", caption: "Vídeo de Abertura da COP28 (Direção Geral)" },
      { type: "video", url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ", caption: "Mini Clipe: Saúde Indígena na Amazônia" },
      { type: "image", url: "/assets/eds_cop28_header.jpg", caption: "EDS convidada especial da COP28 pelo Presidente Designado Sultão Al Jaber" },
      { type: "image", url: "/assets/cop28_folha_sp_sultao.png", caption: "Repercussão na Folha de S.Paulo: recepção da EDS pelo Sultão/Presidente da COP" },
      { type: "image", url: "/assets/cop28_funai_joenia_wapichana.png", caption: "Encontro institucional com Joenia Wapichana, Presidenta da FUNAI" },
      { type: "image", url: "/assets/cop28_oms_maria_neira.png", caption: "Encontro com María Neira, Diretora de Saúde Pública da OMS (PHE)" },
      { type: "image", url: "https://eds.org.br/wp-content/uploads/2023/11/programa-eds-card-01.webp", caption: "Produto 01: Centro Cirúrgico Móvel (Tecnologia Social)" }
    ] as Evidence[]
  },
  {
    id: 3,
    tag: "Governança & Rebranding",
    icon: TrendingUp,
    title: "Finamac Global",
    subtitle: "A Revolução \"Ice Tech\", Governança de Comunicação e Máquina de Vendas",
    year: "2025/2026",
    location: "Brasil",
    desafios: [
      "Silos Internos: Engenharia, Marketing e Comercial não falavam a mesma língua, faltando processos e alinhamento de comunicação.",
      "Comunicação Visual Defasada: Equipamentos de altíssima tecnologia e design arrojado não tinham a identidade premium que mereciam.",
      "Desafio Multirrefeito Global: A empresa precisava se comunicar com seus 3 maiores públicos globais (América Latina, EUA e Ásia) sem poluir as redes com posts trilíngues extensos e sem a complexidade logística de gerenciar múltiplos perfis regionais.",
      "Conteúdo Estagnado: A marca sobrevivia de 'requentar' vídeos antigos, com qualidade baixa e ritmo ultrapassado.",
      "Fosso de Leads: O time comercial estava afogado em uma base antiga, sem campanhas ativas para alimentar as vendas."
    ],
    solucoes: [
      "Governança de Comunicação: Estruturei fluxos ágeis entre Engenharia, Marketing e Comercial. Implementei rituais de aprovação e uma arquitetura editorial robusta para unificar a voz da empresa.",
      "Conceito Ice Tech: Criei do zero uma identidade unindo a pureza do gelo à performance tecnológica. Inspirados na estética 'Tesla', transformamos as máquinas em objetos de desejo.",
      "Planejamento de Tropicalização de Conteúdo: Unimos as frentes comerciais para obter dados de pesquisa e produzir conteúdo regionalizado robusto — não apenas traduzindo cópias, mas adaptando cultura, regionalismo e sazonalidade.",
      "Choque Audiovisual: Lançamos o TikTok com receitas virais e criamos o quadro 'Pessoas que são Máquinas de Sucesso' no YouTube, transmitindo também workshops ao vivo.",
      "Máquina de Aquisição: Como resultado da nova base de conteúdo e processos, estruturei campanhas de tráfego (Meta/Google Ads) integradas ao HubSpot para atrair leads."
    ],
    impactos: [
      "Fim dos Silos e Governança: A nova comunicação integrou Engenharia, Marketing e Vendas, consolidando o verdadeiro 'Dream Team' da empresa.",
      "Valorização Estética: O conceito Ice Tech consolidou as máquinas como itens premium e gerou forte orgulho interno na equipe.",
      "Conexão Cultural sem Fragmentação: A estratégia de Tropicalização aumentou a relevância e conversão local nos 3 mercados globais mantendo uma operação enxuta e unificada nas redes.",
      "Boom de Engajamento: A esteira de vídeos gerou +19% de audiência e +27% de engajamento orgânico nas redes.",
      "Geração de Leads (+31%): Apoiada por todo esse ecossistema, a aquisição de tráfego pago saltou em +31% de novos leads qualificados e impulsionou as vendas."
    ],
    results: ["Governança Implementada", "Conceito Ice Tech", "Estética Tesla", "Tropicalização Global", "+31% Novos Leads", "HubSpot & Ads"],
    color: "#FF6B35",
    image: "/assets/finamac_header.jpg",
    evidences: [
      {
        type: "before_after",
        before: "/assets/finamac_rebranding/curso_gelato_antes.png",
        after: "/assets/finamac_rebranding/curso_gelato_depois.png",
        caption: "Rebranding: Identidade Visual dos Cursos de Gelato"
      },
      {
        type: "before_after",
        before: "/assets/finamac_rebranding/feed_antes.png",
        after: "/assets/finamac_rebranding/feed_depois.png",
        caption: "Rebranding: Padronização e Estética do Feed"
      },
      {
        type: "before_after",
        before: "/assets/finamac_rebranding/curso_acai_antes.png",
        after: "/assets/finamac_rebranding/curso_acai_depois.png",
        caption: "Rebranding: Artes para Divulgação de Cursos (Açaí)"
      },
      {
        type: "before_after",
        before: "/assets/finamac_rebranding/carrossel_eng1.png",
        after: "/assets/finamac_rebranding/carrossel_pt1.png",
        caption: "Tropicalização: EUA (Slide 1) x BR (Capa Adaptada)"
      },
      {
        type: "before_after",
        before: "/assets/finamac_rebranding/carrossel_eng2.png",
        after: "/assets/finamac_rebranding/carrossel_pt2.png",
        caption: "Tropicalização: EUA (Slide 2) x BR (Dados Regionais)"
      },
      {
        type: "before_after",
        before: "/assets/finamac_rebranding/carrossel_eng3.png",
        after: "/assets/finamac_rebranding/carrossel_pt3.png",
        caption: "Tropicalização: EUA (Slide 3) x BR (Fechamento)"
      },
      { 
        type: "image", 
        url: "/assets/finamac_header.jpg", 
        caption: "Lançamento 2026: Equipamento Flash (Sorvete Americano)" 
      }
    ] as Evidence[]
  },
  {
    id: 4,
    tag: "Entretenimento & Real-Time",
    icon: Sparkles,
    title: "Huluween — Disney+",
    subtitle: "Conceito Criativo, Ativação com 13 Influenciadores no Baile da Sephora e Takeover em Tempo Real",
    year: "2026",
    location: "São Paulo, Brasil",
    desafios: [
      "Posicionamento de Catálogo no Brasil: O Huluween é a programação temática de Halloween do Hulu que, no Brasil, entra dentro do catálogo do Disney+ — reunindo filmes, séries e episódios especiais de terror, suspense, comédia sombria e opções para toda a família. O desafio era gerar impacto cultural imediato e fixar essa identidade no público brasileiro.",
      "Destaque para o Carro-Chefe: Transformar American Horror Story no grande protagonista visual e narrativo da ativação durante um dos eventos mais disputados do calendário de Halloween, o Baile da Sephora.",
      "Orquestração ao Vivo de 13 Influenciadores: Coordenar simultaneamente conceito criativo, produção, agência e 13 talentos de alto alcance sob a pressão de um evento ao vivo, sem perder consistência estética nem timing editorial.",
      "Takeover em Tempo Real nas Redes Oficiais: Preparar e executar a tomada das redes oficiais do Hulu (@hulubrasil) em tempo real para converter o buzz presencial do baile em explosão imediata de audiência e engajamento digital."
    ],
    solucoes: [
      "Desenvolvimento de Conceito & Direção Narrativa: Estruturei o conceito da ação conectando a estética icônica de American Horror Story ao posicionamento 'O Disney+ tem terror', integrando ambientação, figurinos e pontos de branding (como o pin oficial Disney+).",
      "Preparação para Takeover Real-Time: Desenhei o fluxo editorial e operacional para o takeover das redes oficiais do Hulu em tempo real, garantindo cadência de publicações, unidade visual no feed e resposta rápida ao ritmo do evento.",
      "Interface Direta com Agência e Influenciadores ao Vivo: Conduzi o contato e o alinhamento em tempo real entre agência, equipe de produção e os 13 influenciadores convidados durante todo o Baile da Sephora, assegurando entregas sincronizadas e máxima força de repercussão."
    ],
    impactos: [
      "Explosão Imediata de Seguidores (~10 mil no mesmo dia): A combinação entre presença de alto impacto no Baile da Sephora e o takeover ao vivo trouxe cerca de 10 mil novos seguidores para a página oficial já no dia da ação.",
      "Crescimento Sustentado (~80 mil novos seguidores na semana): A reverberação orgânica dos 13 influenciadores e do acervo publicado no feed ampliou a base em aproximadamente 80 mil seguidores ao longo da semana.",
      "+400% de Engajamento na Página: O volume de interações, compartilhamentos e menções saltou 400%, consolidando o Huluween no Disney+ como um dos grandes destaques digitais da temporada de Halloween."
    ],
    results: [
      "+400% Engajamento",
      "~10 mil Seguidores no Dia",
      "~80 mil Seguidores na Semana",
      "13 Influenciadores • Baile da Sephora",
      "Takeover Real-Time @hulubrasil",
      "American Horror Story"
    ],
    color: "#00D4FF",
    image: "/assets/huluween/huluween_header.jpg",
    evidences: [
      {
        type: "image",
        tier: "hero",
        badge: "Foto Principal • Elenco Completo",
        label: "Huluween no Baile da Sephora — 13 Influenciadores",
        sublabel: "Ativação oficial Disney+ / Hulu com conceito inspirado em American Horror Story",
        url: "/assets/huluween/geral_todos.jpg",
        caption: "Foto Principal — Elenco completo com os 13 influenciadores no Baile da Sephora (Huluween • Disney+)"
      },
      {
        type: "image",
        tier: "takeover",
        badge: "Take Over • Tempo Real",
        label: "Take Over Oficial — @hulubrasil",
        sublabel: "Tomada sincronizada do feed oficial durante o Baile da Sephora com cobertura em tempo real junto à agência e influenciadores: ~10 mil novos seguidores no mesmo dia, ~80 mil na semana e +400% de engajamento.",
        url: "/assets/huluween/take_over_paginaoficial.jpg",
        fallbackUrl: "/assets/ESCOLHIDAS/take_over_paginaoficial.heic",
        caption: "Take Over da página oficial @hulubrasil em tempo real"
      },
      {
        type: "image",
        tier: "individual",
        badge: "Influencer",
        label: "Di Ferrero",
        sublabel: "Baile da Sephora • Huluween",
        url: "/assets/huluween/di_ferrero.jpg",
        caption: "Di Ferrero — Ativação Huluween Disney+ no Baile da Sephora"
      },
      {
        type: "image",
        tier: "individual",
        badge: "Influencer",
        label: "Isabeli Fontana",
        sublabel: "Baile da Sephora • Huluween",
        url: "/assets/huluween/isabeli_fontana.jpg",
        caption: "Isabeli Fontana — Ativação Huluween Disney+ no Baile da Sephora"
      },
      {
        type: "image",
        tier: "individual",
        badge: "Influencer",
        label: "Beta Boechat",
        sublabel: "Baile da Sephora • Huluween",
        url: "/assets/huluween/beta_boechat.jpg",
        caption: "Beta Boechat — Ativação Huluween Disney+ no Baile da Sephora"
      },
      {
        type: "image",
        tier: "individual",
        badge: "Influencer",
        label: "Gabb",
        sublabel: "Baile da Sephora • Huluween",
        url: "/assets/huluween/gabb.jpg",
        caption: "Gabb — Ativação Huluween Disney+ no Baile da Sephora"
      },
      {
        type: "image",
        tier: "individual",
        badge: "Influencer",
        label: "Heyoon Jeong",
        sublabel: "Baile da Sephora • Huluween",
        url: "/assets/huluween/heyoon_jeong.jpg",
        caption: "Heyoon Jeong — Ativação Huluween Disney+ no Baile da Sephora"
      },
      {
        type: "image",
        tier: "individual",
        badge: "Influencer",
        label: "Júnior Caldeirão",
        sublabel: "Baile da Sephora • Huluween",
        url: "/assets/huluween/caldeirao.jpg",
        caption: "Júnior Caldeirão — Ativação Huluween Disney+ no Baile da Sephora"
      },
      {
        type: "image",
        tier: "individual",
        badge: "Influencer",
        label: "Rafael Santos",
        sublabel: "Baile da Sephora • Huluween",
        url: "/assets/huluween/rafael_santos_2867.jpg",
        caption: "Rafael Santos — Ativação Huluween Disney+ no Baile da Sephora"
      },
      {
        type: "image",
        tier: "individual",
        badge: "Influencer",
        label: "Fernanda Esteves",
        sublabel: "Baile da Sephora • Huluween",
        url: "/assets/huluween/fernanda_esteves_3001.jpg",
        caption: "Fernanda Esteves — Ativação Huluween Disney+ no Baile da Sephora"
      },
      {
        type: "image",
        tier: "individual",
        badge: "Produção",
        label: "Pin Oficial Disney+",
        sublabel: "Detalhe de Produção",
        url: "/assets/huluween/detalhe_pin_2878.jpg",
        caption: "Detalhe de Produção — Pin Oficial Disney+"
      }
    ] as Evidence[]
  }
];

function useInView(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);
  return { ref, inView };
}

export default function CasesSection() {
  const { ref, inView } = useInView();
  const [activeCase, setActiveCase] = useState<number | null>(null);
  const caseRefs = useRef<Record<number, HTMLDivElement | null>>({});

  const handleToggleCase = (id: number) => {
    const willExpand = activeCase !== id;
    setActiveCase(willExpand ? id : null);

    if (willExpand) {
      setTimeout(() => {
        const el = caseRefs.current[id];
        if (el) {
          const yOffset = -80; // offset for sticky header/navbar
          const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
          window.scrollTo({ top: y, behavior: "smooth" });
        }
      }, 100);
    }
  };

  return (
    <section id="cases" className="relative py-24 overflow-hidden bg-[#080C14]">
      <div className="absolute inset-0 z-0">
        <img src={CASES_BG} alt="" className="w-full h-full object-cover opacity-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#080C14] via-[#080C14]/90 to-[#080C14]" />
      </div>

      <div className="container relative z-10" ref={ref}>
        <div className={`mb-16 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="flex items-start gap-4 mb-4">
            <span className="section-number" style={{ position: "relative", fontSize: "clamp(4rem,10vw,8rem)" }}>03</span>
            <div>
              <div className="tech-badge mb-2">Portfólio</div>
              <h2 className="font-display font-800 text-[clamp(2rem,5vw,3.5rem)] text-[#F0F4FF] leading-tight">
                Cases de<br />
                <span className="gradient-text-warm">Sucesso</span>
              </h2>
            </div>
          </div>
          <div className="line-accent max-w-xs ml-[calc(clamp(4rem,10vw,8rem)+1rem)]" />
          <p className="text-[#8892A4] mt-4 ml-[calc(clamp(4rem,10vw,8rem)+1rem)] max-w-lg">
            Projetos reais onde aplicamos as metodologias do MASTER PLAN™, ID CONCEPT™ e ABSOLUTE CINEMA™ na prática.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {cases.map((item, i) => (
            <div
              key={item.id}
              ref={(el) => (caseRefs.current[item.id] = el)}
              className={`case-card group cursor-pointer transition-all duration-500 flex flex-col justify-between overflow-hidden ${
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${i * 80}ms` }}
              onClick={() => handleToggleCase(item.id)}
            >
              <div>
                {/* Header Image Container — Larger before click */}
                <div className="relative h-64 sm:h-72 min-h-[260px] sm:min-h-[300px] overflow-hidden border-b border-[rgba(0,212,255,0.08)] bg-[#0F1623]">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F1623] via-[#0F1623]/40 to-transparent" />
                </div>

                <div className="p-6">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-mono-tech text-[0.6rem] uppercase tracking-widest" style={{ color: item.color }}>
                        {item.tag}
                      </span>
                      <div className="font-mono-tech text-[0.65rem] text-[#8892A4]">{item.year}</div>
                    </div>

                    <div className="flex items-center gap-3 mb-4">
                      <div
                        className="w-10 h-10 flex items-center justify-center border transition-colors duration-300"
                        style={{
                          borderColor: `${item.color}30`,
                          backgroundColor: `${item.color}08`,
                        }}
                      >
                        <item.icon size={18} style={{ color: item.color }} />
                      </div>
                      <div>
                        <h3 className="font-display font-800 text-base text-[#F0F4FF] leading-tight group-hover:text-[#00D4FF] transition-colors duration-200">{item.title}</h3>
                      </div>
                    </div>

                    <p className="text-[#8892A4] text-xs mb-3 font-outfit leading-relaxed">{item.subtitle}</p>
                  </div>

                  <div 
                    className="inline-flex items-center gap-1.5 font-mono-tech text-[0.6rem] tracking-widest uppercase mb-4 px-2.5 py-1 bg-[rgba(0,212,255,0.02)] border border-[rgba(0,212,255,0.12)] transition-all duration-300 text-[#00D4FF] group-hover:text-[#FF6B35] group-hover:border-[#FF6B35]/40"
                  >
                    {activeCase === item.id ? (
                      <>
                        <ChevronUp size={12} />
                        <span>[-] Fechar Dossiê</span>
                      </>
                    ) : (
                      <>
                        <ChevronDown size={12} />
                        <span>[+] Clique para Abrir o Case</span>
                      </>
                    )}
                  </div>

                  <div
                    className={`overflow-hidden transition-all duration-500 ease-in-out ${
                      activeCase === item.id ? "max-h-[9000px] opacity-100 pt-4 border-t border-[rgba(0,212,255,0.08)]" : "max-h-0 opacity-0"
                    }`}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="space-y-4 text-xs leading-relaxed text-[#8892A4] font-outfit">
                      <div>
                        <strong className="text-[#00D4FF] block mb-2 font-display tracking-wide uppercase text-[0.7rem]">⚡ DESAFIOS</strong>
                        <ul className="space-y-2">
                          {item.desafios.map((desafio, idx) => (
                            <li key={idx} className="flex gap-2 items-start">
                              <span className="font-mono-tech text-[0.6rem] px-1.5 py-0.5 border rounded flex-shrink-0" style={{ borderColor: `${item.color}40`, color: item.color, backgroundColor: `${item.color}08` }}>
                                {String(idx + 1).padStart(2, "0")}
                              </span>
                              <span className="text-[#8892A4] leading-relaxed">{desafio}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <strong className="text-[#C9A84C] block mb-2 font-display tracking-wide uppercase text-[0.7rem]">🛠️ SOLUÇÃO</strong>
                        <ul className="space-y-2">
                          {item.solucoes.map((solucao, idx) => (
                            <li key={idx} className="flex gap-2 items-start">
                              <span className="font-mono-tech text-[0.6rem] px-1.5 py-0.5 border rounded flex-shrink-0" style={{ borderColor: `${item.color}40`, color: item.color, backgroundColor: `${item.color}08` }}>
                                {String(idx + 1).padStart(2, "0")}
                              </span>
                              <span className="text-[#8892A4] leading-relaxed">{solucao}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <strong className="text-[#FF6B35] block mb-2 font-display tracking-wide uppercase text-[0.7rem]">📈 IMPACTO</strong>
                        <ul className="space-y-2">
                          {item.impactos.map((impacto, idx) => (
                            <li key={idx} className="flex gap-2 items-start">
                              <span className="font-mono-tech text-[0.6rem] px-1.5 py-0.5 border rounded flex-shrink-0" style={{ borderColor: `${item.color}40`, color: item.color, backgroundColor: `${item.color}08` }}>
                                {String(idx + 1).padStart(2, "0")}
                              </span>
                              <span className="text-[#8892A4] leading-relaxed">{impacto}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Drive Link (if any) */}
                    {(item as any).videoDriveLink && (
                      <div className="mt-6 mb-2">
                        <a 
                          href={(item as any).videoDriveLink} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-[rgba(0,212,255,0.05)] border border-[rgba(0,212,255,0.2)] text-[#00D4FF] hover:bg-[rgba(0,212,255,0.1)] transition-colors duration-300 font-mono-tech text-xs tracking-widest uppercase w-full sm:w-auto"
                        >
                          <ExternalLink size={14} />
                          Acessar Vídeo Completo no Drive
                        </a>
                      </div>
                    )}

                    {/* Módulo de Evidências: abas exibidas conforme conteúdo disponível */}
                    {item.evidences && item.evidences.length > 0 && (
                      <EvidenceGallery evidences={item.evidences} color={item.color} />
                    )}

                    {/* Tags Finais */}
                    <div className="flex flex-wrap gap-2 mt-5">
                      {item.results.map((r) => (
                        <span
                          key={r}
                          className="px-2 py-0.5 text-[0.6rem] font-mono-tech tracking-wide"
                          style={{
                            color: item.color,
                            backgroundColor: `${item.color}0D`,
                            border: `1px solid ${item.color}25`,
                          }}
                        >
                          {r}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Card Footer */}
              <div className="p-6 pt-0">
                <div className="flex items-center justify-between pt-3 border-t border-[rgba(0,212,255,0.05)]">
                  <div className="flex items-center gap-2">
                    <Globe size={11} className="text-[#8892A4]" />
                    <span className="font-mono-tech text-[0.65rem] text-[#8892A4]">{item.location}</span>
                  </div>
                  <ExternalLink size={12} className="text-[#8892A4] group-hover:text-[#00D4FF] transition-colors duration-200" />
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <a href="https://wa.me/5511940684068" target="_blank" rel="noopener noreferrer" className="btn-outline inline-flex text-xs">
            Vamos criar juntos o próximo case de sucesso?
          </a>
        </div>
      </div>
    </section>
  );
}