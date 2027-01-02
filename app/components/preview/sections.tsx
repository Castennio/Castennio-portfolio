'use client';

import type { ColorPalette, IndustryConfig, StyleConfig } from '@/types/preview';
import type { BuildStage } from '@/lib/content/landing';
import CreditCard3D from './CreditCard3D';

export interface SectionProps {
  palette: ColorPalette;
  industry: IndustryConfig;
  style: StyleConfig;
  companyName: string;
}

// ---- Style utilities ----

function c(style: StyleConfig) {
  return { none: '', sm: 'rounded-lg', md: 'rounded-xl', lg: 'rounded-2xl', full: 'rounded-3xl' }[style.borderRadius];
}

function btnClass(style: StyleConfig, palette: ColorPalette) {
  const r = { none: '', sm: 'rounded-md', md: 'rounded-lg', lg: 'rounded-xl', full: 'rounded-full' }[style.borderRadius];
  const base = `px-7 py-3.5 text-sm font-semibold ${r}`;
  switch (style.buttonStyle) {
    case 'outline': return { className: `${base} border-2 bg-transparent`, style: { borderColor: palette.primary, color: palette.primaryDark } };
    case 'gradient': return { className: `${base} text-white`, style: { background: `linear-gradient(135deg, ${palette.primary}, ${palette.accent})` } };
    default: return { className: `${base} text-white`, style: { backgroundColor: palette.primary } };
  }
}

function dn(companyName: string) { return companyName || 'Tu Empresa'; }
function sub(text: string, cn: string) { return text.replace(/{companyName}/g, cn || 'Tu Empresa'); }

// ============================================
// STAGE BLOCK WRAPPER
// ============================================

export function StageBlock({ stage, color, children }: {
  stage: BuildStage;
  color: string;
  children: React.ReactNode;
}) {
  return (
    <div className="py-1" style={{ backgroundColor: `${color}18`, borderLeft: `5px solid ${color}` }}>
      <div className="pt-10 pb-6 px-8 lg:px-16" style={{ borderTop: `3px solid ${color}40` }}>
        <div>
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <span className="px-3 py-1.5 text-xs font-bold text-white rounded-lg" style={{ backgroundColor: color }}>
              {stage.badge}
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">{stage.title}</h2>
          </div>
          <p className="text-gray-600 dark:text-gray-300 text-sm max-w-2xl mb-2">{stage.description}</p>
          <p className="text-xs text-gray-400 dark:text-gray-500 mb-2">{stage.includes}</p>
          <div className="flex flex-wrap items-baseline gap-2">
            <p className="text-sm font-semibold" style={{ color }}>{stage.price}</p>
            {stage.priceNote && <p className="text-xs text-gray-400">{stage.priceNote}</p>}
          </div>
        </div>
      </div>
      <div className="px-8 lg:px-16 py-8">
        <div>{children}</div>
      </div>
    </div>
  );
}

// ============================================
// STAGE 1 — CMS Y PLATAFORMA WEB
// ============================================

function SearchBar({ style, palette, dark }: { style: StyleConfig; palette: ColorPalette; dark?: boolean }) {
  const cr = c(style);
  return (
    <div className={`flex items-center gap-2 px-3 py-1.5 ${cr} text-sm w-48 ${dark ? 'bg-white/10 text-white/60' : 'bg-gray-50 text-gray-400'}`}
         style={!dark ? { border: `1px solid ${palette.primary}15` } : undefined}>
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
      Buscar...
    </div>
  );
}

export function NavbarSection({ palette, style, companyName, hasSearch }: SectionProps & { hasSearch?: boolean }) {
  const d = dn(companyName);
  const cr = c(style);

  if (style.navTheme === 'transparent') {
    return (
      <nav className="py-6 px-8 flex items-center justify-between border-b border-gray-100 dark:border-white/10">
        <span className="text-xl font-light tracking-wide">{d}</span>
        <div className="flex items-center gap-8">
          {hasSearch && <SearchBar style={style} palette={palette} />}
          <span className="text-sm text-gray-500 dark:text-white/60">Inicio</span>
          <span className="text-sm text-gray-500 dark:text-white/60">Servicios</span>
          <span className="text-sm text-gray-500 dark:text-white/60">Contacto</span>
        </div>
      </nav>
    );
  }

  if (style.navTheme === 'dark') {
    return (
      <nav className="px-8 lg:px-16 py-0" style={{ backgroundColor: palette.primaryDark }}>
        <div className="flex items-center justify-between py-4">
          <div className="flex items-center gap-3">
            <div className={`w-9 h-9 ${cr} flex items-center justify-center font-bold text-sm`} style={{ backgroundColor: 'white', color: palette.primaryDark }}>
              {d.slice(0, 2).toUpperCase()}
            </div>
            <span className="font-semibold text-white">{d}</span>
          </div>
          <div className="flex items-center gap-6">
            {hasSearch && <SearchBar style={style} palette={palette} dark />}
            <span className="text-sm text-white/70">Inicio</span>
            <span className="text-sm text-white/70">Servicios</span>
            <button className={`px-5 py-2 text-sm font-medium ${cr} bg-white`} style={{ color: palette.primaryDark }}>Contacto</button>
          </div>
        </div>
      </nav>
    );
  }

  if (style.navTheme === 'glass') {
    return (
      <nav className="px-8 lg:px-16 py-3 backdrop-blur-xl border-b" style={{ backgroundColor: `${palette.primary}08`, borderColor: `${palette.primary}15` }}>
        <div className={`flex items-center justify-between px-6 py-2.5 ${cr} bg-white dark:bg-[#1E1E1E]`}
             style={{ boxShadow: `0 4px 30px ${palette.primary}10` }}>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center text-white font-semibold text-sm"
                 style={{ background: `linear-gradient(135deg, ${palette.primary}, ${palette.accent})` }}>
              {d.slice(0, 2).toUpperCase()}
            </div>
            <span className="font-semibold">{d}</span>
          </div>
          <div className="flex items-center gap-4">
            {hasSearch && <SearchBar style={style} palette={palette} />}
            <button className={`px-5 py-2 text-sm font-medium text-white ${cr}`}
                    style={{ background: `linear-gradient(135deg, ${palette.primary}, ${palette.accent})` }}>Contacto</button>
          </div>
        </div>
      </nav>
    );
  }

  // light (creativo)
  return (
    <nav className="px-8 lg:px-16 py-4" style={{ borderBottom: `3px solid`, borderImage: `linear-gradient(90deg, ${palette.primary}, ${palette.accent}) 1` }}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm`}
               style={{ background: `linear-gradient(135deg, ${palette.primary}, ${palette.accent})` }}>
            {d.slice(0, 2).toUpperCase()}
          </div>
          <span className="font-bold text-lg">{d}</span>
        </div>
        <div className="flex items-center gap-4">
          {hasSearch && <SearchBar style={style} palette={palette} />}
          <button className={`px-6 py-2.5 text-sm font-bold text-white rounded-full`}
                  style={{ background: `linear-gradient(135deg, ${palette.primary}, ${palette.accent})` }}>Contacto</button>
        </div>
      </div>
    </nav>
  );
}

export function HeroSection({ palette, industry, style, companyName }: SectionProps) {
  const d = dn(companyName);
  const btn = btnClass(style, palette);
  const cr = c(style);

  // Minimalista — centered, airy, light
  if (style.heroLayout === 'centered') {
    return (
      <section className="relative">
        {industry.heroImage && (
          <div className="w-full h-[480px] overflow-hidden">
            <img src={industry.heroImage} alt={industry.heroTitle} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-white/60 dark:bg-black/60" />
          </div>
        )}
        <div className={`${industry.heroImage ? 'absolute inset-0 flex flex-col items-center justify-center' : 'py-32'} px-8 text-center`}>
          <h1 className="text-5xl font-light tracking-tight mb-6">{industry.heroTitle}</h1>
          <p className="text-xl font-light mb-12 text-gray-500 dark:text-gray-300">{sub(industry.heroSubtitle, d)}</p>
          <button className={btn.className} style={btn.style}>{industry.ctaText}</button>
        </div>
      </section>
    );
  }

  // Corporativo — split layout, dark accent bar, structured
  if (style.heroLayout === 'split') {
    return (
      <section>
        <div className="grid md:grid-cols-2 gap-0 overflow-hidden">
          <div className="p-12 flex flex-col justify-center" style={{ backgroundColor: palette.primaryDark, color: 'white' }}>
            <span className="text-xs font-semibold uppercase tracking-widest mb-4 opacity-70">{industry.name}</span>
            <h1 className="text-4xl md:text-5xl font-bold mb-5 leading-tight">{industry.heroTitle}</h1>
            <p className="text-lg opacity-80 mb-8">{sub(industry.heroSubtitle, d)}</p>
            <div>
              <button className={`px-7 py-3.5 text-sm font-semibold ${cr} bg-white`} style={{ color: palette.primaryDark }}>{industry.ctaText}</button>
            </div>
          </div>
          <div className="hidden md:block overflow-hidden" style={{ backgroundColor: `${palette.primary}12` }}>
            {industry.heroImage ? (
              <img src={industry.heroImage} alt={industry.heroTitle} className="w-full h-full min-h-[320px] object-cover" />
            ) : (
              <div className="w-full h-full min-h-[320px] flex items-center justify-center">
                <div className="w-32 h-32 rounded-lg opacity-20" style={{ backgroundColor: palette.primary }} />
              </div>
            )}
          </div>
        </div>
      </section>
    );
  }

  // Creativo — bold colored background, playful shapes
  if (style.heroLayout === 'bold-bg') {
    return (
      <section className="py-20 px-8 lg:px-16" style={{ background: `linear-gradient(135deg, ${palette.primary}, ${palette.accent})` }}>
        <div className="grid md:grid-cols-2 gap-12 items-center relative">
          <div className="relative z-10">
            <div className="inline-block px-4 py-1.5 rounded-full bg-white/20 text-white text-xs font-bold mb-6 backdrop-blur-sm">{industry.name}</div>
            <h1 className="text-4xl md:text-5xl font-black mb-6 text-white leading-tight">{industry.heroTitle}</h1>
            <p className="text-lg text-white/80 mb-8">{sub(industry.heroSubtitle, d)}</p>
            <button className="px-8 py-4 text-sm font-bold rounded-full bg-white shadow-xl hover:shadow-2xl transition-shadow" style={{ color: palette.primary }}>{industry.ctaText}</button>
          </div>
          <div className="hidden md:flex items-center justify-center relative">
            {industry.heroImage ? (
              <div className="w-72 h-72 rounded-3xl overflow-hidden shadow-2xl rotate-3 border-4 border-white/20">
                <img src={industry.heroImage} alt={industry.heroTitle} className="w-full h-full object-cover" />
              </div>
            ) : (
              <>
                <div className="w-64 h-64 rounded-full bg-white/10 absolute" />
                <div className="w-48 h-48 rounded-full bg-white/15 absolute translate-x-12 -translate-y-8" />
                <div className="w-40 h-40 rounded-3xl bg-white/20 relative rotate-12 shadow-2xl" />
              </>
            )}
          </div>
        </div>
      </section>
    );
  }

  // Moderno — gradient background, glass card overlay
  return (
    <section className="py-20 px-8 lg:px-16" style={{ background: `linear-gradient(160deg, ${palette.primary}08 0%, ${palette.accent}15 50%, ${palette.primary}05 100%)` }}>
      <div className="grid md:grid-cols-2 gap-16 items-center">
        <div>
          <p className="text-sm font-medium mb-4" style={{ color: palette.primary }}>{industry.name}</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">{industry.heroTitle}</h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">{sub(industry.heroSubtitle, d)}</p>
          <button className={`px-7 py-3.5 text-sm font-semibold text-white ${cr}`}
                  style={{ background: `linear-gradient(135deg, ${palette.primary}, ${palette.accent})`, boxShadow: `0 8px 30px ${palette.primary}30` }}>
            {industry.ctaText}
          </button>
        </div>
        <div className="hidden md:block">
          <div className={`w-full aspect-[4/3] ${cr} overflow-hidden border`}
               style={{ borderColor: `${palette.primary}20`, boxShadow: `0 20px 60px ${palette.primary}15` }}>
            {industry.heroImage ? (
              <img src={industry.heroImage} alt={industry.heroTitle} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center backdrop-blur-xl" style={{ backgroundColor: 'rgba(255,255,255,0.6)' }}>
                <div className="w-20 h-20 rounded-2xl" style={{ background: `linear-gradient(135deg, ${palette.primary}30, ${palette.accent}30)` }} />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ServicesSection({ palette, industry, style }: SectionProps) {
  const cr = c(style);

  const svcImages = industry.serviceImages ?? [];
  const svcDescs = industry.serviceDescriptions ?? [];

  // Minimalista — editorial grid, large images, sparse type
  if (style.sectionStyle === 'clean') {
    return (
      <section className="py-24 px-8 lg:px-16">
        <p className="text-xs tracking-[0.3em] uppercase text-gray-400 dark:text-white/40 mb-16">Servicios</p>
        <div className="grid md:grid-cols-2 gap-x-8 gap-y-14">
          {industry.services.map((svc, i) => (
            <div key={i} className="group">
              {svcImages[i] && (
                <div className="overflow-hidden">
                  <img src={svcImages[i]} alt={svc} className="w-full aspect-[16/9] object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
                </div>
              )}
              <div className="mt-5">
                <div className="flex items-baseline gap-4">
                  <span className="text-[11px] tabular-nums text-gray-300">0{i + 1}</span>
                  <span className="text-lg font-light tracking-wide">{svc}</span>
                </div>
                {svcDescs[i] && <p className="text-sm text-gray-400 mt-2 pl-8 leading-relaxed">{svcDescs[i]}</p>}
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  // Corporativo — elevated cards, alternating bg
  if (style.sectionStyle === 'alternating') {
    return (
      <section className="py-16 px-8 lg:px-16 bg-gray-50 dark:bg-[#0D0D0D]">
        <div>
          <div className="mb-10">
            <div className="w-12 h-1 mb-4" style={{ backgroundColor: palette.primary }} />
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Nuestros servicios</h2>
            <p className="text-gray-500 dark:text-gray-400 text-sm mt-2">Lo que ofrecemos a nuestros clientes</p>
          </div>
          <div className="grid md:grid-cols-4 gap-5">
            {industry.services.map((svc, i) => (
              <div key={i} className={`bg-white dark:bg-[#1E1E1E] ${cr} shadow-lg border border-gray-100 dark:border-white/10 hover:shadow-xl transition-shadow overflow-hidden`}>
                {svcImages[i] && (
                  <img src={svcImages[i]} alt={svc} className="w-full h-44 object-cover" />
                )}
                <div className="p-6">
                  <div className="w-12 h-12 mb-4 rounded-lg flex items-center justify-center" style={{ backgroundColor: palette.primaryDark }}>
                    <span className="text-white font-bold text-sm">0{i + 1}</span>
                  </div>
                  <p className="font-bold text-gray-900 dark:text-white">{svc}</p>
                  {svcDescs[i] && <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 leading-relaxed">{svcDescs[i]}</p>}
                  <div className="w-8 h-0.5 mt-4" style={{ backgroundColor: palette.primary }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // Creativo — gradient accent cards, bold
  if (style.sectionStyle === 'bold') {
    return (
      <section className="py-16 px-8 lg:px-16">
        <div>
          <div className="text-center mb-12">
            <div className="inline-block px-4 py-1.5 rounded-full text-xs font-bold text-white mb-4"
                 style={{ background: `linear-gradient(135deg, ${palette.primary}, ${palette.accent})` }}>SERVICIOS</div>
            <h2 className="text-3xl font-black">Lo que ofrecemos</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-5">
            {industry.services.map((svc, i) => (
              <div key={i} className="rounded-2xl bg-white dark:bg-[#1E1E1E] relative overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
                   style={{ borderLeft: `4px solid ${i % 2 === 0 ? palette.primary : palette.accent}` }}>
                {svcImages[i] && (
                  <img src={svcImages[i]} alt={svc} className="w-full h-48 object-cover" />
                )}
                <div className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 flex-shrink-0 rounded-full flex items-center justify-center text-white font-black text-lg"
                         style={{ background: `linear-gradient(135deg, ${palette.primary}, ${palette.accent})` }}>
                      {i + 1}
                    </div>
                    <div>
                      <p className="font-bold text-lg">{svc}</p>
                      {svcDescs[i] && <p className="text-sm text-gray-500 mt-1 leading-relaxed">{svcDescs[i]}</p>}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // Moderno — glass cards, layered
  return (
    <section className="py-16 px-8 lg:px-16" style={{ background: `linear-gradient(180deg, transparent, ${palette.primary}05)` }}>
      <div>
        <div className="text-center mb-12">
          <p className="text-sm font-medium mb-2" style={{ color: palette.primary }}>Servicios</p>
          <h2 className="text-2xl font-bold">Lo que ofrecemos</h2>
        </div>
        <div className="grid md:grid-cols-4 gap-5">
          {industry.services.map((svc, i) => (
            <div key={i} className={`${cr} backdrop-blur-sm border overflow-hidden hover:translate-y-[-2px] transition-all bg-white/70 dark:bg-white/5`}
                 style={{ borderColor: `${palette.primary}15`, boxShadow: `0 12px 40px ${palette.primary}12` }}>
              {svcImages[i] && (
                <img src={svcImages[i]} alt={svc} className="w-full h-44 object-cover" />
              )}
              <div className="p-6">
                <div className={`w-10 h-10 mb-4 rounded-xl flex items-center justify-center`}
                     style={{ background: `linear-gradient(135deg, ${palette.primary}20, ${palette.accent}20)` }}>
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke={palette.primary} strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                </div>
                <p className="font-semibold">{svc}</p>
                {svcDescs[i] && <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 leading-relaxed">{svcDescs[i]}</p>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function StatsSection({ palette, industry, style }: SectionProps) {
  const heroImg = industry.heroImage ?? '';

  // Minimalista — editorial numbers, no background image
  if (style.sectionStyle === 'clean') {
    return (
      <section className="py-24 px-8 lg:px-16 border-t border-gray-100 dark:border-white/10">
        <div className="grid md:grid-cols-4 gap-12">
          {industry.stats.map((stat, i) => (
            <div key={i} className="text-center">
              <p className="text-5xl font-extralight tracking-tight" style={{ color: palette.primary }}>{stat.value}</p>
              <p className="text-xs tracking-[0.2em] uppercase text-gray-400 dark:text-white/40 mt-3">{stat.label}</p>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap justify-center gap-x-8 gap-y-3 mt-16">
          {industry.features.map((feat, i) => (
            <span key={i} className="text-sm text-gray-500 font-light">
              {i > 0 && <span className="text-gray-200 mr-8">·</span>}
              {feat}
            </span>
          ))}
        </div>
      </section>
    );
  }

  // Corporativo — dark overlay parallax with stats grid
  if (style.sectionStyle === 'alternating') {
    return (
      <section className="relative overflow-hidden" style={{ minHeight: 400 }}>
        {heroImg && (
          <div className="absolute inset-0">
            <img src={heroImg} alt="" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gray-900/80" />
          </div>
        )}
        {!heroImg && <div className="absolute inset-0 bg-gray-900" />}
        <div className="relative z-10 py-20 px-8 lg:px-16">
          <div className="mb-12">
            <div className="w-12 h-1 mb-4" style={{ backgroundColor: palette.primary }} />
            <h2 className="text-2xl font-bold text-white">En números</h2>
            <p className="text-white/60 text-sm mt-2">Resultados que nos respaldan</p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {industry.stats.map((stat, i) => (
              <div key={i} className="text-center border border-white/10 rounded-sm p-8 backdrop-blur-sm bg-white/5">
                <p className="text-4xl font-bold text-white">{stat.value}</p>
                <p className="text-sm text-white/60 mt-2">{stat.label}</p>
              </div>
            ))}
          </div>
          <div className="grid md:grid-cols-4 gap-4 mt-10">
            {industry.features.map((feat, i) => (
              <div key={i} className="flex items-center gap-3">
                <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke={palette.primary} strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
                <span className="text-sm text-white/80">{feat}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // Creativo — bold gradient with floating stats
  if (style.sectionStyle === 'bold') {
    return (
      <section className="relative overflow-hidden py-20 px-8 lg:px-16"
               style={{ background: `linear-gradient(135deg, ${palette.primary}, ${palette.accent})` }}>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-64 h-64 rounded-full bg-white" />
          <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-white" />
        </div>
        <div className="relative z-10">
          <div className="text-center mb-14">
            <div className="inline-block px-4 py-1.5 rounded-full text-xs font-bold bg-white/20 text-white mb-4">RESULTADOS</div>
            <h2 className="text-3xl font-black text-white">Números que hablan</h2>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {industry.stats.map((stat, i) => (
              <div key={i} className="text-center bg-white/15 backdrop-blur-sm rounded-2xl p-8">
                <p className="text-4xl font-black text-white">{stat.value}</p>
                <p className="text-sm text-white/70 mt-2">{stat.label}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap justify-center gap-4 mt-12">
            {industry.features.map((feat, i) => (
              <span key={i} className="px-4 py-2 rounded-full bg-white/20 text-sm text-white font-medium">{feat}</span>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // Moderno — glass stats over subtle gradient
  return (
    <section className="relative overflow-hidden py-20 px-8 lg:px-16">
      <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, ${palette.primary}08, ${palette.accent}12, ${palette.primary}05)` }} />
      {heroImg && (
        <div className="absolute inset-0 opacity-[0.06]">
          <img src={heroImg} alt="" className="w-full h-full object-cover" />
        </div>
      )}
      <div className="relative z-10">
        <div className="text-center mb-14">
          <p className="text-sm font-medium mb-2" style={{ color: palette.primary }}>Resultados</p>
          <h2 className="text-2xl font-bold">Números que nos respaldan</h2>
        </div>
        <div className="grid md:grid-cols-4 gap-6">
          {industry.stats.map((stat, i) => (
            <div key={i} className="text-center rounded-2xl p-8 backdrop-blur-sm border bg-white/60 dark:bg-white/5"
                 style={{ borderColor: `${palette.primary}15`, boxShadow: `0 8px 30px ${palette.primary}08` }}>
              <p className="text-4xl font-bold" style={{ color: palette.primary }}>{stat.value}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">{stat.label}</p>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap justify-center gap-3 mt-12">
          {industry.features.map((feat, i) => (
            <span key={i} className="px-4 py-2 rounded-xl text-sm font-medium border"
                  style={{ color: palette.primary, borderColor: `${palette.primary}30`, backgroundColor: `${palette.primary}08` }}>
              {feat}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export function IndustrySection({ palette, industry, style }: SectionProps) {
  const cr = c(style);
  const title = industry.extraSectionTitle;
  const items = industry.extraSectionItems;
  const descs = industry.extraSectionDescriptions ?? [];

  // Minimalista — editorial cards with descriptions
  if (style.sectionStyle === 'clean') {
    return (
      <section className="py-24 px-8 lg:px-16 border-t border-gray-100 dark:border-white/10">
        <p className="text-xs tracking-[0.3em] uppercase text-gray-400 dark:text-white/40 mb-16">{title}</p>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {items.map((item, i) => (
            <div key={i} className="group">
              <div className="w-10 h-[2px] mb-5 transition-all group-hover:w-16" style={{ backgroundColor: palette.primary }} />
              <p className="text-lg font-light mb-2">{item}</p>
              {descs[i] && <p className="text-sm text-gray-400 leading-relaxed">{descs[i]}</p>}
            </div>
          ))}
        </div>
      </section>
    );
  }

  // Corporativo — structured cards with descriptions
  if (style.sectionStyle === 'alternating') {
    return (
      <section className="py-20 px-8 lg:px-16">
        <div>
          <div className="mb-10">
            <div className="w-12 h-1 mb-4" style={{ backgroundColor: palette.primary }} />
            <h2 className="text-2xl font-bold">{title}</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {items.map((item, i) => (
              <div key={i} className={`bg-white dark:bg-[#1E1E1E] p-6 ${cr} shadow-md border border-gray-100 dark:border-white/10 hover:shadow-lg transition-shadow`}>
                <div className="w-12 h-12 mb-4 rounded-lg flex items-center justify-center" style={{ backgroundColor: palette.primaryDark }}>
                  <span className="text-white text-sm font-bold">0{i + 1}</span>
                </div>
                <p className="font-bold text-gray-900 dark:text-white mb-2">{item}</p>
                {descs[i] && <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{descs[i]}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // Creativo — gradient accent cards with descriptions
  if (style.sectionStyle === 'bold') {
    return (
      <section className="py-20 px-8 lg:px-16" style={{ backgroundColor: `${palette.primary}08` }}>
        <div>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-black">{title}</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {items.map((item, i) => (
              <div key={i} className="rounded-2xl p-6 bg-white dark:bg-[#1E1E1E] shadow-sm relative overflow-hidden">
                <div className="absolute inset-x-0 top-0 h-1" style={{ background: `linear-gradient(90deg, ${palette.primary}, ${palette.accent})` }} />
                <div className="w-14 h-14 mx-auto mb-4 rounded-full flex items-center justify-center text-white font-black text-lg"
                     style={{ background: `linear-gradient(135deg, ${palette.primary}, ${palette.accent})` }}>
                  {i + 1}
                </div>
                <p className="font-bold text-center mb-2">{item}</p>
                {descs[i] && <p className="text-sm text-gray-500 text-center leading-relaxed">{descs[i]}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // Moderno — glass cards with descriptions
  return (
    <section className="py-20 px-8 lg:px-16">
      <div>
        <div className="text-center mb-12">
          <p className="text-sm font-medium mb-2" style={{ color: palette.primary }}>{industry.name}</p>
          <h2 className="text-2xl font-bold">{title}</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map((item, i) => (
            <div key={i} className={`p-6 ${cr} backdrop-blur-sm border bg-white/70 dark:bg-white/5`}
                 style={{ borderColor: `${palette.primary}15` }}>
              <div className="w-12 h-12 mb-4 rounded-xl flex items-center justify-center"
                   style={{ background: `linear-gradient(135deg, ${palette.primary}20, ${palette.accent}20)` }}>
                <span className="text-sm font-bold" style={{ color: palette.primary }}>0{i + 1}</span>
              </div>
              <p className="font-semibold mb-2">{item}</p>
              {descs[i] && <p className="text-sm text-gray-500 leading-relaxed">{descs[i]}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TestimonialSection({ palette, industry, style }: SectionProps) {
  const { text, author, role } = industry.testimonial;

  // Minimalista — editorial quote with animated line
  if (style.sectionStyle === 'clean') {
    return (
      <section className="py-28 px-8 lg:px-16 relative overflow-hidden">
        <div className="absolute top-12 right-16 w-[300px] h-[300px] opacity-[0.03]">
          <div className="w-full h-full border-[1.5px] border-current rounded-full animate-[spin_40s_linear_infinite]" />
          <div className="absolute inset-8 border-[1.5px] border-current rounded-full animate-[spin_30s_linear_infinite_reverse]" />
        </div>
        <div className="max-w-2xl">
          <div className="w-12 h-[1px] bg-gray-300 dark:bg-white/20 mb-10 animate-[grow-line_2s_ease-out_forwards]" />
          <blockquote className="text-2xl md:text-3xl font-extralight leading-relaxed text-gray-800 dark:text-gray-200 mb-8">
            &ldquo;{text}&rdquo;
          </blockquote>
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium text-white" style={{ backgroundColor: palette.primary }}>
              {author.charAt(0)}
            </div>
            <div>
              <p className="text-sm font-medium">{author}</p>
              <p className="text-xs text-gray-400">{role}</p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Corporativo — structured testimonial with floating shapes
  if (style.sectionStyle === 'alternating') {
    return (
      <section className="py-20 px-8 lg:px-16 relative overflow-hidden" style={{ backgroundColor: palette.primaryDark }}>
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-[-50px] right-[-50px] w-[200px] h-[200px] rounded-full opacity-10 animate-[float_8s_ease-in-out_infinite]" style={{ backgroundColor: palette.primary }} />
          <div className="absolute bottom-[-30px] left-[10%] w-[150px] h-[150px] rounded-full opacity-[0.07] animate-[float_6s_ease-in-out_infinite_1s]" style={{ backgroundColor: palette.accent }} />
          <div className="absolute top-[20%] left-[60%] w-[80px] h-[80px] rotate-45 opacity-[0.08] animate-[float_10s_ease-in-out_infinite_2s]" style={{ backgroundColor: palette.primary }} />
        </div>
        <div className="relative z-10">
          <div className="mb-8">
            <div className="w-12 h-1 mb-4" style={{ backgroundColor: palette.primary }} />
            <p className="text-sm font-semibold text-white/60 uppercase tracking-wider">Lo que dicen nuestros clientes</p>
          </div>
          <div className="grid md:grid-cols-[1fr_auto] gap-12 items-center">
            <blockquote className="text-xl md:text-2xl font-medium text-white leading-relaxed">
              &ldquo;{text}&rdquo;
            </blockquote>
            <div className="flex items-center gap-4 md:border-l md:border-white/10 md:pl-12">
              <div className="w-14 h-14 rounded-lg flex items-center justify-center text-lg font-bold text-white" style={{ backgroundColor: palette.primary }}>
                {author.charAt(0)}
              </div>
              <div>
                <p className="font-bold text-white">{author}</p>
                <p className="text-sm text-white/50">{role}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Creativo — bold gradient with animated shapes
  if (style.sectionStyle === 'bold') {
    return (
      <section className="py-20 px-8 lg:px-16 relative overflow-hidden"
               style={{ background: `linear-gradient(135deg, ${palette.primary}10, ${palette.accent}15)` }}>
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-[10%] right-[5%] w-24 h-24 rounded-full animate-[bounce-soft_4s_ease-in-out_infinite]"
               style={{ background: `linear-gradient(135deg, ${palette.primary}30, ${palette.accent}30)` }} />
          <div className="absolute bottom-[15%] left-[8%] w-16 h-16 rounded-2xl rotate-12 animate-[bounce-soft_5s_ease-in-out_infinite_1s]"
               style={{ background: `linear-gradient(135deg, ${palette.accent}25, ${palette.primary}25)` }} />
          <div className="absolute top-[50%] right-[25%] w-10 h-10 rounded-full animate-[bounce-soft_3s_ease-in-out_infinite_0.5s]"
               style={{ backgroundColor: `${palette.primary}15` }} />
        </div>
        <div className="relative z-10 text-center max-w-3xl mx-auto">
          <div className="inline-block px-4 py-1.5 rounded-full text-xs font-bold text-white mb-6"
               style={{ background: `linear-gradient(135deg, ${palette.primary}, ${palette.accent})` }}>TESTIMONIOS</div>
          <blockquote className="text-2xl md:text-3xl font-black leading-snug mb-8">
            &ldquo;{text}&rdquo;
          </blockquote>
          <div className="inline-flex items-center gap-4 bg-white dark:bg-[#1E1E1E] rounded-full px-6 py-3 shadow-lg">
            <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold"
                 style={{ background: `linear-gradient(135deg, ${palette.primary}, ${palette.accent})` }}>
              {author.charAt(0)}
            </div>
            <div className="text-left">
              <p className="font-bold text-sm">{author}</p>
              <p className="text-xs text-gray-500">{role}</p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Moderno — glass card with layered animated elements
  return (
    <section className="py-20 px-8 lg:px-16 relative overflow-hidden">
      <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, transparent, ${palette.primary}06, transparent)` }} />
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-[15%] right-[10%] w-32 h-32 rounded-3xl rotate-12 opacity-[0.06] animate-[float_7s_ease-in-out_infinite]"
             style={{ backgroundColor: palette.primary }} />
        <div className="absolute bottom-[20%] left-[5%] w-20 h-20 rounded-2xl -rotate-6 opacity-[0.05] animate-[float_9s_ease-in-out_infinite_2s]"
             style={{ backgroundColor: palette.accent }} />
      </div>
      <div className="relative z-10 max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <p className="text-sm font-medium mb-2" style={{ color: palette.primary }}>Testimonios</p>
        </div>
        <div className="rounded-2xl p-10 backdrop-blur-sm border text-center bg-white/70 dark:bg-white/5"
             style={{ borderColor: `${palette.primary}15`, boxShadow: `0 20px 60px ${palette.primary}10` }}>
          <svg className="w-10 h-10 mx-auto mb-6 opacity-20" fill="currentColor" viewBox="0 0 24 24">
            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
          </svg>
          <blockquote className="text-xl md:text-2xl font-semibold leading-relaxed mb-8">
            {text}
          </blockquote>
          <div className="inline-flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl flex items-center justify-center text-white font-semibold"
                 style={{ background: `linear-gradient(135deg, ${palette.primary}, ${palette.accent})` }}>
              {author.charAt(0)}
            </div>
            <div className="text-left">
              <p className="font-semibold">{author}</p>
              <p className="text-sm text-gray-500">{role}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FooterSection({ palette, style, companyName, industry }: SectionProps) {
  const d = dn(companyName);
  const cr = c(style);
  const year = new Date().getFullYear();
  const svcs = industry.services;

  const socials = (color: string) => (
    <div className="flex gap-4">
      {['M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z',
        'M23 3a10.9 10.9 0 01-3.14 1.53A4.48 4.48 0 0012 7.5v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z',
        'M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zM17.5 6.5h.01M7.5 2h9A5.5 5.5 0 0122 7.5v9a5.5 5.5 0 01-5.5 5.5h-9A5.5 5.5 0 012 16.5v-9A5.5 5.5 0 017.5 2z',
      ].map((path, i) => (
        <svg key={i} className="w-5 h-5 opacity-70 hover:opacity-100 transition-opacity cursor-pointer" fill="none" viewBox="0 0 24 24" stroke={color} strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d={path} />
        </svg>
      ))}
    </div>
  );

  // minimalista — editorial, espacioso, línea fina
  if (style.navTheme === 'transparent') {
    return (
      <footer className="border-t border-gray-200 dark:border-white/10">
        <div className="px-8 lg:px-16 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <p className="text-xl font-bold tracking-tight mb-3">{d}</p>
            <p className="text-sm text-gray-400 leading-relaxed max-w-xs">
              Diseño y desarrollo web profesional para tu negocio.
            </p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-gray-400 dark:text-white/40 mb-4">Servicios</p>
            <ul className="space-y-2">
              {svcs.map((s, i) => (
                <li key={i} className="text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors cursor-pointer">{s}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-gray-400 dark:text-white/40 mb-4">Contacto</p>
            <ul className="space-y-2 text-sm text-gray-500 dark:text-gray-400">
              <li>info@{d.toLowerCase().replace(/\s+/g, '')}.com</li>
              <li>+51 999 999 999</li>
              <li>Lima, Perú</li>
            </ul>
            <div className="mt-5">{socials('#9ca3af')}</div>
          </div>
        </div>
        <div className="border-t border-gray-100 dark:border-white/10 px-8 lg:px-16 py-5 flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="text-xs text-gray-400">&copy; {year} {d}. Todos los derechos reservados.</p>
          <div className="flex gap-4 text-xs text-gray-400">
            <span className="hover:text-gray-600 dark:hover:text-white cursor-pointer">Privacidad</span>
            <span className="hover:text-gray-600 dark:hover:text-white cursor-pointer">Términos</span>
          </div>
        </div>
      </footer>
    );
  }

  // corporativo — oscuro, columnas, barra inferior con acento
  if (style.navTheme === 'dark') {
    return (
      <footer className="bg-[#111111]">
        <div className="px-8 lg:px-16 py-14 grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-1">
            <p className="text-lg font-bold text-white mb-3">{d}</p>
            <p className="text-sm text-white/50 leading-relaxed">
              Soluciones profesionales que impulsan tu negocio al siguiente nivel.
            </p>
            <div className="mt-5">{socials('#ffffff')}</div>
          </div>
          <div>
            <p className="text-sm font-semibold mb-4" style={{ color: palette.primary }}>Servicios</p>
            <ul className="space-y-2.5">
              {svcs.map((s, i) => (
                <li key={i} className="text-sm text-white/40 hover:text-white transition-colors cursor-pointer">{s}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold mb-4" style={{ color: palette.primary }}>Empresa</p>
            <ul className="space-y-2.5 text-sm text-white/40">
              <li className="hover:text-white transition-colors cursor-pointer">Sobre nosotros</li>
              <li className="hover:text-white transition-colors cursor-pointer">Nuestro equipo</li>
              <li className="hover:text-white transition-colors cursor-pointer">Casos de éxito</li>
              <li className="hover:text-white transition-colors cursor-pointer">Blog</li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold mb-4" style={{ color: palette.primary }}>Contacto</p>
            <ul className="space-y-2.5 text-sm text-white/40">
              <li>info@{d.toLowerCase().replace(/\s+/g, '')}.com</li>
              <li>+51 999 999 999</li>
              <li>Lima, Perú</li>
            </ul>
          </div>
        </div>
        <div className="px-8 lg:px-16 py-4 flex flex-col sm:flex-row justify-between items-center gap-2"
             style={{ borderTop: `1px solid rgba(255,255,255,0.08)` }}>
          <p className="text-xs text-white/40">&copy; {year} {d}. Todos los derechos reservados.</p>
          <div className="flex gap-4 text-xs text-white/40">
            <span className="hover:text-white/70 cursor-pointer">Privacidad</span>
            <span className="hover:text-white/70 cursor-pointer">Términos</span>
          </div>
        </div>
      </footer>
    );
  }

  // creativo — gradiente superior, layout asimétrico, tipografía bold
  if (style.navTheme === 'light') {
    return (
      <footer>
        <div className="h-1.5" style={{ background: `linear-gradient(90deg, ${palette.primary}, ${palette.accent})` }} />
        <div className="bg-gray-50 dark:bg-[#0D0D0D] px-8 lg:px-16 py-14">
          <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr] gap-10">
            <div>
              <p className="text-2xl font-extrabold mb-2" style={{ color: palette.primaryDark }}>{d}</p>
              <p className="text-sm text-gray-500 leading-relaxed max-w-sm mb-6">
                Creatividad y tecnología al servicio de tu marca. Cada proyecto es único, como tú.
              </p>
              {socials(palette.primary)}
            </div>
            <div>
              <p className="text-sm font-bold mb-4" style={{ color: palette.primary }}>Servicios</p>
              <ul className="space-y-2.5">
                {svcs.map((s, i) => (
                  <li key={i} className="text-sm text-gray-500 hover:text-gray-800 transition-colors cursor-pointer flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: palette.accent }} />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-sm font-bold mb-4" style={{ color: palette.primary }}>Encuéntranos</p>
              <ul className="space-y-2.5 text-sm text-gray-500">
                <li>info@{d.toLowerCase().replace(/\s+/g, '')}.com</li>
                <li>+51 999 999 999</li>
                <li>Lima, Perú</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="bg-gray-100 dark:bg-[#111] px-8 lg:px-16 py-4 flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="text-xs text-gray-400">&copy; {year} {d}</p>
          <div className="flex gap-4 text-xs text-gray-400">
            <span className="hover:text-gray-600 cursor-pointer">Política de privacidad</span>
            <span className="hover:text-gray-600 cursor-pointer">Términos de servicio</span>
          </div>
        </div>
      </footer>
    );
  }

  // moderno — glass, blur, card flotante
  return (
    <footer className="px-6 lg:px-12 py-10" style={{ backgroundColor: `${palette.primary}08` }}>
      <div className={`${cr} p-8 md:p-10 border backdrop-blur-sm bg-white/70 dark:bg-white/5`}
           style={{ borderColor: `${palette.primary}20` }}>
        <div className="grid grid-cols-1 md:grid-cols-[1.5fr_1fr_1fr] gap-10">
          <div>
            <p className="text-lg font-bold mb-2">{d}</p>
            <p className="text-sm text-gray-400 leading-relaxed max-w-xs">
              Innovación y diseño moderno para una presencia digital que destaca.
            </p>
            <div className="mt-5">{socials(palette.primary)}</div>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider mb-4" style={{ color: palette.primary }}>Nuestros servicios</p>
            <ul className="space-y-2">
              {svcs.map((s, i) => (
                <li key={i} className="text-sm text-gray-500 hover:text-gray-800 transition-colors cursor-pointer">{s}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider mb-4" style={{ color: palette.primary }}>Contacto</p>
            <ul className="space-y-2 text-sm text-gray-500">
              <li>info@{d.toLowerCase().replace(/\s+/g, '')}.com</li>
              <li>+51 999 999 999</li>
              <li>Lima, Perú</li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-5 flex flex-col sm:flex-row justify-between items-center gap-2"
             style={{ borderTop: `1px solid ${palette.primary}15` }}>
          <p className="text-xs text-gray-400">&copy; {year} {d}. Todos los derechos reservados.</p>
          <div className="flex gap-4 text-xs text-gray-400">
            <span className="hover:text-gray-600 cursor-pointer">Privacidad</span>
            <span className="hover:text-gray-600 cursor-pointer">Términos</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ============================================
// STAGE 2 — CONEXIÓN COMERCIAL
// ============================================

export function Stage2Content({ palette, industry, style, companyName }: SectionProps) {
  const btn = btnClass(style, palette);
  const d = dn(companyName);
  const itemEmojis = ['🍽️', '📦', '⭐', '🎁'];

  return (
    <div className="space-y-12">
      {/* Cart + Payment */}
      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white dark:bg-[#1E1E1E] p-6 shadow-sm border border-gray-100 dark:border-white/10 rounded-[20px]">
          <h3 className="font-bold text-lg mb-4 flex items-center gap-2 dark:text-white">🛒 Tu pedido</h3>
          <div className="space-y-3">
            {industry.services.slice(0, 3).map((svc, i) => (
              <div key={i} className="flex items-center justify-between py-2 border-b border-gray-50 dark:border-white/5">
                <div className="flex items-center gap-3">
                  <span className="text-xl w-10 h-10 flex items-center justify-center" style={{ backgroundColor: `${palette.primary}12` }}>{itemEmojis[i]}</span>
                  <div>
                    <p className="font-medium text-sm dark:text-white">{svc}</p>
                    <p className="text-xs text-gray-400">x1</p>
                  </div>
                </div>
                <p className="font-medium text-sm dark:text-white">S/ {(i + 1) * 35 + 15}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-gray-200 dark:border-white/10 flex justify-between items-center">
            <p className="font-bold dark:text-white">Total</p>
            <p className="text-xl font-bold" style={{ color: palette.primary }}>S/ 200</p>
          </div>
        </div>

        <div className="bg-white dark:bg-[#1E1E1E] p-6 shadow-sm border border-gray-100 dark:border-white/10 rounded-[20px]">
          <h3 className="font-bold text-lg mb-4 flex items-center gap-2 dark:text-white">💳 Paga con tarjeta</h3>
          <CreditCard3D palette={palette} style={style} />
          <button className={`w-full mt-5 ${btn.className}`} style={btn.style}>Confirmar pago · S/ 200</button>
        </div>
      </div>

      {/* WhatsApp + Form */}
      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-green-50 dark:bg-green-950/30 p-6 border border-green-200 dark:border-green-800/30 rounded-[20px]">
          <h3 className="font-bold text-lg mb-3 flex items-center gap-2 dark:text-white">
            <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            Pedido por WhatsApp
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">Tu cliente toca un botón y el mensaje llega armado:</p>
          <div className="bg-white dark:bg-[#1E1E1E] p-4 shadow-sm">
            <p className="text-sm text-gray-800 dark:text-gray-200 italic">&ldquo;Hola, me interesa {industry.services[0]} de {d}. ¿Tienen disponibilidad?&rdquo;</p>
          </div>
          <button className="w-full mt-4 px-4 py-3 bg-green-500 text-white font-semibold text-sm hover:bg-green-600 transition-colors">
            Enviar por WhatsApp &rarr;
          </button>
        </div>

        <div className="bg-white dark:bg-[#1E1E1E] p-6 shadow-sm border border-gray-100 dark:border-white/10 rounded-[20px]">
          <h3 className="font-bold text-lg mb-4 flex items-center gap-2 dark:text-white">📋 Solicita una cotización</h3>
          <div className="space-y-3">
            {['Nombre completo', 'Correo electrónico', 'Teléfono'].map((ph, i) => (
              <div key={i} className="w-full px-3 py-2.5 border border-gray-200 dark:border-white/10 text-sm text-gray-400">{ph}</div>
            ))}
            <div className="w-full px-3 py-2.5 border border-gray-200 dark:border-white/10 text-sm text-gray-400 h-20">¿Qué necesitas?</div>
          </div>
          <button className={`w-full mt-4 ${btn.className}`} style={btn.style}>Enviar solicitud</button>
        </div>
      </div>
    </div>
  );
}

// ============================================
// STAGE 3 — AUTOMATIZACIÓN
// ============================================

export function Stage3Content({ palette, industry, style }: SectionProps) {
  const manualSteps = [
    { task: 'Confirmar pedido al cliente', time: '5-10 min', icon: '📱' },
    { task: 'Enviar comprobante por email', time: '3-5 min', icon: '📧' },
    { task: 'Hacer seguimiento post-venta', time: '10-15 min', icon: '💬' },
    { task: 'Recordar citas o entregas', time: '5-8 min', icon: '🔔' },
    { task: 'Armar reporte de ventas', time: '30-45 min', icon: '📊' },
  ];

  const autoSteps = [
    { task: 'Confirmación instantánea al cliente', time: '0 seg', icon: '⚡' },
    { task: 'Comprobante enviado automáticamente', time: '0 seg', icon: '📧' },
    { task: 'Seguimiento enviado al 3er día', time: '0 seg', icon: '💬' },
    { task: 'Recordatorio programado sin falta', time: '0 seg', icon: '🔔' },
    { task: 'Reporte generado cada lunes', time: '0 seg', icon: '📊' },
  ];

  const techWork = [
    {
      title: 'WhatsApp Business API',
      detail: 'Conexión con la API oficial de Meta (no el WhatsApp normal). Requiere verificación de empresa, configuración de webhook, plantillas aprobadas por Meta y manejo de sesiones de 24h.',
      tag: 'Integración API',
    },
    {
      title: 'Secuencias de mensajes',
      detail: 'Cadenas de seguimiento multi-paso: si el cliente responde se activa una ruta, si no responde en 48h se envía un recordatorio diferente. Cada secuencia se diseña por tipo de servicio.',
      tag: 'Lógica condicional',
    },
    {
      title: 'Triggers y eventos',
      detail: 'Cada acción en tu web (pedido, reserva, formulario) dispara eventos que se conectan con el sistema de mensajería. Se configuran reglas de tiempo, condiciones y prioridades.',
      tag: 'Event-driven',
    },
    {
      title: 'Reportes automáticos',
      detail: 'Consultas programadas a la base de datos que agrupan ventas, clientes nuevos y métricas clave. Se generan cada lunes y se envían por email con gráficos.',
      tag: 'Datos + cron jobs',
    },
    {
      title: 'Notificaciones al equipo',
      detail: 'Sistema de alertas internas: cuando entra un pedido urgente o un cliente VIP escribe, tu equipo recibe aviso inmediato por el canal que elija (email, WhatsApp o panel).',
      tag: 'Webhooks',
    },
  ];

  const doesntDo = [
    'No reemplaza a tu equipo, libera su tiempo para lo que importa',
    'No toma decisiones de negocio, tú sigues al mando',
    'No atiende consultas complejas, para eso está la etapa 4 (IA)',
    'No gestiona inventario ni facturación, eso es un ERP, no una web',
  ];

  const metrics = [
    { value: '~12 hrs', label: 'ahorradas por semana', sub: 'en tareas repetitivas' },
    { value: '5+', label: 'integraciones', sub: 'APIs conectadas a tu web' },
    { value: '3x', label: 'más respuestas', sub: 'a clientes que antes no se atendían' },
    { value: '24/7', label: 'activo sin pausas', sub: 'sin costo extra en personal' },
  ];

  return (
    <div className="space-y-12">
      {/* Impact metrics */}
      <div>
        <h3 className="font-bold text-lg mb-1 dark:text-white">El impacto real en tu negocio</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-5">Estimaciones basadas en negocios similares al tuyo</p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {metrics.map((m, i) => (
            <div key={i} className="bg-white dark:bg-[#1E1E1E] p-4 shadow-sm border border-gray-100 dark:border-white/10 text-center">
              <p className="text-2xl font-bold" style={{ color: palette.primary }}>{m.value}</p>
              <p className="text-xs font-semibold text-gray-800 dark:text-gray-200 mt-1">{m.label}</p>
              <p className="text-[10px] text-gray-400 dark:text-gray-500 mt-0.5">{m.sub}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Before vs After */}
      <div>
        <h3 className="font-bold text-lg mb-5 dark:text-white">Antes vs. Después de automatizar</h3>
        <div className="grid md:grid-cols-2 gap-4">
          {/* BEFORE */}
          <div className="bg-white dark:bg-[#1E1E1E] shadow-sm border border-gray-100 dark:border-white/10 overflow-hidden rounded-[20px]">
            <div className="px-5 py-3 bg-gray-100 dark:bg-white/5 border-b border-gray-200 dark:border-white/10 flex items-center gap-2">
              <span className="text-sm">🐌</span>
              <p className="text-sm font-semibold text-gray-600 dark:text-gray-300">Sin automatización</p>
            </div>
            <div className="p-4 space-y-0">
              {manualSteps.map((s, i) => (
                <div key={i} className="flex items-center gap-3 py-3 border-b border-gray-100 dark:border-white/10 last:border-0">
                  <span className="text-base flex-shrink-0">{s.icon}</span>
                  <p className="text-sm text-gray-700 dark:text-gray-300 flex-1">{s.task}</p>
                  <span className="text-xs font-mono text-red-500 dark:text-red-400 flex-shrink-0 bg-red-50 dark:bg-red-900/20 px-2 py-0.5">{s.time}</span>
                </div>
              ))}
              <div className="pt-3 flex items-center justify-between">
                <span className="text-xs text-gray-400">Tiempo total por pedido:</span>
                <span className="text-sm font-bold text-red-500">~53-83 min</span>
              </div>
            </div>
          </div>
          {/* AFTER */}
          <div className="bg-white dark:bg-[#1E1E1E] shadow-sm border-2 overflow-hidden rounded-[20px]" style={{ borderColor: palette.primary }}>
            <div className="px-5 py-3 flex items-center gap-2" style={{ backgroundColor: `${palette.primary}15` }}>
              <span className="text-sm">⚡</span>
              <p className="text-sm font-semibold" style={{ color: palette.primary }}>Con automatización</p>
            </div>
            <div className="p-4 space-y-0">
              {autoSteps.map((s, i) => (
                <div key={i} className="flex items-center gap-3 py-3 border-b border-gray-100 dark:border-white/10 last:border-0">
                  <span className="text-base flex-shrink-0">{s.icon}</span>
                  <p className="text-sm text-gray-700 dark:text-gray-300 flex-1">{s.task}</p>
                  <span className="text-xs font-mono flex-shrink-0 px-2 py-0.5" style={{ color: palette.primary, backgroundColor: `${palette.primary}15` }}>{s.time}</span>
                </div>
              ))}
              <div className="pt-3 flex items-center justify-between">
                <span className="text-xs text-gray-400">Tiempo total por pedido:</span>
                <span className="text-sm font-bold" style={{ color: palette.primary }}>0 min · automático</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Technical work breakdown */}
      <div>
        <h3 className="font-bold text-lg mb-1 dark:text-white">Qué construimos por detrás</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-5">El trabajo técnico que tu cliente no ve pero que hace funcionar todo</p>
        <div className="space-y-3">
          {techWork.map((t, i) => (
            <div key={i} className="bg-white dark:bg-[#1E1E1E] p-4 shadow-sm border border-gray-100 dark:border-white/10 rounded-[20px]">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 flex-shrink-0 flex items-center justify-center text-white text-xs font-bold mt-0.5" style={{ backgroundColor: palette.primary }}>
                  {String(i + 1).padStart(2, '0')}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-semibold text-gray-900 dark:text-white text-sm">{t.title}</p>
                    <span className="text-[10px] px-2 py-0.5 font-medium shrink-0" style={{ color: palette.primary, backgroundColor: `${palette.primary}15` }}>{t.tag}</span>
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">{t.detail}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* What it doesn't do */}
      <div className="bg-white dark:bg-[#1E1E1E] p-5 shadow-sm border border-gray-100 dark:border-white/10 rounded-[20px]">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-6 h-6 flex items-center justify-center bg-gray-200 dark:bg-white/10 text-gray-500 dark:text-gray-400 text-xs font-bold">✗</div>
          <p className="font-semibold text-gray-900 dark:text-white text-sm">Qué NO hace</p>
        </div>
        <div className="grid sm:grid-cols-2 gap-2.5">
          {doesntDo.map((d, i) => (
            <div key={i} className="flex items-start gap-2.5">
              <div className="w-1.5 h-1.5 mt-1.5 flex-shrink-0 bg-gray-300 dark:bg-gray-600" />
              <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{d}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Competitive advantage callout */}
      <div className="p-5 border-l-4" style={{ borderLeftColor: palette.primary, backgroundColor: `${palette.primary}08` }}>
        <p className="font-semibold text-gray-900 dark:text-white text-sm mb-2">¿Por qué esto te da ventaja sobre tu competencia?</p>
        <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
          Mientras otros negocios de {industry.name.toLowerCase()} pierden clientes por responder tarde, olvidar seguimientos
          o no hacer post-venta, tu sistema trabaja solo: 24/7, sin errores, sin sueldos extra.
          Cada cliente que se olvida de dar seguimiento es una venta que se va con la competencia.
        </p>
      </div>
    </div>
  );
}

// ============================================
// STAGE 4 — INTELIGENCIA ARTIFICIAL
// ============================================

export function Stage4Content({ palette, industry, style }: SectionProps) {
  return (
    <div className="space-y-12">
      {/* AI Chat + Smart Search */}
      <div className="grid md:grid-cols-2 gap-8">
        {/* Chat */}
        <div className="bg-white dark:bg-[#1E1E1E] shadow-sm border border-gray-100 dark:border-white/10 overflow-hidden rounded-[20px]">
          <div className="p-4 text-white font-medium flex items-center gap-2" style={{ backgroundColor: palette.primary }}>
            <span>💬</span> Asistente IA de {dn('')}
          </div>
          <div className="p-4 space-y-3 text-sm bg-gray-50 dark:bg-[#161616] min-h-[200px]">
            <div className="bg-white dark:bg-[#1E1E1E] p-3 max-w-[80%] shadow-sm dark:text-gray-200">Hola, ¿en qué puedo ayudarte?</div>
            <div className="p-3 ml-auto max-w-[80%] text-white" style={{ backgroundColor: palette.primary }}>
              ¿Tienen {industry.services[0]}?
            </div>
            <div className="bg-white dark:bg-[#1E1E1E] p-3 max-w-[85%] shadow-sm dark:text-gray-200">
              ¡Sí! Ofrecemos {industry.services[0]} y {industry.services[1]}. ¿Te gustaría más información o reservar?
            </div>
            <div className="p-3 ml-auto max-w-[70%] text-white" style={{ backgroundColor: palette.primary }}>
              ¿Cuánto cuesta?
            </div>
            <div className="bg-white dark:bg-[#1E1E1E] p-3 max-w-[85%] shadow-sm dark:text-gray-200">
              Desde S/ 50. Te puedo agendar una cita o enviarte más detalles por WhatsApp. ¿Qué prefieres?
            </div>
          </div>
          <div className="p-3 border-t border-gray-100 dark:border-white/10 bg-white dark:bg-[#1E1E1E]">
            <div className="bg-gray-50 dark:bg-[#161616] px-4 py-2.5 text-sm text-gray-400 flex items-center justify-between">
              Escribe tu pregunta...
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke={palette.primary} strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
              </svg>
            </div>
          </div>
        </div>

        {/* Smart Search */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-[#1E1E1E] shadow-sm border border-gray-100 dark:border-white/10 overflow-hidden rounded-[20px]">
            <div className="flex items-center gap-3 px-4 py-3 border-b border-gray-100 dark:border-white/10">
              <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <span className="text-sm text-gray-800 dark:text-gray-200">pastillas de fren...</span>
            </div>
            <div className="p-3">
              <p className="text-xs text-gray-400 mb-2">Resultados inteligentes:</p>
              {industry.services.slice(0, 3).map((svc, i) => (
                <div key={i} className="flex items-center gap-3 p-2 hover:bg-gray-50 dark:hover:bg-white/5 cursor-pointer">
                  <div className="w-8 h-8 flex-shrink-0" style={{ backgroundColor: `${palette.primary}15` }} />
                  <div>
                    <p className="text-sm font-medium dark:text-white">{svc}</p>
                    <p className="text-xs text-gray-400">Disponible</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recommendations */}
          <div className="bg-white dark:bg-[#1E1E1E] p-5 shadow-sm border border-gray-100 dark:border-white/10 rounded-[20px]">
            <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">✨ También te puede interesar</p>
            <div className="grid grid-cols-3 gap-3">
              {industry.services.slice(1, 4).map((svc, i) => (
                <div key={i} className="overflow-hidden border border-gray-100 dark:border-white/10">
                  <div className="h-16" style={{ backgroundColor: `${palette.primary}${10 + i * 5}` }} />
                  <p className="p-2 text-xs font-medium truncate dark:text-white">{svc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================
// STAGE 5 — ANALÍTICA
// ============================================

export function Stage5Content({ palette, style }: SectionProps) {
  const kpis = [
    { label: 'Ventas del mes', value: 'S/ 12,450', change: '+18%', up: true },
    { label: 'Pedidos', value: '84', change: '+12%', up: true },
    { label: 'Nuevos clientes', value: '23', change: '+5%', up: true },
    { label: 'Ticket promedio', value: 'S/ 148', change: '-3%', up: false },
  ];

  const topProducts = [
    { name: 'Producto A', sales: 34, pct: 100 },
    { name: 'Producto B', sales: 28, pct: 82 },
    { name: 'Producto C', sales: 19, pct: 56 },
    { name: 'Producto D', sales: 12, pct: 35 },
  ];

  return (
    <div className="space-y-8">
      {/* KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {kpis.map((k, i) => (
          <div key={i} className="bg-white dark:bg-[#1E1E1E] p-5 shadow-sm rounded-[20px]">
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">{k.label}</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{k.value}</p>
            <p className={`text-xs mt-1 font-medium ${k.up ? 'text-green-600' : 'text-red-500'}`}>{k.change} vs. mes anterior</p>
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Chart */}
        <div className="bg-white dark:bg-[#1E1E1E] p-6 shadow-sm md:col-span-2 rounded-[20px]">
          <div className="flex items-center justify-between mb-4">
            <p className="font-medium text-gray-900 dark:text-white">Ventas por semana</p>
            <span className="text-xs text-gray-400">Últimos 30 días</span>
          </div>
          <div className="h-40 flex items-end gap-2">
            {[40, 65, 50, 80, 55, 90, 70, 85, 60, 95, 75, 100].map((h, i) => (
              <div key={i} className="flex-1" style={{ height: `${h}%`, backgroundColor: i === 11 ? palette.primary : `${palette.primary}30` }} />
            ))}
          </div>
          <div className="flex justify-between mt-2">
            <span className="text-[10px] text-gray-400">Sem 1</span>
            <span className="text-[10px] text-gray-400">Sem 12</span>
          </div>
        </div>

        {/* Top products */}
        <div className="bg-white dark:bg-[#1E1E1E] p-6 shadow-sm rounded-[20px]">
          <p className="font-medium text-gray-900 dark:text-white mb-4">Más vendidos</p>
          <div className="space-y-4">
            {topProducts.map((p, i) => (
              <div key={i}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-700 dark:text-gray-300">{p.name}</span>
                  <span className="text-gray-500 dark:text-gray-400">{p.sales} uds</span>
                </div>
                <div className="h-2 bg-gray-100 dark:bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: `${p.pct}%`, backgroundColor: palette.primary }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================
// FLOATING CHAT OVERLAY (Stage 4)
// ============================================

export function ChatBubble({ palette, style }: { palette: ColorPalette; style: StyleConfig }) {
  return (
    <div className="fixed bottom-6 right-6 z-50">
      <div className={`w-14 h-14 ${c(style)} shadow-lg flex items-center justify-center text-white text-xl cursor-pointer hover:scale-110 transition-transform`}
           style={{ backgroundColor: palette.primary }}>
        💬
      </div>
    </div>
  );
}
