import React from 'react';
import { Play, Info, Plus, Check, Star } from 'lucide-react';
import type { Dorama } from '../types';

interface HeroBannerProps {
  dorama: Dorama;
  onPlayEpisode1: (dorama: Dorama) => void;
  onOpenDetails: (dorama: Dorama) => void;
  isFavorite: boolean;
  onToggleFavorite: (doramaId: string) => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  dorama,
  onPlayEpisode1,
  onOpenDetails,
  isFavorite,
  onToggleFavorite,
}) => {
  return (
    <div className="relative w-full h-[54vh] sm:h-[70vh] min-h-[430px] sm:min-h-[520px] max-h-[720px] overflow-hidden select-none">
      
      {/* Background Banner Image */}
      <img
        src={dorama.bannerUrl}
        alt={dorama.title}
        className="absolute inset-0 w-full h-full object-cover object-top filter brightness-[0.75] scale-105 transition-transform duration-1000 ease-out"
      />

      {/* Gradients to blend smoothly into dark UI */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#090a0f] via-[#090a0f]/40 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#090a0f] via-[#090a0f]/70 to-transparent sm:w-2/3" />

      {/* Content Info Container */}
      <div className="relative max-w-7xl mx-auto h-full px-3.5 sm:px-6 lg:px-8 flex flex-col justify-end pb-8 sm:pb-14">
        <div className="max-w-2xl space-y-2 sm:space-y-3.5">
          
          {/* Badges */}
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-[10px] sm:text-xs font-semibold">
            <span className="px-1.5 py-0.5 rounded bg-rose-600 text-white font-black tracking-wider uppercase text-[9px] sm:text-[10px]">
              Top 1 Hoje
            </span>
            <span className="px-1.5 py-0.5 rounded bg-white/10 text-slate-200 border border-white/10">
              {dorama.country}
            </span>
            <span className="flex items-center gap-1 text-emerald-400 font-bold">
              <Star className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-emerald-400 text-emerald-400" />
              {dorama.matchScore}% relevante
            </span>
            <span className="px-1 py-0.5 rounded text-[9px] sm:text-[10px] bg-slate-800 text-slate-300 font-bold border border-slate-700">
              {dorama.ageRating}
            </span>
            <span className="text-slate-400 text-[10px] sm:text-xs">
              {dorama.episodesCount} Episódios
            </span>
          </div>

          {/* Dorama Title */}
          <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight drop-shadow-md line-clamp-2">
            {dorama.title}
          </h1>

          <p className="text-[11px] sm:text-sm text-pink-300/90 font-medium italic">
            {dorama.originalTitle}
          </p>

          {/* Synopsis */}
          <p className="text-xs sm:text-sm text-slate-300 line-clamp-2 sm:line-clamp-3 leading-relaxed max-w-xl">
            {dorama.synopsis}
          </p>

          {/* Genres Tags */}
          <div className="flex flex-wrap gap-1.5 pt-0.5">
            {dorama.genres.slice(0, 3).map((genre) => (
              <span key={genre} className="text-[10px] sm:text-[11px] text-slate-400 font-medium">
                • {genre}
              </span>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 sm:gap-3 pt-2 sm:pt-3">
            <button
              onClick={() => onPlayEpisode1(dorama)}
              className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-3.5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-white text-slate-950 font-bold text-xs sm:text-sm shadow-xl hover:bg-slate-200 hover:scale-105 active:scale-95 transition-all truncate"
            >
              <Play className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-slate-950 shrink-0" />
              <span className="truncate">Assistir Ep. 1</span>
            </button>

            <button
              onClick={() => onOpenDetails(dorama)}
              className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-3 sm:px-5 py-2.5 sm:py-3 rounded-full bg-white/15 backdrop-blur-md text-white font-semibold text-xs sm:text-sm hover:bg-white/25 active:scale-95 transition-all border border-white/10 truncate"
            >
              <Info className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span className="truncate">Detalhes</span>
            </button>

            <button
              onClick={() => onToggleFavorite(dorama.id)}
              className={`p-2.5 sm:p-3 rounded-full backdrop-blur-md border shrink-0 transition-all ${
                isFavorite
                  ? 'bg-pink-600/30 border-pink-500 text-pink-400'
                  : 'bg-white/10 border-white/10 text-white hover:bg-white/20'
              }`}
              title={isFavorite ? 'Remover da Minha Lista' : 'Adicionar à Minha Lista'}
            >
              {isFavorite ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
