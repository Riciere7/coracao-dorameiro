import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { Dorama } from '../types';
import { DoramaCard } from './DoramaCard';

interface DoramaRowProps {
  title: string;
  subtitle?: string;
  doramas: Dorama[];
  onSelect: (dorama: Dorama) => void;
  onQuickPlay: (dorama: Dorama) => void;
  favorites: string[];
  onToggleFavorite: (doramaId: string) => void;
}

export const DoramaRow: React.FC<DoramaRowProps> = ({
  title,
  subtitle,
  doramas,
  onSelect,
  onQuickPlay,
  favorites,
  onToggleFavorite,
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

  if (doramas.length === 0) return null;

  return (
    <div className="relative py-3 sm:py-6 px-3.5 sm:px-6 lg:px-8 group/row">
      {/* Row Header */}
      <div className="flex items-baseline justify-between mb-2 sm:mb-3">
        <div>
          <h2 className="text-base sm:text-xl font-bold text-white tracking-tight flex items-center gap-1.5 sm:gap-2">
            {title}
          </h2>
          {subtitle && (
            <p className="text-[11px] sm:text-xs text-slate-400 font-normal">{subtitle}</p>
          )}
        </div>
      </div>

      {/* Navigation Arrow Left (Desktop) */}
      <button
        onClick={() => scroll('left')}
        className="hidden md:flex absolute left-2 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-slate-950/80 backdrop-blur-md border border-white/10 text-white items-center justify-center opacity-0 group-hover/row:opacity-100 hover:scale-110 active:scale-95 transition-all shadow-xl"
        aria-label="Rolar para esquerda"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      {/* Horizontal Scroll Cards List */}
      <div
        ref={rowRef}
        className="flex items-start gap-2.5 sm:gap-4 overflow-x-auto no-scrollbar scroll-smooth pb-2 pt-1"
      >
        {doramas.map((dorama) => (
          <DoramaCard
            key={dorama.id}
            dorama={dorama}
            onSelect={onSelect}
            onQuickPlay={onQuickPlay}
            isFavorite={favorites.includes(dorama.id)}
            onToggleFavorite={onToggleFavorite}
          />
        ))}
      </div>

      {/* Navigation Arrow Right (Desktop) */}
      <button
        onClick={() => scroll('right')}
        className="hidden md:flex absolute right-2 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-slate-950/80 backdrop-blur-md border border-white/10 text-white items-center justify-center opacity-0 group-hover/row:opacity-100 hover:scale-110 active:scale-95 transition-all shadow-xl"
        aria-label="Rolar para direita"
      >
        <ChevronRight className="w-6 h-6" />
      </button>
    </div>
  );
};
