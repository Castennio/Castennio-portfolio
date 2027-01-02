'use client';

import { useState, useCallback, useMemo, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { PreviewConfig, IndustryId, StyleId, ColorPalette } from '@/types/preview';
import { generatePalette } from '@/lib/colors';
import { INDUSTRIES, STYLES } from '@/config/preview';
import { STAGE_META } from '@/config/builder';
import { buildStages } from '@/lib/content/landing';
import IndustrySelector from './IndustrySelector';
import StyleSelector from './StyleSelector';
import CompanyInput from './CompanyInput';
import ColorPicker from './ColorPicker';
import { ThemeToggle } from '@/components/landing/theme-toggle';
import {
  NavbarSection, HeroSection, ServicesSection, StatsSection, IndustrySection, TestimonialSection, FooterSection,
  Stage2Content, Stage3Content, Stage4Content, Stage5Content,
  StageBlock, ChatBubble,
} from './sections';
import type { SectionProps } from './sections';

const DEFAULT_COLOR = '#3B82F6';

const slideIn = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -30 },
  transition: { duration: 0.35, ease: 'easeOut' as const },
};

const STAGE_CONTENT: Record<number, React.ComponentType<SectionProps>> = {
  2: Stage2Content,
  3: Stage3Content,
  4: Stage4Content,
  5: Stage5Content,
};

function PreviewCursor({ containerRef }: { containerRef: React.RefObject<HTMLDivElement | null> }) {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [isPointer, setIsPointer] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const clickable = 'a, button, [role="button"], input, select, textarea, [onclick], .cursor-pointer';

    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      const target = e.target as HTMLElement;
      setIsPointer(!!target.closest(clickable));
    };
    const onEnter = () => setVisible(true);
    const onLeave = () => setVisible(false);

    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseenter', onEnter);
    el.addEventListener('mouseleave', onLeave);
    return () => {
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseenter', onEnter);
      el.removeEventListener('mouseleave', onLeave);
    };
  }, [containerRef]);

  if (!visible) return null;

  return (
    <div
      className="fixed z-[9999] pointer-events-none"
      style={{ left: pos.x, top: pos.y, transform: 'translate(-4px, -2px)' }}
    >
      {isPointer ? (
        <svg width="32" height="36" viewBox="0 0 24 28" className="animate-[cursor-pulse_1.2s_ease-in-out_infinite] drop-shadow-lg">
          <path
            d="M8 1.5c-.8 0-1.5.7-1.5 1.5v11.5l-1.2-.8c-.9-.6-2.1-.3-2.6.6-.5.9-.2 2 .6 2.6l4.5 3.2c.7.5 1.5.8 2.4.8h4.3c2.2 0 4-1.8 4-4v-5c0-.8-.7-1.5-1.5-1.5s-1.5.7-1.5 1.5v.5c0-.8-.7-1.5-1.5-1.5s-1.5.7-1.5 1.5c0-.8-.7-1.5-1.5-1.5s-1.5.7-1.5 1.5V3c0-.8-.7-1.5-1.5-1.5z"
            fill="#e11d48" stroke="#fff" strokeWidth="1.2"
          />
        </svg>
      ) : (
        <svg width="28" height="34" viewBox="0 0 20 24" className="animate-[cursor-pulse_1.5s_ease-in-out_infinite] drop-shadow-lg">
          <path
            d="M2,1 L2,19 L6.5,14.5 L10.5,22 L13,21 L9,13 L15,13 Z"
            fill="#e11d48" stroke="#fff" strokeWidth="1.3" strokeLinejoin="round"
          />
        </svg>
      )}
    </div>
  );
}

export default function PreviewConfigurator() {
  const [config, setConfig] = useState<PreviewConfig>({
    industry: null,
    style: null,
    companyName: '',
    primaryColor: DEFAULT_COLOR,
    palette: generatePalette(DEFAULT_COLOR),
  });

  const [activeStages, setActiveStages] = useState<Set<number>>(new Set([1]));
  const [configOpen, setConfigOpen] = useState(true);
  const previewRef = useRef<HTMLDivElement>(null);

  const handleIndustrySelect = useCallback((id: IndustryId) => {
    setConfig(prev => ({ ...prev, industry: id }));
  }, []);

  const handleStyleSelect = useCallback((id: StyleId) => {
    setConfig(prev => ({ ...prev, style: id }));
  }, []);

  const handleCompanyNameChange = useCallback((name: string) => {
    setConfig(prev => ({ ...prev, companyName: name }));
  }, []);

  const handleColorChange = useCallback((color: string) => {
    setConfig(prev => ({ ...prev, primaryColor: color }));
  }, []);

  const handlePaletteChange = useCallback((palette: ColorPalette) => {
    setConfig(prev => ({ ...prev, palette }));
  }, []);

  const toggleStage = useCallback((stage: number) => {
    if (stage === 1) return; // stage 1 always on
    setActiveStages(prev => {
      const next = new Set(prev);
      if (next.has(stage)) next.delete(stage);
      else next.add(stage);
      return next;
    });
  }, []);

  const industryConfig = config.industry ? INDUSTRIES[config.industry] : null;
  const styleConfig = config.style ? STYLES[config.style] : null;
  const isReady = Boolean(config.industry && config.style && config.palette && industryConfig && styleConfig);

  const sectionProps: SectionProps | null = useMemo(() => {
    if (!config.palette || !industryConfig || !styleConfig) return null;
    return { palette: config.palette, industry: industryConfig, style: styleConfig, companyName: config.companyName };
  }, [config.palette, config.companyName, industryConfig, styleConfig]);

  const hasSearch = activeStages.has(4);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#111]">
      {/* Header */}
      <header className="bg-[#1A1A1A] sticky top-0 z-30">
        <div className="px-4 sm:px-6 py-3 flex items-center justify-between">
          <a href="/" className="flex items-center gap-1.5 text-white/70 hover:text-white transition-colors">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            <span className="font-medium text-sm">Volver</span>
          </a>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <h1 className="text-sm font-semibold text-white">Arma tu sitio</h1>
            <img src="/images/logo-castennio-fondo-transparente-icono-negro.png" alt="Castennio" className="w-7 h-6 invert brightness-200" />
          </div>
        </div>
      </header>

      {/* Collapsible Config — always dark so it reads as a control bar */}
      <div className="bg-[#1A1A1A] border-b border-white/10 shadow-lg">
        <div className="mx-auto px-4 sm:px-8 lg:px-12">
          <button
            onClick={() => setConfigOpen(!configOpen)}
            className="w-full py-3.5 flex items-center justify-between text-left"
          >
            <div className="flex items-center gap-2.5">
              <svg className="w-5 h-5 text-brand" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.325.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003.827c-.293.241-.438.613-.431.992a6.759 6.759 0 010 .255c-.007.378.138.75.43.991l1.004.827c.424.35.534.955.26 1.43l-1.298 2.247a1.125 1.125 0 01-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.941-1.11.941h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.369-.49l-1.297-2.247a1.125 1.125 0 01.26-1.431l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 010-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 01-.26-1.43l1.297-2.247a1.125 1.125 0 011.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.087.22-.128.332-.183.582-.495.644-.869l.214-1.28z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span className="text-sm font-semibold text-white">Configuración</span>
              {!configOpen && isReady && (
                <span className="text-xs text-white/50 ml-1">
                  {industryConfig?.name} · {styleConfig?.name} · {config.companyName || 'Sin nombre'}
                </span>
              )}
            </div>
            <svg className={`w-5 h-5 text-white/40 transition-transform ${configOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          {configOpen && (
            <div className="pb-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-6 border-t border-white/10 pt-5">
              <IndustrySelector selected={config.industry} onSelect={handleIndustrySelect} />
              <StyleSelector selected={config.style} onSelect={handleStyleSelect} />
              <CompanyInput value={config.companyName} onChange={handleCompanyNameChange} />
              <ColorPicker
                value={config.primaryColor}
                onChange={handleColorChange}
                palette={config.palette}
                onPaletteChange={handlePaletteChange}
              />
            </div>
          )}
        </div>
      </div>

      {/* Sticky Stage Bar */}
      <div className="bg-white/90 dark:bg-[#1A1A1A]/90 backdrop-blur-sm border-b border-gray-100 dark:border-white/10 sticky top-[53px] z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center gap-2 overflow-x-auto">
          <span className="text-xs text-gray-400 dark:text-white/40 flex-shrink-0 mr-1">Etapas:</span>
          {STAGE_META.map((m) => {
            const on = activeStages.has(m.stage);
            return (
              <button
                key={m.stage}
                onClick={() => toggleStage(m.stage)}
                className={`flex-shrink-0 px-3 py-1.5 text-xs font-medium rounded-lg transition-all whitespace-nowrap ${
                  on ? 'text-white shadow-sm' : 'bg-gray-100 dark:bg-white/10 text-gray-500 dark:text-white/50 hover:bg-gray-200 dark:hover:bg-white/15'
                } ${m.stage === 1 ? 'cursor-default' : ''}`}
                style={on ? { backgroundColor: m.color } : undefined}
                title={m.title}
              >
                {m.badge.replace('ETAPA ', '')} · {m.title}
              </button>
            );
          })}
        </div>
      </div>

      {/* Showcase */}
      {!isReady || !sectionProps ? (
        <div className="flex items-center justify-center py-40">
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gray-200 dark:bg-white/10 flex items-center justify-center">
              <svg className="w-8 h-8 text-gray-400 dark:text-white/30" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <p className="text-gray-500 dark:text-white/60 font-medium">Vista previa</p>
            <p className="text-gray-400 dark:text-white/40 text-sm mt-1">Elige industria y estilo para ver tu sitio</p>
          </div>
        </div>
      ) : (
        <div ref={previewRef} className={`min-h-screen ${sectionProps.style.id === 'minimalista' ? 'bg-white dark:bg-[#141414]' : 'bg-gray-50 dark:bg-[#111]'} text-gray-900 dark:text-white relative preview-cursor`}>
          <PreviewCursor containerRef={previewRef} />
          {/* Stage 1 — always visible */}
          <NavbarSection {...sectionProps} hasSearch={hasSearch} />
          <HeroSection {...sectionProps} />
          <ServicesSection {...sectionProps} />
          <StatsSection {...sectionProps} />
          <IndustrySection {...sectionProps} />

          {/* Stages 2-5 — animate in/out between industry and footer */}
          <AnimatePresence mode="sync">
            {([2, 3, 4, 5] as const).map((stageNum) => {
              if (!activeStages.has(stageNum)) return null;
              const meta = STAGE_META[stageNum - 1];
              const stageData = buildStages[stageNum - 1];
              const Content = STAGE_CONTENT[stageNum];
              if (!Content || !stageData) return null;
              return (
                <motion.div key={stageNum} {...slideIn} layout>
                  <StageBlock stage={stageData} color={meta.color}>
                    <Content {...sectionProps} />
                  </StageBlock>
                </motion.div>
              );
            })}
          </AnimatePresence>

          <TestimonialSection {...sectionProps} />
          <FooterSection {...sectionProps} />

          {/* Floating chat bubble (stage 4) */}
          <AnimatePresence>
            {activeStages.has(4) && (
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              >
                <ChatBubble palette={sectionProps.palette} style={sectionProps.style} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* Sticky CTA */}
      {isReady && (
        <div className="sticky bottom-0 z-20 bg-gray-950 py-3 px-4">
          <div className="flex items-center justify-between">
            <p className="text-sm text-white/70 hidden sm:block">
              {activeStages.size === 1
                ? '1 etapa activada'
                : `${activeStages.size} etapas activadas`}
            </p>
            <a
              href="https://wa.me/51998162677?text=Hola!%20Armé%20mi%20sitio%20en%20el%20builder%20y%20me%20interesa%20una%20propuesta."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-medium bg-green-500 text-white hover:bg-green-600 transition-colors shadow-lg"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Pedir propuesta por WhatsApp
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
