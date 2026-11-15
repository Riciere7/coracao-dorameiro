import React, { useEffect, useRef, useState } from 'react';
import Hls from 'hls.js';
import { 
  ArrowLeft, Play, Pause, RotateCcw, RotateCw, Volume2, VolumeX, 
  Maximize, Minimize, Settings, MessageSquare, SkipForward, Sparkles, Tv, Smartphone 
} from 'lucide-react';
import type { Dorama, Episode, UserSubscription } from '../types';

interface VideoPlayerProps {
  dorama: Dorama;
  episode: Episode;
  onClose: () => void;
  onNextEpisode: () => void;
  subscription: UserSubscription;
  onOpenSubscriptionModal: () => void;
}

function getYouTubeId(url: string, fallbackId?: string): string {
  if (fallbackId) return fallbackId;
  const match = url.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([\w-]{11})/);
  return match ? match[1] : '';
}

export const VideoPlayer: React.FC<VideoPlayerProps> = ({
  dorama,
  episode,
  onClose,
  onNextEpisode,
  subscription,
  onOpenSubscriptionModal,
}) => {
  const isYouTube = episode.videoType === 'youtube' || episode.videoUrl.includes('youtube') || episode.videoUrl.includes('youtu.be') || !!episode.youtubeId;
  const youtubeId = isYouTube ? getYouTubeId(episode.videoUrl, episode.youtubeId) : '';
  const isVertical = Boolean(dorama.isVertical);

  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [subtitlesEnabled, setSubtitlesEnabled] = useState(true);
  const [showSettingsMenu, setShowSettingsMenu] = useState(false);
  const [isBuffering, setIsBuffering] = useState(!isYouTube);

  const controlsTimeoutRef = useRef<any>(null);

  // Initialize HLS or native playback for non-YouTube streams
  useEffect(() => {
    if (isYouTube) return;
    const video = videoRef.current;
    if (!video) return;

    let hls: Hls | null = null;
    setIsBuffering(true);

    if (episode.videoUrl.endsWith('.m3u8')) {
      if (Hls.isSupported()) {
        hls = new Hls({
          enableWorker: true,
          lowLatencyMode: true,
        });
        hls.loadSource(episode.videoUrl);
        hls.attachMedia(video);
        hls.on(Hls.Events.MANIFEST_PARSED, () => {
          setIsBuffering(false);
          video.play().catch(() => setIsPlaying(false));
        });
        hls.on(Hls.Events.ERROR, () => {
          setIsBuffering(false);
        });
      } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
        video.src = episode.videoUrl;
        video.addEventListener('loadedmetadata', () => {
          setIsBuffering(false);
          video.play().catch(() => setIsPlaying(false));
        });
      }
    } else {
      video.src = episode.videoUrl;
      video.play().catch(() => setIsPlaying(false));
    }

    return () => {
      if (hls) {
        hls.destroy();
      }
    };
  }, [episode.videoUrl, isYouTube]);

  const handleUserActivity = () => {
    setShowControls(true);
    if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
    controlsTimeoutRef.current = setTimeout(() => {
      if (isPlaying && !isYouTube) {
        setShowControls(false);
        setShowSettingsMenu(false);
      }
    }, 3500);
  };

  const togglePlay = () => {
    if (isYouTube) return;
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
    } else {
      videoRef.current.play().catch(console.error);
    }
  };

  const handleSeek = (seconds: number) => {
    if (!videoRef.current) return;
    videoRef.current.currentTime = Math.max(0, Math.min(videoRef.current.currentTime + seconds, duration));
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!videoRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const pos = (e.clientX - rect.left) / rect.width;
    videoRef.current.currentTime = pos * duration;
  };

  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().then(() => setIsFullscreen(true)).catch(console.error);
    } else {
      document.exitFullscreen().then(() => setIsFullscreen(false)).catch(console.error);
    }
  };

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainder = Math.floor(secs % 60);
    return `${mins}:${remainder < 10 ? '0' : ''}${remainder}`;
  };

  const changeSpeed = (speed: number) => {
    setPlaybackSpeed(speed);
    if (videoRef.current) videoRef.current.playbackRate = speed;
    setShowSettingsMenu(false);
  };

  return (
    <div 
      ref={containerRef}
      onMouseMove={handleUserActivity}
      onTouchStart={handleUserActivity}
      className="fixed inset-0 z-50 bg-black flex items-center justify-center select-none overflow-hidden"
    >
      {/* Ambient background for vertical videos on desktop */}
      {isVertical && (
        <div 
          className="absolute inset-0 bg-cover bg-center filter blur-3xl opacity-30 scale-125 pointer-events-none"
          style={{ backgroundImage: `url(${dorama.posterUrl})` }}
        />
      )}

      {/* Top Header Always Visible */}
      <div className="absolute top-0 left-0 right-0 z-40 px-3 sm:px-6 py-2.5 sm:py-5 pt-safe bg-gradient-to-b from-black/95 via-black/80 to-transparent flex items-center justify-between pointer-events-auto">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <button
            onClick={onClose}
            className="p-1.5 sm:p-2 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-md transition-colors shrink-0"
            title="Voltar ao catálogo"
          >
            <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 sm:gap-2">
              <h2 className="text-xs sm:text-base font-bold text-white leading-tight truncate max-w-[140px] sm:max-w-md">
                {dorama.title}
              </h2>
              {isVertical && (
                <span className="flex items-center gap-0.5 text-[8px] sm:text-[9px] bg-rose-600 text-white px-1.5 py-0.5 rounded-full font-black uppercase tracking-wider shrink-0">
                  <Smartphone className="w-2 h-2 sm:w-2.5 sm:h-2.5" />
                  9:16
                </span>
              )}
              {isYouTube && (
                <span className="hidden sm:flex items-center gap-1 text-[9px] bg-red-600 text-white px-2 py-0.5 rounded-full font-bold shrink-0">
                  <Tv className="w-2.5 h-2.5" />
                  Oficial
                </span>
              )}
            </div>
            <p className="text-[10px] sm:text-xs text-pink-400 truncate max-w-[160px] sm:max-w-none">
              {episode.title}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            onClick={onNextEpisode}
            className="flex items-center gap-1 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full bg-white/20 hover:bg-white/30 text-white text-[11px] sm:text-xs font-semibold backdrop-blur-md"
          >
            <span className="hidden xs:inline">Próximo</span>
            <SkipForward className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
          </button>
          {!subscription.isVip && (
            <button
              onClick={onOpenSubscriptionModal}
              className="flex items-center gap-1 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full bg-pink-600 hover:bg-pink-500 text-white text-[11px] sm:text-xs font-bold shadow-lg"
            >
              <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              <span>VIP R$ 15</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Video Wrapper */}
      <div className={`relative flex items-center justify-center ${
        isVertical 
          ? 'w-full h-full max-w-[420px] max-h-[92vh] sm:rounded-2xl overflow-hidden shadow-2xl border sm:border-white/10 bg-slate-950 mt-8 sm:mt-12' 
          : 'w-full h-full'
      }`}>
        {isYouTube ? (
          <div className="w-full h-full pt-14 pb-2 sm:pt-16 sm:pb-4 px-1 sm:px-6 flex items-center justify-center">
            <iframe
              src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0&modestbranding=1&cc_load_policy=1&hl=pt`}
              title={episode.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className={`w-full h-full shadow-2xl rounded-xl border border-white/10 ${
                isVertical ? 'aspect-[9/16]' : 'max-w-6xl aspect-video'
              }`}
            />
          </div>
        ) : (
          <>
            <video
              ref={videoRef}
              className={`w-full h-full object-contain cursor-pointer ${isVertical ? 'aspect-[9/16]' : ''}`}
              onClick={togglePlay}
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onWaiting={() => setIsBuffering(true)}
              onPlaying={() => setIsBuffering(false)}
              onTimeUpdate={() => {
                if (videoRef.current) {
                  setCurrentTime(videoRef.current.currentTime);
                  setDuration(videoRef.current.duration || 0);
                }
              }}
              playsInline
            />

            {isBuffering && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 pointer-events-none">
                <div className="w-12 h-12 border-4 border-pink-500 border-t-transparent rounded-full animate-spin" />
                <span className="text-xs text-white font-medium mt-3 tracking-wide">
                  Carregando stream...
                </span>
              </div>
            )}

            {subtitlesEnabled && isPlaying && (
              <div className="absolute bottom-20 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded bg-black/75 backdrop-blur-sm text-center pointer-events-none max-w-lg z-20">
                <p className="text-white text-xs sm:text-sm font-medium drop-shadow-md">
                  "Você não tem ideia de quem eu realmente sou..."
                </p>
              </div>
            )}

            {/* Controls Overlay */}
            <div 
              className={`absolute inset-0 flex flex-col justify-between p-4 sm:p-6 bg-gradient-to-t from-black/85 via-transparent to-black/60 transition-opacity duration-300 z-20 ${
                showControls ? 'opacity-100' : 'opacity-0 pointer-events-none'
              }`}
            >
              <div /> {/* Spacer for top header */}

              {/* Center Controls */}
              <div className="flex items-center justify-center gap-6 sm:gap-8">
                <button
                  onClick={() => handleSeek(-10)}
                  className="p-3 rounded-full bg-black/40 hover:bg-black/60 text-white backdrop-blur-md hover:scale-110 active:scale-95 transition-all"
                  title="Voltar 10 segundos"
                >
                  <RotateCcw className="w-5 h-5 sm:w-6 sm:h-6" />
                </button>

                <button
                  onClick={togglePlay}
                  className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-pink-600 text-white flex items-center justify-center shadow-2xl hover:scale-105 active:scale-95 transition-all"
                  title={isPlaying ? 'Pausar' : 'Reproduzir'}
                >
                  {isPlaying ? (
                    <Pause className="w-7 h-7 fill-white" />
                  ) : (
                    <Play className="w-7 h-7 fill-white ml-0.5" />
                  )}
                </button>

                <button
                  onClick={() => handleSeek(10)}
                  className="p-3 rounded-full bg-black/40 hover:bg-black/60 text-white backdrop-blur-md hover:scale-110 active:scale-95 transition-all"
                  title="Avançar 10 segundos"
                >
                  <RotateCw className="w-5 h-5 sm:w-6 sm:h-6" />
                </button>
              </div>

              {/* Bottom Controls */}
              <div className="space-y-2">
                <div 
                  onClick={handleProgressClick}
                  className="relative h-1.5 w-full bg-white/20 hover:h-2 rounded-full cursor-pointer transition-all flex items-center group"
                >
                  <div 
                    className="h-full bg-gradient-to-r from-pink-500 to-rose-500 rounded-full relative"
                    style={{ width: `${(currentTime / (duration || 1)) * 100}%` }}
                  >
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-md scale-0 group-hover:scale-100 transition-transform" />
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-white">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] text-slate-300">
                      {formatTime(currentTime)} / {formatTime(duration)}
                    </span>

                    <button
                      onClick={() => {
                        if (videoRef.current) {
                          videoRef.current.muted = !isMuted;
                          setIsMuted(!isMuted);
                        }
                      }}
                      className="p-1 hover:text-pink-400"
                    >
                      {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                    </button>
                  </div>

                  <div className="flex items-center gap-2 relative">
                    <button
                      onClick={() => setSubtitlesEnabled(!subtitlesEnabled)}
                      className={`p-1.5 rounded-full transition-colors ${
                        subtitlesEnabled ? 'text-pink-400 bg-pink-500/20' : 'text-slate-400 hover:text-white'
                      }`}
                      title="Legendas em Português"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                    </button>

                    <div className="relative">
                      <button
                        onClick={() => setShowSettingsMenu(!showSettingsMenu)}
                        className="p-1.5 rounded-full text-slate-300 hover:text-white transition-colors"
                        title="Velocidade"
                      >
                        <Settings className="w-3.5 h-3.5" />
                      </button>

                      {showSettingsMenu && (
                        <div className="absolute bottom-8 right-0 w-40 bg-[#14161f] border border-white/15 rounded-xl p-2.5 shadow-2xl space-y-2 z-30">
                          <p className="text-[10px] uppercase font-bold text-slate-400">Velocidade</p>
                          <div className="flex gap-1">
                            {[0.75, 1, 1.25, 1.5].map((speed) => (
                              <button
                                key={speed}
                                onClick={() => changeSpeed(speed)}
                                className={`flex-1 py-1 rounded text-[10px] font-bold ${
                                  playbackSpeed === speed ? 'bg-pink-600 text-white' : 'bg-white/5 text-slate-300'
                                }`}
                              >
                                {speed}x
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    <button
                      onClick={toggleFullscreen}
                      className="p-1.5 rounded-full text-slate-300 hover:text-white transition-colors"
                      title="Tela Cheia"
                    >
                      {isFullscreen ? <Minimize className="w-3.5 h-3.5" /> : <Maximize className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
