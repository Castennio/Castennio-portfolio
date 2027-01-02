'use client';

interface CompanyInputProps {
  value: string;
  onChange: (value: string) => void;
}

export default function CompanyInput({ value, onChange }: CompanyInputProps) {
  return (
    <div>
      <div className="flex items-center gap-2.5 mb-4 sm:mb-5">
        <span className="flex items-center justify-center w-6 h-6 rounded-full bg-brand text-[11px] font-bold text-black">3</span>
        <div>
          <h2 className="text-sm sm:text-[15px] font-semibold text-white">Nombre de tu empresa</h2>
          <p className="text-xs text-white/40">Aparecerá en el diseño</p>
        </div>
      </div>

      <div className="relative">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Ej: Mi Restaurante"
          maxLength={40}
          className="
            w-full px-3.5 sm:px-4 py-3 rounded-xl border border-white/15 bg-white/10
            text-white text-sm placeholder:text-white/30
            focus:outline-none focus:border-brand focus:ring-2 focus:ring-brand/10
            transition-all duration-200
          "
        />
        <div className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 text-[10px] sm:text-xs text-white/25">
          {value.length}/40
        </div>
      </div>

      {value.length > 0 && (
        <p className="mt-2.5 text-xs text-white/50 flex items-center gap-1.5">
          <svg className="w-3.5 h-3.5 text-green-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          <span className="truncate">Se mostrará como: <span className="font-medium text-white">{value}</span></span>
        </p>
      )}
    </div>
  );
}
