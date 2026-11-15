import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import type { Dorama } from '../types';

interface Top10RowProps {
  doramas: Dorama[];
  onSelect: (dorama: Dorama) => void;
  onQuickPlay?: (dorama: Dorama) => void;
}

export const Top10Row: React.FC<Top10RowProps> = ({
  doramas,
  onSelect,
}) => {
  const rowRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (rowRef.current) {
      const { scrollLeft, clientWidth } = rowRef.current;
      const scrollAmount = clientWidth * 0.75;
      rowRef.current.scrollTo({
        left: direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  const topDoramas = [...doramas]
    .filter((d) => d.top10Rank !== undefined)
    .sort((a, b) => (a.top10Rank || 99) - (b.top10Rank || 99))
    .slice(0, 10);

  if (topDoramas.length === 0) return null;

  return (
    <div className="relative py-3 sm:py-6 px-3.5 sm:px-6 lg:px-8 group/top10">
      <div className="mb-2 sm:mb-3">
        <h2 className="text-base sm:text-xl font-bold text-white tracking-tight flex items-center gap-1.5 sm:gap-2">
          <span className="text-pink-500">Top 10</span> Doramas Mais Assistidos no Brasil
        </h2>
        <p className="text-[11px] sm:text-xs text-slate-400">Atualizado hoje com os títulos mais populares</p>
      </div>

      {/* Nav Left */}
      <button
        onClick={() => scroll('left')}
        className="hidden md:flex absolute left-2 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-slate-950/80 backdrop-blur-md border border-white/10 text-white items-center justify-center opacity-0 group-hover/top10:opacity-100 hover:scale-110 active:scale-95 transition-all shadow-xl"
        aria-label="Rolar para esquerda"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      {/* Cards with big numbers */}
      <div
        ref={rowRef}
        className="flex items-center gap-3 sm:gap-6 overflow-x-auto no-scrollbar scroll-smooth pb-3 pt-1"
      >
        {topDoramas.map((dorama, idx) => {
          const rank = idx + 1;
          return (
            <div
              key={dorama.id}
              onClick={() => onSelect(dorama)}
              className="flex items-center shrink-0 cursor-pointer group"
            >
              {/* Big Typographic Rank Number */}
              <span className="text-5xl sm:text-7xl md:text-9xl font-black tracking-tighter text-transparent select-none -mr-3 sm:-mr-5 z-10 font-sans leading-none"
                style={{
                  WebkitTextStroke: '2.5px rgba(255, 255, 255, 0.45)',
                }}
              >
                {rank}
              </span>

              {/* Poster Card */}
              <div className="relative aspect-[2/3] w-24 sm:w-36 md:w-44 rounded-xl overflow-hidden bg-slate-900 shadow-xl group-hover:scale-105 group-hover:shadow-pink-500/30 transition-all duration-300 border border-white/5">
                <img
                  src={dorama.posterUrl}
                  alt={dorama.title}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#090a0f] via-transparent to-transparent opacity-85" />
                <div className="absolute bottom-1.5 left-1.5 right-1.5 sm:bottom-2 sm:left-2 sm:right-2 text-left">
                  <p className="text-[11px] sm:text-xs font-bold text-white truncate">{dorama.title}</p>
                  <span className="text-[9px] sm:text-[10px] text-emerald-400 font-bold flex items-center gap-0.5">
                    <Star className="w-2.5 h-2.5 sm:w-3 sm:h-3 fill-emerald-400" />
                    {dorama.matchScore}%
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Nav Right */}
      <button
        onClick={() => scroll('right')}
        className="hidden md:flex absolute right-2 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-slate-950/80 backdrop-blur-md border border-white/10 text-white items-center justify-center opacity-0 group-hover/top10:opacity-100 hover:scale-110 active:scale-95 transition-all shadow-xl"
        aria-label="Rolar para direita"
      >
        <ChevronRight className="w-6 h-6" />
      </button>
    </div>
  );
};
