/* ============================================================
   EvidenceGallery — módulo reutilizável de evidências de case
   Suporta: image | video | before_after | press
   Renderiza apenas as abas correspondentes ao conteúdo existente
   em cada case (nem todo case precisa ter todos os tipos).
   ============================================================ */

import { useState, useRef, useCallback } from "react";
import { Image as ImageIcon, PlayCircle, SlidersHorizontal, Newspaper, Eye, X, ExternalLink, ChevronLeft, ChevronRight, Globe } from "lucide-react";

export type ImageEvidence = {
  type: "image";
  url: string;
  fallbackUrl?: string;
  caption: string;
  label?: string;
  sublabel?: string;
  badge?: string;
  tier?: "hero" | "takeover" | "individual";
};
export type VideoEvidence = {
  type: "video";
  url: string; // watch URL (YouTube/Vimeo) ou caminho de arquivo .mp4
  caption: string;
  provider?: "youtube" | "vimeo" | "file";
  thumbnail?: string; // opcional, poster para vídeo em arquivo
};
export type BeforeAfterEvidence = {
  type: "before_after";
  before: string;
  after: string;
  caption: string;
};
export type PressEvidence = {
  type: "press";
  url: string;
  source: string; // ex: "G1", "Folha de S.Paulo"
  headline: string;
  caption?: string;
  date?: string;
};


export type Evidence = ImageEvidence | VideoEvidence | BeforeAfterEvidence | PressEvidence;

const TAB_META: Record<Evidence["type"], { label: string; icon: React.ElementType }> = {
  image: { label: "Materiais Visuais", icon: ImageIcon },
  video: { label: "Vídeos", icon: PlayCircle },
  before_after: { label: "Antes / Depois", icon: SlidersHorizontal },
  press: { label: "Imprensa", icon: Newspaper },
};

// Ordem de exibição das abas quando presentes
const TAB_ORDER: Evidence["type"][] = ["before_after", "image", "video", "press"];

function toEmbedUrl(url: string, provider?: "youtube" | "vimeo" | "file") {
  if (provider === "vimeo") {
    const id = url.match(/vimeo\.com\/(\d+)/)?.[1];
    return id ? `https://player.vimeo.com/video/${id}` : url;
  }
  // default: youtube
  const ytId =
    url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/))([\w-]{11})/)?.[1];
  return ytId ? `https://www.youtube.com/embed/${ytId}` : url;
}

function BeforeAfterSlider({ item, color }: { item: BeforeAfterEvidence; color: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(50); // % da posição do divisor no eixo Y

  const updateFromClientY = useCallback((clientY: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientY - rect.top) / rect.height) * 100;
    setPos(Math.min(100, Math.max(0, pct)));
  }, []);

  const onPointerDown = (e: React.PointerEvent) => {
    (e.target as Element).setPointerCapture(e.pointerId);
    updateFromClientY(e.clientY);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (e.buttons !== 1) return;
    updateFromClientY(e.clientY);
  };

  return (
    <div
      ref={containerRef}
      className="relative h-[70vh] sm:h-[80vh] max-h-[800px] w-full max-w-3xl overflow-hidden select-none cursor-ns-resize border border-[rgba(0,212,255,0.2)] bg-[#0F1623] mx-auto rounded-xl shadow-2xl flex items-center justify-center"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
    >
      {/* Depois (base) */}
      <img src={item.after} alt="Depois" className="absolute inset-0 w-full h-full object-contain bg-[#080C14]" draggable={false} />
      {/* Watermark Depois */}
      <div className="absolute top-4 right-4 pointer-events-none z-10">
        <span className="text-xs sm:text-sm font-mono-tech font-bold text-white/80 bg-black/70 px-3 py-1.5 rounded-md border border-white/20 uppercase tracking-widest backdrop-blur-md shadow-lg">Depois</span>
      </div>

      {/* Antes (recortado pelo clip-path de cima para baixo) */}
      <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 0 ${100 - pos}% 0)` }}>
        <img src={item.before} alt="Antes" className="absolute inset-0 w-full h-full object-contain bg-[#080C14]" draggable={false} />
        {/* Watermark Antes */}
        <div className="absolute top-4 left-4 pointer-events-none z-10">
          <span className="text-xs sm:text-sm font-mono-tech font-bold text-white/80 bg-black/70 px-3 py-1.5 rounded-md border border-white/20 uppercase tracking-widest backdrop-blur-md shadow-lg">Antes</span>
        </div>
      </div>

      {/* Divisor Horizontal */}
      <div className="absolute left-0 right-0 h-[2px] z-20" style={{ top: `${pos}%`, backgroundColor: color }}>
        <div
          className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full flex items-center justify-center border-2 shadow-xl"
          style={{ borderColor: color, backgroundColor: "#0F1623" }}
        >
          <SlidersHorizontal size={16} style={{ color, transform: 'rotate(90deg)' }} />
        </div>
      </div>
    </div>
  );
}

export default function EvidenceGallery({ evidences, color }: { evidences: Evidence[]; color: string }) {
  const availableTypes = TAB_ORDER.filter((t) => evidences.some((e) => e.type === t));
  const [activeTab, setActiveTab] = useState<Evidence["type"] | null>(availableTypes[0] ?? null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const scrollAmount = 340;
    container.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth"
    });
  };

  if (evidences.length === 0 || !activeTab) return null;

  const currentItems = evidences.filter((e) => e.type === activeTab);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : currentItems.length - 1));
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev !== null && prev < currentItems.length - 1 ? prev + 1 : 0));
  };

  const currentLightboxItem = lightboxIndex !== null ? currentItems[lightboxIndex] : null;
  const imageItems = activeTab === "image" ? (currentItems as ImageEvidence[]) : [];
  const hasHierarchy = activeTab === "image" && imageItems.some((item) => Boolean(item.tier));

  const handleImageError = (
    e: React.SyntheticEvent<HTMLImageElement>,
    fallbackUrl?: string
  ) => {
    const img = e.currentTarget;
    if (fallbackUrl && img.dataset.fallbackApplied !== "true") {
      img.dataset.fallbackApplied = "true";
      img.src = fallbackUrl;
    }
  };

  const indexedImages = imageItems.map((item, idx) => ({ item, idx }));
  const heroImages = indexedImages.filter(({ item }) => item.tier === "hero");
  const takeoverImages = indexedImages.filter(({ item }) => item.tier === "takeover");
  const individualImages = indexedImages.filter(
    ({ item }) => item.tier === "individual" || !item.tier
  );

  return (
    <div className="mt-6 pt-4 border-t border-[rgba(0,212,255,0.05)]" onClick={(e) => e.stopPropagation()}>
      {/* Abas — só as que têm conteúdo */}
      {availableTypes.length > 1 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {availableTypes.map((t) => {
            const Meta = TAB_META[t];
            const Icon = Meta.icon;
            const active = activeTab === t;
            return (
              <button
                type="button"
                key={t}
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveTab(t);
                  setLightboxIndex(null);
                }}
                className="inline-flex items-center gap-1.5 font-mono-tech text-[0.6rem] tracking-widest uppercase px-2.5 py-1 border transition-all duration-200 cursor-pointer"
                style={
                  active
                    ? { color, borderColor: `${color}60`, backgroundColor: `${color}0D` }
                    : { color: "#8892A4", borderColor: "rgba(0,212,255,0.1)", backgroundColor: "transparent" }
                }
              >
                <Icon size={12} />
                {Meta.label}
              </button>
            );
          })}
        </div>
      )}

      {availableTypes.length === 1 && (
        <strong className="text-[#F0F4FF] block mb-3 font-display tracking-wide uppercase text-[0.7rem]">
          {TAB_META[activeTab].label}
        </strong>
      )}

      {/* Conteúdo: IMAGE */}
      {activeTab === "image" && !hasHierarchy && (
        <div className="relative group/carousel">
          {/* Scroll Arrows */}
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); scroll("left"); }}
            className="absolute left-1 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-black/80 border border-[rgba(0,212,255,0.15)] flex items-center justify-center text-[#8892A4] hover:text-[#00D4FF] opacity-0 group-hover/carousel:opacity-100 transition-opacity duration-300"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); scroll("right"); }}
            className="absolute right-1 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-black/80 border border-[rgba(0,212,255,0.15)] flex items-center justify-center text-[#8892A4] hover:text-[#00D4FF] opacity-0 group-hover/carousel:opacity-100 transition-opacity duration-300"
          >
            <ChevronRight size={16} />
          </button>

          <div
            ref={scrollContainerRef}
            className="flex gap-3 overflow-x-auto pb-3 scrollbar-thin snap-x overflow-y-hidden scroll-smooth"
          >
            {(currentItems as ImageEvidence[]).map((mat, idx) => (
              <div
                key={idx}
                className="relative flex-none w-[280px] sm:w-[340px] aspect-video bg-[#0F1623] border border-[rgba(0,212,255,0.1)] group/img cursor-zoom-in snap-start overflow-hidden rounded-lg shadow-md"
                onClick={(e) => { e.stopPropagation(); setLightboxIndex(idx); }}
              >
                <img
                  src={mat.url}
                  alt={mat.caption}
                  onError={(e) => handleImageError(e, mat.fallbackUrl)}
                  className="w-full h-full object-cover opacity-85 group-hover/img:opacity-100 group-hover/img:scale-105 transition-all duration-300"
                  crossOrigin="anonymous"
                />
                <div className="absolute inset-0 bg-black/40 opacity-100 group-hover/img:opacity-0 transition-opacity duration-200 flex items-center justify-center">
                  <Eye size={18} className="text-[#00D4FF] opacity-80 group-hover/img:opacity-100" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-black/80 px-2.5 py-1.5 text-[0.6rem] text-[#F0F4FF] font-mono-tech truncate border-t border-[rgba(0,212,255,0.05)]">
                  {mat.caption}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Conteúdo: IMAGE HIERÁRQUICO (Foto Principal → Take Over → Influenciadores Individuais) */}
      {activeTab === "image" && hasHierarchy && (
        <div className="space-y-6">
          {/* Nível 1: Foto Principal */}
          {heroImages.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-2.5">
                <span
                  className="font-mono-tech text-[0.58rem] uppercase tracking-widest px-2 py-0.5 border"
                  style={{ color, borderColor: `${color}45`, backgroundColor: `${color}12` }}
                >
                  01 • Foto Principal
                </span>
                <span className="font-mono-tech text-[0.6rem] uppercase tracking-wider text-[#8892A4]">
                  Visão Geral da Ação
                </span>
              </div>
              <div className="space-y-3">
                {heroImages.map(({ item, idx }) => (
                  <div
                    key={idx}
                    className="relative w-full aspect-[3/2] sm:aspect-[16/10] bg-[#0F1623] border border-[rgba(0,212,255,0.22)] group/img cursor-zoom-in overflow-hidden rounded-lg shadow-lg"
                    onClick={(e) => { e.stopPropagation(); setLightboxIndex(idx); }}
                  >
                    <img
                      src={item.url}
                      alt={item.caption}
                      onError={(e) => handleImageError(e, item.fallbackUrl)}
                      className="w-full h-full object-cover object-center opacity-95 group-hover/img:opacity-100 group-hover/img:scale-[1.03] transition-all duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#080C14]/95 via-[#080C14]/20 to-transparent pointer-events-none" />
                    {item.badge && (
                      <div className="absolute top-3 left-3 z-10 pointer-events-none">
                        <span
                          className="font-mono-tech text-[0.58rem] uppercase tracking-widest px-2.5 py-1 bg-[#080C14]/85 backdrop-blur-sm border"
                          style={{ color, borderColor: `${color}50` }}
                        >
                          {item.badge}
                        </span>
                      </div>
                    )}
                    <div className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-[#080C14]/80 border border-[rgba(0,212,255,0.25)] flex items-center justify-center text-[#00D4FF] opacity-80 group-hover/img:opacity-100 transition-opacity">
                      <Eye size={14} />
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 p-3.5 sm:p-4 z-10">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: color }} />
                        <span className="font-display font-700 text-sm sm:text-base text-[#F0F4FF] tracking-tight">
                          {item.label ?? item.caption}
                        </span>
                      </div>
                      <p className="font-mono-tech text-[0.6rem] sm:text-[0.65rem] text-[#8892A4] leading-snug">
                        {item.sublabel ?? item.caption}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Nível 2: Take Over */}
          {takeoverImages.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-2.5">
                <span
                  className="font-mono-tech text-[0.58rem] uppercase tracking-widest px-2 py-0.5 border"
                  style={{ color: "#C9A84C", borderColor: "rgba(201,168,76,0.45)", backgroundColor: "rgba(201,168,76,0.1)" }}
                >
                  02 • Take Over
                </span>
                <span className="font-mono-tech text-[0.6rem] uppercase tracking-wider text-[#8892A4]">
                  Redes Oficiais em Tempo Real
                </span>
              </div>
              <div className="space-y-3">
                {takeoverImages.map(({ item, idx }) => (
                  <div
                    key={idx}
                    className="grid grid-cols-1 sm:grid-cols-[200px_1fr] bg-[#0B111D] border border-[rgba(0,212,255,0.16)] hover:border-[rgba(0,212,255,0.38)] group/img cursor-zoom-in overflow-hidden rounded-lg shadow-lg transition-colors duration-300"
                    onClick={(e) => { e.stopPropagation(); setLightboxIndex(idx); }}
                  >
                    <div className="relative bg-[#060910] flex items-center justify-center p-2.5 border-b sm:border-b-0 sm:border-r border-[rgba(0,212,255,0.1)]">
                      <div className="relative w-full max-w-[190px] aspect-[9/16] overflow-hidden rounded border border-[rgba(0,212,255,0.18)] bg-[#080C14]">
                        <img
                          src={item.url}
                          alt={item.caption}
                          onError={(e) => handleImageError(e, item.fallbackUrl)}
                          className="w-full h-full object-cover object-top opacity-95 group-hover/img:opacity-100 group-hover/img:scale-[1.03] transition-all duration-500"
                        />
                        <div className="absolute inset-0 bg-black/25 opacity-0 group-hover/img:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                          <Eye size={20} className="text-[#00D4FF]" />
                        </div>
                      </div>
                    </div>
                    <div className="p-4 flex flex-col justify-between gap-3">
                      <div>
                        <span
                          className="inline-block font-mono-tech text-[0.58rem] uppercase tracking-widest px-2 py-0.5 mb-2.5 border"
                          style={{ color, borderColor: `${color}40`, backgroundColor: `${color}10` }}
                        >
                          {item.badge ?? "Take Over • Tempo Real"}
                        </span>
                        <h4 className="font-display font-700 text-sm sm:text-base text-[#F0F4FF] mb-1.5 leading-snug">
                          {item.label ?? "Take Over Oficial"}
                        </h4>
                        <p className="text-xs text-[#8892A4] font-outfit leading-relaxed">
                          {item.sublabel ?? item.caption}
                        </p>
                      </div>
                      <div className="flex items-center justify-between pt-2.5 border-t border-[rgba(0,212,255,0.08)]">
                        <span className="font-mono-tech text-[0.6rem] uppercase tracking-wider text-[#00D4FF]">
                          {item.caption}
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono-tech text-[0.58rem] uppercase tracking-wider text-[#8892A4] group-hover/img:text-[#00D4FF] transition-colors flex-shrink-0 ml-2">
                          <Eye size={12} /> Ampliar
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Nível 3: Influenciadores Individuais */}
          {individualImages.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-2.5">
                <span
                  className="font-mono-tech text-[0.58rem] uppercase tracking-widest px-2 py-0.5 border"
                  style={{ color: "#FF6B35", borderColor: "rgba(255,107,53,0.45)", backgroundColor: "rgba(255,107,53,0.1)" }}
                >
                  03 • Influenciadores Individuais
                </span>
                <span className="font-mono-tech text-[0.6rem] uppercase tracking-wider text-[#8892A4]">
                  Elenco &amp; Produção ({individualImages.length} fotos)
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {individualImages.map(({ item, idx }) => (
                  <div
                    key={idx}
                    className="relative aspect-[2/3] bg-[#0F1623] border border-[rgba(0,212,255,0.14)] hover:border-[rgba(0,212,255,0.42)] group/img cursor-zoom-in overflow-hidden rounded-lg shadow-md transition-colors duration-300"
                    onClick={(e) => { e.stopPropagation(); setLightboxIndex(idx); }}
                  >
                    <img
                      src={item.url}
                      alt={item.caption}
                      onError={(e) => handleImageError(e, item.fallbackUrl)}
                      className="w-full h-full object-cover object-top opacity-95 group-hover/img:opacity-100 group-hover/img:scale-105 transition-all duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#080C14]/95 via-[#080C14]/25 to-transparent pointer-events-none" />
                    {item.badge && (
                      <div className="absolute top-2 left-2 z-10 pointer-events-none">
                        <span className="font-mono-tech text-[0.5rem] uppercase tracking-widest px-1.5 py-0.5 bg-[#080C14]/85 backdrop-blur-sm border border-[rgba(0,212,255,0.28)] text-[#00D4FF]">
                          {item.badge}
                        </span>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover/img:opacity-100 transition-opacity duration-200 flex items-center justify-center pointer-events-none">
                      <div className="w-9 h-9 rounded-full bg-[#080C14]/85 border border-[rgba(0,212,255,0.35)] flex items-center justify-center text-[#00D4FF]">
                        <Eye size={16} />
                      </div>
                    </div>
                    {/* Etiqueta visual sobre o card + legenda */}
                    <div className="absolute bottom-0 left-0 right-0 p-2.5 z-10">
                      <div
                        className="border-l-2 pl-2"
                        style={{ borderColor: color }}
                      >
                        <div className="font-display font-700 text-xs sm:text-[0.8rem] text-[#F0F4FF] leading-tight">
                          {item.label ?? item.caption}
                        </div>
                        {item.sublabel && (
                          <div className="font-mono-tech text-[0.52rem] uppercase tracking-wider text-[#8892A4] mt-0.5 truncate">
                            {item.sublabel}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Conteúdo: BEFORE / AFTER — Larger thumbnails before click */}
      {activeTab === "before_after" && (
        <div className="relative group/carousel">
          {/* Scroll Arrows */}
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); scroll("left"); }}
            className="absolute left-1 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-black/80 border border-[rgba(0,212,255,0.15)] flex items-center justify-center text-[#8892A4] hover:text-[#00D4FF] opacity-0 group-hover/carousel:opacity-100 transition-opacity duration-300"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); scroll("right"); }}
            className="absolute right-1 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-black/80 border border-[rgba(0,212,255,0.15)] flex items-center justify-center text-[#8892A4] hover:text-[#00D4FF] opacity-0 group-hover/carousel:opacity-100 transition-opacity duration-300"
          >
            <ChevronRight size={16} />
          </button>

          <div
            ref={scrollContainerRef}
            className="flex gap-4 overflow-x-auto pb-3 scrollbar-thin snap-x overflow-y-hidden scroll-smooth"
          >
            {(currentItems as BeforeAfterEvidence[]).map((ba, idx) => (
              <div
                key={idx}
                className="relative flex-none w-[260px] sm:w-[320px] aspect-[4/5] sm:aspect-[3/4] bg-[#0F1623] border border-[rgba(0,212,255,0.15)] group/img cursor-pointer snap-start overflow-hidden rounded-xl shadow-lg"
                onClick={(e) => { e.stopPropagation(); setLightboxIndex(idx); }}
              >
                <img
                  src={ba.after}
                  alt={ba.caption}
                  className="absolute inset-0 w-full h-full object-cover opacity-85 group-hover/img:opacity-100 transition-opacity duration-300"
                  crossOrigin="anonymous"
                />
                <div className="absolute inset-0 overflow-hidden" style={{ clipPath: 'polygon(0 0, 100% 0, 0 100%)' }}>
                  <img
                    src={ba.before}
                    alt={ba.caption}
                    className="absolute inset-0 w-full h-full object-cover opacity-85 group-hover/img:opacity-100 transition-opacity duration-300"
                    crossOrigin="anonymous"
                  />
                </div>
                {/* Badges Antes / Depois on thumbnail */}
                <div className="absolute top-2 left-2 pointer-events-none z-10">
                  <span className="text-[9px] font-mono-tech font-bold text-white/90 bg-black/75 px-2 py-0.5 rounded border border-white/20 uppercase tracking-wider backdrop-blur-sm">Antes</span>
                </div>
                <div className="absolute bottom-8 right-2 pointer-events-none z-10">
                  <span className="text-[9px] font-mono-tech font-bold text-white/90 bg-black/75 px-2 py-0.5 rounded border border-white/20 uppercase tracking-wider backdrop-blur-sm">Depois</span>
                </div>

                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/img:opacity-100 transition-opacity duration-200 flex items-center justify-center z-20">
                  <div className="flex flex-col items-center gap-2">
                    <Eye size={22} className="text-[#00D4FF]" />
                    <span className="font-mono-tech text-[0.65rem] text-[#F0F4FF] tracking-widest bg-black/90 px-3 py-1 rounded-md border border-[rgba(0,212,255,0.3)] shadow-md">Abrir Slider Interativo</span>
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-black/85 px-3 py-2 text-[0.6rem] text-[#F0F4FF] font-mono-tech truncate border-t border-[rgba(0,212,255,0.1)] z-10">
                  {ba.caption}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Conteúdo: VIDEO */}
      {activeTab === "video" && (
        <div className="relative group/carousel">
          {/* Scroll Arrows */}
          <button
            onClick={() => scroll("left")}
            className="absolute left-1 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-black/80 border border-[rgba(0,212,255,0.15)] flex items-center justify-center text-[#8892A4] hover:text-[#00D4FF] opacity-0 group-hover/carousel:opacity-100 transition-opacity duration-300"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            onClick={() => scroll("right")}
            className="absolute right-1 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-black/80 border border-[rgba(0,212,255,0.15)] flex items-center justify-center text-[#8892A4] hover:text-[#00D4FF] opacity-0 group-hover/carousel:opacity-100 transition-opacity duration-300"
          >
            <ChevronRight size={16} />
          </button>

          <div
            ref={scrollContainerRef}
            className="flex gap-3 overflow-x-auto pb-3 scrollbar-thin snap-x overflow-y-hidden scroll-smooth"
          >
            {(currentItems as VideoEvidence[]).map((vid, idx) => (
              <div
                key={idx}
                className="relative flex-none w-[280px] aspect-video bg-[#0F1623] border border-[rgba(0,212,255,0.1)] group/vid cursor-pointer snap-start overflow-hidden flex items-center justify-center rounded"
                onClick={() => setLightboxIndex(idx)}
              >
                {vid.thumbnail ? (
                  <img
                    src={vid.thumbnail}
                    alt={vid.caption}
                    className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover/vid:opacity-90 transition-opacity"
                  />
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-br from-[#0F1623] to-[#080C14]" />
                )}
                <PlayCircle
                  size={36}
                  className="relative z-10 text-[#00D4FF] opacity-90 group-hover/vid:scale-110 transition-transform"
                />
                <span className="absolute bottom-0 left-0 right-0 text-[0.55rem] text-[#F0F4FF] font-mono-tech truncate bg-black/75 px-2 py-1 border-t border-[rgba(0,212,255,0.05)]">
                  {vid.caption}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Conteúdo: PRESS */}
      {activeTab === "press" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {(currentItems as PressEvidence[]).map((p, idx) => (
            <a
              key={idx}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block p-3 border border-[rgba(0,212,255,0.1)] bg-[#0F1623] hover:border-[rgba(0,212,255,0.3)] transition-colors group/press rounded"
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="font-mono-tech text-[0.6rem] uppercase tracking-widest text-[#00D4FF]">
                  {p.source}
                </span>
                <ExternalLink size={11} className="text-[#8892A4] group-hover/press:text-[#00D4FF]" />
              </div>
              <p className="text-[0.72rem] text-[#F0F4FF] font-outfit leading-snug">{p.headline}</p>
              {p.date && <span className="text-[0.6rem] text-[#8892A4] font-mono-tech">{p.date}</span>}
            </a>
          ))}
        </div>
      )}

      {/* Lightbox Gigante e Unificado (Imagens e Vídeos) */}
      {lightboxIndex !== null && currentLightboxItem && (
        <div
          className="fixed inset-0 bg-black/95 backdrop-blur-md z-[999] flex flex-col items-center justify-center p-4 animate-fade-in"
          onClick={(e) => { e.stopPropagation(); setLightboxIndex(null); }}
        >
          {/* Close Button */}
          <button
            type="button"
            className="absolute top-6 right-6 text-[#8892A4] hover:text-[#00D4FF] bg-[#0F1623]/80 p-2 rounded-full border border-[rgba(0,212,255,0.1)] transition-colors z-50 cursor-pointer"
            onClick={(e) => { e.stopPropagation(); setLightboxIndex(null); }}
          >
            <X size={24} />
          </button>

          {/* Media Container */}
          <div
            className={`relative w-full max-w-5xl flex items-center justify-center rounded overflow-hidden shadow-2xl ${
              currentLightboxItem.type === "before_after"
                ? ""
                : currentLightboxItem.type === "image"
                  ? "h-[74vh] max-h-[820px] border border-[rgba(0,212,255,0.2)] bg-[#080C14]/95"
                  : "aspect-video border border-[rgba(0,212,255,0.2)] bg-black"
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Direct Side Navigation for Desktop */}
            <button
              onClick={handlePrev}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-50 w-12 h-12 rounded-full bg-black/60 border border-[rgba(0,212,255,0.1)] hidden md:flex items-center justify-center text-[#8892A4] hover:text-[#00D4FF] hover:bg-[#0F1623] transition-all"
            >
              <ChevronLeft size={24} />
            </button>

            {currentLightboxItem.type === "image" ? (
              <img
                key={currentLightboxItem.url}
                src={currentLightboxItem.url}
                alt={currentLightboxItem.caption}
                onError={(e) => handleImageError(e, currentLightboxItem.fallbackUrl)}
                className="max-w-full max-h-full object-contain w-auto h-auto"
              />
            ) : currentLightboxItem.type === "video" ? (
              <div className="w-full h-full aspect-video bg-black flex items-center justify-center">
                {currentLightboxItem.provider === "file" ? (
                  <video src={currentLightboxItem.url} controls autoPlay className="w-full h-full object-contain" />
                ) : (
                  <iframe
                    src={toEmbedUrl(currentLightboxItem.url, currentLightboxItem.provider)}
                    className="w-full h-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                )}
              </div>
            ) : currentLightboxItem.type === "before_after" ? (
              <div className="w-full h-full flex items-center justify-center p-4">
                <BeforeAfterSlider item={currentLightboxItem} color={color} />
              </div>
            ) : null}

            <button
              onClick={handleNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-50 w-12 h-12 rounded-full bg-black/60 border border-[rgba(0,212,255,0.1)] hidden md:flex items-center justify-center text-[#8892A4] hover:text-[#00D4FF] hover:bg-[#0F1623] transition-all"
            >
              <ChevronRight size={24} />
            </button>
          </div>

          {/* Bottom Bar: Seta Mobile + Caption */}
          <div
            className="flex items-center justify-between gap-4 mt-4 w-full max-w-5xl bg-[#0F1623] border border-[rgba(0,212,255,0.1)] px-4 py-2 text-xs rounded"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={handlePrev}
              className="px-3 py-1.5 border border-[rgba(0,212,255,0.15)] text-[#8892A4] hover:text-[#00D4FF] hover:border-[#00D4FF]/30 transition-all font-mono-tech uppercase text-[0.65rem] tracking-wider"
            >
              &lt; Anterior
            </button>
            <p className="text-[#F0F4FF] font-mono-tech tracking-wider uppercase truncate text-center flex-1 mx-2 text-[0.7rem]">
              📂 {currentLightboxItem.caption} ({lightboxIndex + 1}/{currentItems.length})
            </p>
            <button
              onClick={handleNext}
              className="px-3 py-1.5 border border-[rgba(0,212,255,0.15)] text-[#8892A4] hover:text-[#00D4FF] hover:border-[#00D4FF]/30 transition-all font-mono-tech uppercase text-[0.65rem] tracking-wider"
            >
              Próximo &gt;
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
