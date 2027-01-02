'use client';

import { useState, useRef } from 'react';
import type { ColorPalette, StyleConfig } from '@/types/preview';

interface CreditCard3DProps {
  palette: ColorPalette;
  style: StyleConfig;
}

function borderRadius(style: StyleConfig) {
  return { none: '', sm: 'rounded-lg', md: 'rounded-xl', lg: 'rounded-2xl', full: 'rounded-3xl' }[style.borderRadius];
}

export default function CreditCard3D({ palette, style }: CreditCard3DProps) {
  const [flipped, setFlipped] = useState(false);
  const [cardNumber, setCardNumber] = useState('');
  const [cardName, setCardName] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);

  const cr = borderRadius(style);

  const formatCardNumber = (v: string) => {
    const digits = v.replace(/\D/g, '').slice(0, 16);
    return digits.replace(/(.{4})/g, '$1 ').trim();
  };

  const formatExpiry = (v: string) => {
    const digits = v.replace(/\D/g, '').slice(0, 4);
    if (digits.length > 2) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
    return digits;
  };

  const displayNumber = cardNumber
    ? cardNumber.padEnd(16, '•').replace(/(.{4})/g, '$1 ').trim()
    : '•••• •••• •••• ••••';

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientY - rect.top - rect.height / 2) / 12;
    const y = -(e.clientX - rect.left - rect.width / 2) / 12;
    setTilt({ x: Math.max(-15, Math.min(15, x)), y: Math.max(-15, Math.min(15, y)) });
  };

  const handleMouseLeave = () => setTilt({ x: 0, y: 0 });

  return (
    <div className="space-y-5">
      {/* 3D Card */}
      <div
        ref={cardRef}
        className="mx-auto w-full max-w-[380px] aspect-[1.586/1] cursor-pointer"
        style={{ perspective: '1000px' }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={() => setFlipped(f => !f)}
      >
        <div
          className="relative w-full h-full transition-transform duration-300"
          style={{
            transformStyle: 'preserve-3d',
            transform: `rotateY(${flipped ? 180 : 0}deg) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          }}
        >
          {/* Front */}
          <div
            className={`absolute inset-0 ${cr} p-5 sm:p-6 flex flex-col justify-between text-white overflow-hidden shadow-2xl`}
            style={{
              backfaceVisibility: 'hidden',
              background: `linear-gradient(135deg, ${palette.primary}, ${palette.primaryDark})`,
            }}
          >
            <div className="absolute inset-0 opacity-10" style={{
              backgroundImage: 'radial-gradient(circle at 20% 80%, white 0%, transparent 50%), radial-gradient(circle at 80% 20%, white 0%, transparent 50%)',
            }} />
            <div className="flex items-center justify-between relative z-10">
              {/* Chip */}
              <div className="w-10 h-7 sm:w-12 sm:h-8 rounded-md bg-gradient-to-br from-yellow-300 to-yellow-500 shadow-inner flex items-center justify-center">
                <div className="w-6 h-4 sm:w-7 sm:h-5 rounded-sm border border-yellow-600/40 bg-gradient-to-br from-yellow-200/50 to-yellow-400/50" />
              </div>
              {/* Contactless */}
              <svg className="w-6 h-6 sm:w-8 sm:h-8 opacity-60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M8.5 16.5a5 5 0 010-9" strokeLinecap="round" />
                <path d="M5 19a9 9 0 010-14" strokeLinecap="round" />
                <path d="M12 14a2 2 0 010-4" strokeLinecap="round" />
              </svg>
            </div>
            <div className="relative z-10 space-y-3">
              <p className="text-lg sm:text-xl font-mono tracking-[0.18em]">{displayNumber}</p>
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-[9px] uppercase tracking-wider opacity-60">Titular</p>
                  <p className="text-xs sm:text-sm font-medium tracking-wide uppercase">{cardName || 'NOMBRE COMPLETO'}</p>
                </div>
                <div className="text-right">
                  <p className="text-[9px] uppercase tracking-wider opacity-60">Vence</p>
                  <p className="text-xs sm:text-sm font-mono">{expiry ? formatExpiry(expiry) : 'MM/AA'}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Back */}
          <div
            className={`absolute inset-0 ${cr} flex flex-col justify-between overflow-hidden shadow-2xl`}
            style={{
              backfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
              background: `linear-gradient(135deg, ${palette.primaryDark}, ${palette.primary})`,
            }}
          >
            {/* Magnetic stripe */}
            <div className="w-full h-10 sm:h-12 bg-gray-900 mt-5" />
            {/* CVV area */}
            <div className="px-5 sm:px-6 flex-1 flex flex-col justify-center gap-2">
              <div className="flex items-center justify-end gap-3">
                <p className="text-[9px] uppercase tracking-wider text-white/60">CVV</p>
                <div className="bg-white/90 rounded px-3 py-1.5 min-w-[60px] text-right">
                  <p className="text-sm font-mono text-gray-900 tracking-widest">{cvv ? cvv.replace(/./g, '•') : '•••'}</p>
                </div>
              </div>
            </div>
            <div className="px-5 sm:px-6 pb-4">
              <p className="text-[8px] text-white/30 leading-relaxed">Esta tarjeta es propiedad del banco emisor. Su uso no autorizado constituye un delito.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Input Fields */}
      <div className="grid grid-cols-2 gap-3 max-w-[380px] mx-auto">
        <div className="col-span-2">
          <label className="text-[10px] uppercase tracking-wider text-gray-400 mb-1 block">Número de tarjeta</label>
          <input
            type="text"
            value={formatCardNumber(cardNumber)}
            onChange={e => setCardNumber(e.target.value.replace(/\D/g, '').slice(0, 16))}
            onFocus={() => setFlipped(false)}
            placeholder="0000 0000 0000 0000"
            className={`w-full px-3 py-2.5 ${cr} border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 text-sm text-gray-900 dark:text-white placeholder:text-gray-300 dark:placeholder:text-white/20 font-mono focus:outline-none focus:ring-2 transition-all`}
            style={{ focusRingColor: palette.primary } as never}
          />
        </div>
        <div className="col-span-2">
          <label className="text-[10px] uppercase tracking-wider text-gray-400 mb-1 block">Titular</label>
          <input
            type="text"
            value={cardName}
            onChange={e => setCardName(e.target.value.slice(0, 30))}
            onFocus={() => setFlipped(false)}
            placeholder="Nombre completo"
            className={`w-full px-3 py-2.5 ${cr} border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 text-sm text-gray-900 dark:text-white placeholder:text-gray-300 dark:placeholder:text-white/20 uppercase focus:outline-none focus:ring-2 transition-all`}
          />
        </div>
        <div>
          <label className="text-[10px] uppercase tracking-wider text-gray-400 mb-1 block">Vencimiento</label>
          <input
            type="text"
            value={formatExpiry(expiry)}
            onChange={e => setExpiry(e.target.value.replace(/\D/g, '').slice(0, 4))}
            onFocus={() => setFlipped(false)}
            placeholder="MM/AA"
            className={`w-full px-3 py-2.5 ${cr} border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 text-sm text-gray-900 dark:text-white placeholder:text-gray-300 dark:placeholder:text-white/20 font-mono focus:outline-none focus:ring-2 transition-all`}
          />
        </div>
        <div>
          <label className="text-[10px] uppercase tracking-wider text-gray-400 mb-1 block">CVV</label>
          <input
            type="text"
            value={cvv}
            onChange={e => setCvv(e.target.value.replace(/\D/g, '').slice(0, 4))}
            onFocus={() => setFlipped(true)}
            onBlur={() => setFlipped(false)}
            placeholder="•••"
            className={`w-full px-3 py-2.5 ${cr} border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 text-sm text-gray-900 dark:text-white placeholder:text-gray-300 dark:placeholder:text-white/20 font-mono focus:outline-none focus:ring-2 transition-all`}
          />
        </div>
      </div>
    </div>
  );
}
