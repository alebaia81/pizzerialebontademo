import React from 'react';

interface LogoProps {
  variant?: 'light' | 'dark';
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ variant = 'light', className = '' }) => {
  const isDark = variant === 'dark';

  return (
    <div
      className={`inline-flex items-center gap-3 sm:gap-3.5 h-12 lg:h-14 select-none shrink-0 ${className}`}
    >
      {/* Emblema Circolare Artigianale SVG: Forno a Legna, Fiamma & Spighe di Grano */}
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="h-11 w-11 sm:h-12 sm:w-12 lg:h-14 lg:w-14 shrink-0 transition-transform duration-200 group-hover:scale-105"
      >
        {/* Medaglione di fondo caldo pergamena */}
        <circle cx="32" cy="32" r="30" fill="#FAF8F5" stroke="#8C6239" strokeWidth="2.2" />
        {/* Anello interno verde oliva tratteggiato/continuo */}
        <circle
          cx="32"
          cy="32"
          r="26.2"
          stroke="#4A5D23"
          strokeWidth="1.2"
          strokeDasharray="3 2"
        />

        {/* Piccola stella artigianale superiore */}
        <circle cx="32" cy="11.5" r="1.4" fill="#C83E2B" />

        {/* Spiga di grano stilizzata sinistra (#4A5D23) */}
        <path
          d="M15.5 41C13.5 34.5 14.5 26.5 19.5 20.5"
          stroke="#4A5D23"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <ellipse cx="14.5" cy="35" rx="1.6" ry="2.8" transform="rotate(-28 14.5 35)" fill="#4A5D23" />
        <ellipse cx="15.2" cy="29.5" rx="1.6" ry="2.8" transform="rotate(-18 15.2 29.5)" fill="#4A5D23" />
        <ellipse cx="17.2" cy="24.2" rx="1.5" ry="2.6" transform="rotate(-8 17.2 24.2)" fill="#4A5D23" />

        {/* Spiga di grano stilizzata destra (#4A5D23) */}
        <path
          d="M48.5 41C50.5 34.5 49.5 26.5 44.5 20.5"
          stroke="#4A5D23"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <ellipse cx="49.5" cy="35" rx="1.6" ry="2.8" transform="rotate(28 49.5 35)" fill="#4A5D23" />
        <ellipse cx="48.8" cy="29.5" rx="1.6" ry="2.8" transform="rotate(18 48.8 29.5)" fill="#4A5D23" />
        <ellipse cx="46.8" cy="24.2" rx="1.5" ry="2.6" transform="rotate(8 46.8 24.2)" fill="#4A5D23" />

        {/* Cupola / Arco del Forno a Legna in mattoni (#8C6239) */}
        <path
          d="M20 43V33C20 26.3726 25.3726 21 32 21C38.6274 21 44 26.3726 44 33V43"
          stroke="#8C6239"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        {/* Accenni di conci in mattoni sull'arco */}
        <path
          d="M24 24.5L25.5 26.5M32 21V23.5M40 24.5L38.5 26.5"
          stroke="#8C6239"
          strokeWidth="1.4"
          strokeLinecap="round"
        />

        {/* Fiamma viva del forno a legna al centro (#C83E2B) */}
        <path
          d="M32 26.5C32 26.5 26.5 32.2 26.5 36.8C26.5 39.9 28.95 42.3 32 42.3C35.05 42.3 37.5 39.9 37.5 36.8C37.5 34.2 35.8 31.8 34.7 30.5C34.5 32.2 33.4 33.2 32.6 33.6C33.3 31.3 33.1 28.6 32 26.5Z"
          fill="#C83E2B"
        />
        {/* Cuore caldo della fiamma */}
        <path
          d="M32 33.8C32 33.8 29.5 36.2 29.5 38.3C29.5 39.7 30.6 40.8 32 40.8C33.4 40.8 34.5 39.7 34.5 38.3C34.5 36.2 32 33.8 32 33.8Z"
          fill="#FAF8F5"
        />

        {/* Soglia / Piano in pietra del forno e pala stilizzata */}
        <line
          x1="17.5"
          y1="43.5"
          x2="46.5"
          y2="43.5"
          stroke="#8C6239"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <line
          x1="23"
          y1="47.5"
          x2="41"
          y2="47.5"
          stroke="#4A5D23"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>

      {/* Scritte Tipografiche Nitide: BAR PIZZERIA • FORNO A LEGNA + Le Bontà */}
      <div className="flex flex-col justify-center whitespace-nowrap">
        <span
          className={`text-[10px] sm:text-[11px] uppercase tracking-[0.16em] font-bold leading-tight ${
            isDark ? 'text-[#E5D5C3]' : 'text-[#8C6239]'
          }`}
        >
          BAR PIZZERIA <span className="text-[#C83E2B]">•</span> FORNO A LEGNA
        </span>

        <div className="flex items-baseline gap-2">
          <span
            className={`font-serif font-bold text-2xl sm:text-[1.75rem] lg:text-[2rem] leading-none tracking-tight ${
              isDark ? 'text-[#FAF8F5]' : 'text-[#4A5D23]'
            }`}
          >
            Le Bontà
          </span>
          <span
            className={`hidden sm:inline-block text-[10px] italic font-serif tracking-wide ${
              isDark ? 'text-[#FAF8F5]/75' : 'text-[#8C6239]'
            }`}
          >
            Caorso
          </span>
        </div>
      </div>
    </div>
  );
};
