import React, { useState } from 'react';
import { X, Play, Lock, Plus, Check, Star, Sparkles, Globe, Calendar } from 'lucide-react';
import type { Dorama, Episode, UserSubscription } from '../types';

interface DoramaModalProps {
  dorama: Dorama;
  onClose: () => void;
  onPlayEpisode: (dorama: Dorama, episode: Episode) => void;
  subscription: UserSubscription;
  onOpenSubscriptionModal: () => void;
  isFavorite: boolean;
  onToggleFavorite: (doramaId: string) => void;
}

export const DoramaModal: React.FC<DoramaModalProps> = ({
  dorama,
  onClose,
  onPlayEpisode,
  subscription,
  onOpenSubscriptionModal,
  isFavorite,
  onToggleFavorite,
}) => {
  const [activeTab, setActiveTab] = useState<'episodes' | 'details'>('episodes');

  const handleEpisodeClick = (episode: Episode) => {
    if (!episode.isFree && !subscription.isVip) {
      onOpenSubscriptionModal();
      return;
    }
    onPlayEpisode(dorama, episode);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/85 backdrop-blur-md overflow-hidden animate-in fade-in">
      <div 
        className="relative w-full max-w-4xl max-h-[92vh] sm:max-h-[88vh] bg-[#0e1017] rounded-t-3xl sm:rounded-2xl overflow-hidden shadow-2xl border-t sm:border border-white/10 flex flex-col text-left"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-black/70 hover:bg-black text-white flex items-center justify-center backdrop-blur-md transition-colors border border-white/10"
        >
          <X className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>

        {/* Modal Header / Banner */}
        <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full shrink-0 overflow-hidden bg-slate-950">
          <img
            src={dorama.bannerUrl}
            alt={dorama.title}
            className="w-full h-full object-cover filter brightness-[0.8]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0e1017] via-[#0e1017]/40 to-transparent" />

          {/* Quick Actions overlay */}
          <div className="absolute bottom-3 left-3 sm:bottom-4 sm:left-8 right-3 sm:right-4 flex flex-col gap-1 sm:gap-2">
            <span className="text-[10px] sm:text-xs text-pink-400 font-semibold">{dorama.originalTitle}</span>
            <h2 className="text-xl sm:text-4xl font-black text-white drop-shadow leading-tight line-clamp-1 sm:line-clamp-none">
              {dorama.title}
            </h2>

            <div className="flex items-center gap-2 sm:gap-3 pt-1 sm:pt-2">
              <button
                onClick={() => handleEpisodeClick(dorama.episodes[0])}
                className="flex items-center gap-1.5 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-pink-600 hover:bg-pink-500 text-white font-bold text-xs sm:text-sm shadow-lg shadow-pink-600/30 transition-all hover:scale-105 active:scale-95"
              >
                <Play className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-white shrink-0" />
                <span>Assistir Ep. 1</span>
              </button>

              <button
                onClick={() => onToggleFavorite(dorama.id)}
                className="flex items-center gap-1.5 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-sm backdrop-blur-md border border-white/10 transition-colors"
              >
                {isFavorite ? <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-pink-400" /> : <Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4" />}
                <span>{isFavorite ? 'Salvo' : 'Salvar'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Modal Body (Scrollable) */}
        <div className="p-3.5 sm:p-8 space-y-4 sm:space-y-6 overflow-y-auto flex-1 pb-safe">
          
          {/* Metadata Row */}
          <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-4 pb-3 sm:pb-4 border-b border-white/5">
            <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-[11px] sm:text-xs">
              <span className="flex items-center gap-1 text-emerald-400 font-bold">
                <Star className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-emerald-400" />
                {dorama.matchScore}% relevante
              </span>
              <span className="text-slate-400 flex items-center gap-1">
                <Calendar className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                {dorama.year}
              </span>
              <span className="px-1 py-0.5 rounded text-[9px] sm:text-[10px] bg-slate-800 text-slate-300 font-bold">
                {dorama.ageRating}
              </span>
              <span className="text-slate-400">
                {dorama.episodesCount} eps
              </span>
              <span className="px-1.5 py-0.5 rounded-full bg-pink-500/10 text-pink-400 font-medium">
                {dorama.country}
              </span>
            </div>

            {/* Audio / Legend info */}
            <div className="flex items-center gap-1.5 text-[11px] sm:text-xs text-slate-400">
              <Globe className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-pink-400 shrink-0" />
              <span>Áudio original c/ Legenda PT</span>
              {dorama.isDubbed && <span className="text-purple-400 font-bold">• Dublado</span>}
            </div>
          </div>

          {/* Synopsis */}
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            {dorama.synopsis}
          </p>

          {/* Tabs: Episódios vs Detalhes */}
          <div className="flex border-b border-white/10">
            <button
              onClick={() => setActiveTab('episodes')}
              className={`pb-2.5 sm:pb-3 px-3 sm:px-4 text-xs sm:text-sm font-bold border-b-2 transition-all ${
                activeTab === 'episodes'
                  ? 'border-pink-500 text-white'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              Episódios ({dorama.episodes.length})
            </button>
            <button
              onClick={() => setActiveTab('details')}
              className={`pb-2.5 sm:pb-3 px-3 sm:px-4 text-xs sm:text-sm font-bold border-b-2 transition-all ${
                activeTab === 'details'
                  ? 'border-pink-500 text-white'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              Detalhes & Info
            </button>
          </div>

          {/* Tab Content: Episodes List */}
          {activeTab === 'episodes' && (
            <div className="space-y-2 sm:space-y-3">
              {dorama.episodes.map((ep) => {
                const isLocked = !ep.isFree && !subscription.isVip;

                return (
                  <div
                    key={ep.id}
                    onClick={() => handleEpisodeClick(ep)}
                    className={`group flex flex-row items-center gap-2.5 sm:gap-3 p-2 sm:p-3 rounded-xl border transition-all cursor-pointer ${
                      isLocked
                        ? 'bg-white/[0.02] border-white/5 hover:border-amber-500/40 hover:bg-amber-500/[0.03]'
                        : 'bg-white/[0.04] border-white/10 hover:border-pink-500/40 hover:bg-white/[0.08]'
                    }`}
                  >
                    {/* Thumbnail with Lock / Play */}
                    <div className="relative aspect-video w-24 sm:w-36 rounded-lg overflow-hidden shrink-0 bg-slate-900">
                      <img
                        src={ep.thumbnail}
                        alt={ep.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                        {isLocked ? (
                          <div className="flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-amber-500/90 text-black text-[9px] font-black uppercase tracking-wider">
                            <Lock className="w-2.5 h-2.5" />
                            <span>VIP</span>
                          </div>
                        ) : (
                          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-pink-600/90 text-white flex items-center justify-center group-hover:scale-110 transition-transform">
                            <Play className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-white ml-0.5" />
                          </div>
                        )}
                      </div>

                      {/* Duration badge */}
                      <span className="absolute bottom-1 right-1 px-1 rounded bg-black/70 text-[8px] sm:text-[9px] text-slate-300 font-mono">
                        {ep.duration}
                      </span>
                    </div>

                    {/* Episode Info */}
                    <div className="flex-1 min-w-0 space-y-0.5 sm:space-y-1">
                      <div className="flex items-center justify-between gap-1">
                        <h4 className="text-xs sm:text-sm font-bold text-white group-hover:text-pink-400 transition-colors truncate">
                          {ep.title}
                        </h4>
                        {ep.isFree ? (
                          <span className="text-[9px] sm:text-[10px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 shrink-0">
                            Grátis
                          </span>
                        ) : isLocked ? (
                          <span className="text-[9px] sm:text-[10px] font-bold text-amber-400 flex items-center gap-0.5 shrink-0">
                            <Sparkles className="w-2.5 h-2.5" />
                            R$ 15
                          </span>
                        ) : (
                          <span className="text-[9px] sm:text-[10px] font-bold text-purple-400 shrink-0">
                            VIP
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] sm:text-xs text-slate-400 line-clamp-1 sm:line-clamp-2">
                        {ep.synopsis}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Tab Content: Details */}
          {activeTab === 'details' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 text-xs text-slate-300">
              <div className="space-y-1.5 bg-white/[0.02] p-3 sm:p-4 rounded-xl border border-white/5">
                <p><strong className="text-white">Gêneros:</strong> {dorama.genres.join(', ')}</p>
                <p><strong className="text-white">País de Origem:</strong> {dorama.country}</p>
                <p><strong className="text-white">Ano de Lançamento:</strong> {dorama.year}</p>
                <p><strong className="text-white">Classificação Indicativa:</strong> {dorama.ageRating}</p>
              </div>
              <div className="space-y-1.5 bg-white/[0.02] p-3 sm:p-4 rounded-xl border border-white/5">
                <p><strong className="text-white">Qualidade:</strong> Full HD 1080p Adaptativo</p>
                <p><strong className="text-white">Formato:</strong> {dorama.isVertical ? 'Vertical 9:16 (Celular)' : 'Widescreen 16:9'}</p>
                <p><strong className="text-white">Disponibilidade:</strong> Celular, Tablet, Computador</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
