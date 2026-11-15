import React from 'react';
import { Play, Plus, Check, Star } from 'lucide-react';
import type { Dorama } from '../types';

interface DoramaCardProps {
  dorama: Dorama;
  onSelect: (dorama: Dorama) => void;
  onQuickPlay: (dorama: Dorama) => void;
  isFavorite: boolean;
  onToggleFavorite: (doramaId: string) => void;
}

export const DoramaCard: React.FC<DoramaCardProps> = ({
  dorama,
  onSelect,
  onQuickPlay,
  isFavorite,
  onToggleFavorite,
}) => {
  return (
    <div className="relative group shrink-0 w-28 sm:w-36 md:w-44 lg:w-48 transition-all duration-300">
      
      {/* Poster Image Container */}
      <div 
        onClick={() => onSelect(dorama)}
        className="relative aspect-[2/3] w-full rounded-xl overflow-hidden bg-slate-900 cursor-pointer shadow-lg group-hover:shadow-pink-500/20 group-hover:scale-[1.03] transition-all duration-300 border border-white/5 group-hover:border-pink-500/30"
      >
        <img
          src={dorama.posterUrl}
          alt={dorama.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#090a0f] via-transparent to-transparent opacity-85 group-hover:opacity-60 transition-opacity" />

        {/* Top Badges */}
        <div className="absolute top-1.5 left-1.5 sm:top-2 sm:left-2 flex flex-col gap-0.5 sm:gap-1 items-start">
          <span className="px-1 sm:px-1.5 py-0.5 rounded text-[8px] sm:text-[9px] font-black uppercase tracking-wider bg-pink-600 text-white shadow">
            {dorama.country === 'Coreia do Sul' ? 'K-DRAMA' : dorama.country === 'China' ? 'C-DRAMA' : 'J-DRAMA'}
          </span>
          {dorama.isDubbed && (
            <span className="px-1 sm:px-1.5 py-0.5 rounded text-[8px] sm:text-[9px] font-bold bg-purple-900/90 text-purple-200 border border-purple-500/30">
              DUBLADO
            </span>
          )}
        </div>

        {/* Quick Play Floating Button (on hover/tap) */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onQuickPlay(dorama);
            }}
            className="w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-pink-600 text-white flex items-center justify-center shadow-xl shadow-pink-600/50 hover:scale-110 active:scale-95 transition-all"
            title="Assistir agora"
          >
            <Play className="w-4 h-4 sm:w-5 sm:h-5 fill-white ml-0.5" />
          </button>
        </div>

        {/* Bottom Quick Info */}
        <div className="absolute bottom-1.5 left-1.5 right-1.5 sm:bottom-2 sm:left-2 sm:right-2 flex items-center justify-between text-[10px] sm:text-[11px]">
          <span className="text-emerald-400 font-bold flex items-center gap-0.5">
            <Star className="w-2.5 h-2.5 sm:w-3 sm:h-3 fill-emerald-400" />
            {dorama.matchScore}%
          </span>
          <span className="text-slate-300 font-medium">
            {dorama.episodesCount} eps
          </span>
        </div>
      </div>

      {/* Title & Actions below Card */}
      <div className="mt-1.5 sm:mt-2 flex items-start justify-between gap-1">
        <div 
          onClick={() => onSelect(dorama)}
          className="cursor-pointer overflow-hidden flex-1"
        >
          <h3 className="text-[11px] sm:text-xs md:text-sm font-bold text-white group-hover:text-pink-400 transition-colors truncate">
            {dorama.title}
          </h3>
          <p className="text-[9px] sm:text-[10px] text-slate-400 truncate">
            {dorama.genres.slice(0, 2).join(' • ')}
          </p>
        </div>

        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(dorama.id);
          }}
          className="p-1 text-slate-400 hover:text-white shrink-0 transition-colors"
          title={isFavorite ? 'Remover da Minha Lista' : 'Salvar na Minha Lista'}
        >
          {isFavorite ? (
            <Check className="w-3.5 h-3.5 text-pink-400" />
          ) : (
            <Plus className="w-3.5 h-3.5" />
          )}
        </button>
      </div>
    </div>
  );
};
