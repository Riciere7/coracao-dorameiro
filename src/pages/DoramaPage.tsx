import React, { useState } from 'react';
import { ArrowLeft, Play, Lock, Plus, Check, Star, Sparkles, Globe, Calendar, Heart } from 'lucide-react';
import type { Dorama, Episode, UserSubscription } from '../types';

interface DoramaPageProps {
  dorama: Dorama;
  subscription: UserSubscription;
  favorites: string[];
  onPlayEpisode: (dorama: Dorama, episode: Episode) => void;
  onToggleFavorite: (doramaId: string) => void;
  onOpenSubscriptionModal: () => void;
  onBack: () => void;
}

export const DoramaPage: React.FC<DoramaPageProps> = ({
  dorama,
  subscription,
  favorites,
  onPlayEpisode,
  onToggleFavorite,
  onOpenSubscriptionModal,
  onBack,
}) => {
  const [activeTab, setActiveTab] = useState<'episodes' | 'details'>('episodes');
  const isFavorite = favorites.includes(dorama.id);

  const handleEpisodeClick = (episode: Episode) => {
    if (!episode.isFree && !subscription.isVip) {
      onOpenSubscriptionModal();
      return;
    }
    onPlayEpisode(dorama, episode);
  };

  return (
    <div className="min-h-screen bg-[#09070b] text-slate-100 font-sans selection:bg-rose-600 selection:text-white">

      {/* Top bar */}
      <div className="fixed top-0 left-0 right-0 z-50 flex items-center gap-3 px-4 py-3 bg-gradient-to-b from-black/80 to-transparent">
        <button
          onClick={onBack}
          className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors border border-white/10"
          aria-label="Voltar"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-1.5">
          <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
          <span className="text-sm font-black text-white">Coração Dorameiro</span>
        </div>
      </div>

      {/* Banner */}
      <div className="relative w-full aspect-[16/9] sm:aspect-[21/9] md:h-[55vh] min-h-[260px] max-h-[560px] overflow-hidden bg-slate-950">
        <img
          src={dorama.bannerUrl}
          alt={dorama.title}
          className="w-full h-full object-cover filter brightness-[0.8]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#09070b] via-[#09070b]/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#09070b]/80 via-transparent to-transparent" />

        <div className="absolute bottom-4 left-4 sm:bottom-8 sm:left-8 right-4 sm:right-8">
          <span className="text-[10px] sm:text-xs text-pink-400 font-semibold">{dorama.originalTitle}</span>
          <h1 className="text-2xl sm:text-4xl md:text-5xl font-black text-white drop-shadow leading-tight mt-0.5 line-clamp-2">
            {dorama.title}
          </h1>
          <div className="flex items-center gap-2 mt-2 sm:mt-3">
            {dorama.episodes.length > 0 && (
              <button
                onClick={() => handleEpisodeClick(dorama.episodes[0])}
                className="flex items-center gap-1.5 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-pink-600 hover:bg-pink-500 text-white font-bold text-xs sm:text-sm shadow-lg shadow-pink-600/30 transition-all hover:scale-105 active:scale-95"
              >
                <Play className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-white shrink-0" />
                <span>Assistir Ep. 1</span>
              </button>
            )}
            <button
              onClick={() => onToggleFavorite(dorama.id)}
              className="flex items-center gap-1.5 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-sm backdrop-blur-md border border-white/10 transition-colors"
            >
              {isFavorite
                ? <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-pink-400" />
                : <Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4" />}
              <span>{isFavorite ? 'Salvo' : 'Salvar'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Page body */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-16 space-y-5 sm:space-y-6">

        {/* Metadata row */}
        <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-4 pb-4 border-b border-white/5 pt-4">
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
            <span className="text-slate-400">{dorama.episodesCount} eps</span>
            <span className="px-1.5 py-0.5 rounded-full bg-pink-500/10 text-pink-400 font-medium">
              {dorama.country}
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-[11px] sm:text-xs text-slate-400">
            <Globe className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-pink-400 shrink-0" />
            <span>Áudio original c/ Legenda PT</span>
            {dorama.isDubbed && <span className="text-purple-400 font-bold">• Dublado</span>}
          </div>
        </div>

        {/* Synopsis */}
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{dorama.synopsis}</p>

        {/* Tabs */}
        <div className="flex border-b border-white/10">
          <button
            onClick={() => setActiveTab('episodes')}
            className={`pb-2.5 sm:pb-3 px-3 sm:px-4 text-xs sm:text-sm font-bold border-b-2 transition-all ${
              activeTab === 'episodes' ? 'border-pink-500 text-white' : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Episódios ({dorama.episodes.length})
          </button>
          <button
            onClick={() => setActiveTab('details')}
            className={`pb-2.5 sm:pb-3 px-3 sm:px-4 text-xs sm:text-sm font-bold border-b-2 transition-all ${
              activeTab === 'details' ? 'border-pink-500 text-white' : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Detalhes & Info
          </button>
        </div>

        {/* Episodes tab */}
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
                    <span className="absolute bottom-1 right-1 px-1 rounded bg-black/70 text-[8px] sm:text-[9px] text-slate-300 font-mono">
                      {ep.duration}
                    </span>
                  </div>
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
                        <span className="text-[9px] sm:text-[10px] font-bold text-purple-400 shrink-0">VIP</span>
                      )}
                    </div>
                    <p className="text-[11px] sm:text-xs text-slate-400 line-clamp-1 sm:line-clamp-2">{ep.synopsis}</p>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Details tab */}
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
  );
};

export default DoramaPage;
