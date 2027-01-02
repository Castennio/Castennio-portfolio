'use client';

import { useState, useEffect } from 'react';
import { generatePalette, COLOR_PRESETS, getReadableTextColor } from '@/lib/colors';
import type { ColorPalette } from '@/types/preview';

interface ColorPickerProps {
  value: string;
  onChange: (color: string) => void;
  palette: ColorPalette | null;
  onPaletteChange: (palette: ColorPalette) => void;
}

export default function ColorPicker({
  value,
  onChange,
  palette,
  onPaletteChange,
}: ColorPickerProps) {
  const [customColor, setCustomColor] = useState(value || '#3B82F6');

  useEffect(() => {
    if (value) {
      const newPalette = generatePalette(value);
      onPaletteChange(newPalette);
    }
  }, [value, onPaletteChange]);

  const handlePresetSelect = (hex: string) => {
    setCustomColor(hex);
    onChange(hex);
  };

  const handleCustomColorChange = (hex: string) => {
    setCustomColor(hex);
    onChange(hex);
  };

  return (
    <div>
      <div className="flex items-center gap-2.5 mb-4 sm:mb-5">
        <span className="flex items-center justify-center w-6 h-6 rounded-full bg-brand text-[11px] font-bold text-black">4</span>
        <div>
          <h2 className="text-sm sm:text-[15px] font-semibold text-white">Color principal</h2>
          <p className="text-xs text-white/40">Paleta armónica automática</p>
        </div>
      </div>

      <div className="space-y-3">
        <p className="text-xs font-medium text-white/50">Colores sugeridos</p>
        <div className="flex flex-wrap gap-1.5 sm:gap-2">
          {COLOR_PRESETS.map((preset) => (
            <button
              key={preset.hex}
              onClick={() => handlePresetSelect(preset.hex)}
              className={`
                w-8 h-8 sm:w-9 sm:h-9 rounded-lg transition-all duration-200 relative shadow-sm
                ${value === preset.hex
                  ? 'ring-2 ring-offset-2 ring-brand ring-offset-gray-950 scale-110'
                  : 'hover:scale-105 hover:shadow-md'
                }
              `}
              style={{ backgroundColor: preset.hex }}
              title={preset.name}
            >
              {value === preset.hex && (
                <svg
                  className="w-4 h-4 absolute inset-0 m-auto"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke={getReadableTextColor(preset.hex)}
                  strokeWidth={2.5}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-3 space-y-2">
        <p className="text-xs font-medium text-white/50">O elige tu propio color</p>
        <div className="flex items-center gap-2.5">
          <input
            type="color"
            value={customColor}
            onChange={(e) => handleCustomColorChange(e.target.value)}
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-lg cursor-pointer border border-white/15"
          />
          <input
            type="text"
            value={customColor.toUpperCase()}
            onChange={(e) => {
              const val = e.target.value;
              if (/^#[0-9A-Fa-f]{0,6}$/.test(val)) {
                setCustomColor(val);
                if (val.length === 7) {
                  onChange(val);
                }
              }
            }}
            placeholder="#3B82F6"
            className="
              w-24 px-2.5 py-2 rounded-lg border border-white/15 bg-white/10
              text-white text-xs font-mono uppercase
              focus:outline-none focus:border-brand focus:ring-2 focus:ring-brand/10
              transition-all duration-200
            "
          />
        </div>
      </div>

      {palette && (
        <div className="mt-4 pt-3 border-t border-white/10">
          <p className="text-xs font-medium text-white/50 mb-2">Paleta generada</p>
          <div className="grid grid-cols-3 gap-1.5">
            <PaletteColor label="Principal" color={palette.primary} />
            <PaletteColor label="Oscuro" color={palette.primaryDark} />
            <PaletteColor label="Claro" color={palette.primaryLight} />
            <PaletteColor label="Secundario" color={palette.secondary} />
            <PaletteColor label="Acento" color={palette.accent} />
            <PaletteColor label="Texto" color={palette.text} />
          </div>
        </div>
      )}
    </div>
  );
}

function PaletteColor({ label, color }: { label: string; color: string }) {
  return (
    <div className="text-center">
      <div
        className="w-full h-7 sm:h-8 rounded-md mb-1 shadow-sm"
        style={{ backgroundColor: color }}
      />
      <p className="text-[10px] text-white/40">{label}</p>
    </div>
  );
}
