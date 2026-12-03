import { useState, useEffect, useMemo } from 'react';
import confetti from 'canvas-confetti';
import { MOCK_DORAMAS } from './data/doramas';
import type { Dorama, Episode, UserSubscription } from './types';
import { supabase, isSupabaseConfigured } from './lib/supabase';
import { Navbar } from './components/Navbar';
import { HeroBanner } from './components/HeroBanner';
import { DoramaRow } from './components/DoramaRow';
import { Top10Row } from './components/Top10Row';
import { useNavigate, useLocation } from 'react-router-dom';
import { DoramaPage } from './pages/DoramaPage';
import { VideoPlayer } from './components/VideoPlayer';
import { SubscriptionModal } from './components/SubscriptionModal';
import { PWAInstallBanner } from './components/PWAInstallBanner';
import { AdminPortal } from './components/AdminPortal';
import { AuthModal } from './components/AuthModal';
import { DoramaCard } from './components/DoramaCard';
import { HeartCrack, Heart, Lock } from 'lucide-react';

export function App() {
  const [doramas, setDoramas] = useState<Dorama[]>(MOCK_DORAMAS);
  const [activeTab, setActiveTab] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  const [playingState, setPlayingState] = useState<{ dorama: Dorama; episode: Episode } | null>(null);
  const navigate = useNavigate();
  const location = useLocation();
  
  const [showSubscriptionModal, setShowSubscriptionModal] = useState<boolean>(false);
  const [showAuthModal, setShowAuthModal] = useState<boolean>(false);
  
  // Helper to detect if URL points to admin (/admin, /admin/, #admin, ?admin=true)
  const checkIsAdmin = () => {
    if (typeof window === 'undefined') return false;
    const path = window.location.pathname.toLowerCase();
    const hash = window.location.hash.toLowerCase();
    const search = window.location.search.toLowerCase();
    return path.startsWith('/admin') || hash === '#admin' || search.includes('admin=true');
  };

  // Dedicated Admin Route State (accessed via /admin, #admin or footer)
  const [isAdminRoute, setIsAdminRoute] = useState<boolean>(checkIsAdmin);

  // Supabase User State
  const [currentUser, setCurrentUser] = useState<any | null>(null);

  // PWA Install Prompt State
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [canInstallPwa, setCanInstallPwa] = useState<boolean>(false);

  // PinPay Checkout URL state (persisted)
  const [pinpayCheckoutUrl, setPinpayCheckoutUrl] = useState<string>(() => {
    return localStorage.getItem('coracaodorameiro_pinpay_url') || 'https://pay.usepinpay.com/exemplo-dorama-vip';
  });

  // User Subscription State (persisted)
  const [subscription, setSubscription] = useState<UserSubscription>(() => {
    try {
      const saved = localStorage.getItem('coracaodorameiro_vip');
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return {
      isVip: false,
      planName: 'Gratuito',
      price: 0,
    };
  });

  // User Favorites List (persisted)
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('coracaodorameiro_favorites');
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return ['prisao-mortal', 'amor-oculto'];
  });

  // Listen to route changes (e.g. /admin, #admin, browser back/forward)
  useEffect(() => {
    const handleUrlChange = () => {
      setIsAdminRoute(checkIsAdmin());
    };
    window.addEventListener('hashchange', handleUrlChange);
    window.addEventListener('popstate', handleUrlChange);
    return () => {
      window.removeEventListener('hashchange', handleUrlChange);
      window.removeEventListener('popstate', handleUrlChange);
    };
  }, []);

  // Fetch Supabase Session and Profile on Mount
  useEffect(() => {
    if (!isSupabaseConfigured) return;

    supabase.auth.getSession().then(({ data: { session } }) => {
      const user = session?.user || null;
      setCurrentUser(user);
      if (user) syncUserProfile(user.id);
    });

    const { data: { subscription: authListener } } = supabase.auth.onAuthStateChange((_event, session) => {
      const user = session?.user || null;
      setCurrentUser(user);
      if (user) {
        syncUserProfile(user.id);
      } else {
        const saved = localStorage.getItem('coracaodorameiro_vip');
        setSubscription(saved ? JSON.parse(saved) : { isVip: false, planName: 'Gratuito', price: 0 });
      }
    });

    fetchDoramasFromSupabase();

    return () => {
      authListener.unsubscribe();
    };
  }, []);

  const syncUserProfile = async (userId: string) => {
    try {
      const { data: profile } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single();

      if (profile && profile.is_vip) {
        const vipSub: UserSubscription = {
          isVip: true,
          planName: 'Membro VIP Coração Dorameiro',
          price: 15,
          expiresAt: profile.vip_expires_at,
          paymentMethod: profile.payment_method || 'pinpay',
        };
        setSubscription(vipSub);
        localStorage.setItem('coracaodorameiro_vip', JSON.stringify(vipSub));
      }
    } catch (err) {
      console.error('Error fetching profile from Supabase:', err);
    }
  };

  const fetchDoramasFromSupabase = async () => {
    try {
      const { data: dbDoramas, error } = await supabase
        .from('doramas')
        .select('*, episodes(*)');

      if (!error && dbDoramas && dbDoramas.length > 0) {
        const formatted: Dorama[] = dbDoramas.map((d: any) => ({
          id: d.id,
          title: d.title,
          originalTitle: d.original_title || d.title,
          synopsis: d.synopsis || '',
          country: d.country,
          year: d.year,
          matchScore: d.match_score,
          ageRating: d.age_rating,
          genres: d.genres || [],
          posterUrl: d.poster_url,
          bannerUrl: d.banner_url,
          episodesCount: d.episodes_count,
          isTop10: d.is_top10,
          top10Rank: d.top10_rank,
          isTrending: d.is_trending,
          isDubbed: d.is_dubbed,
          hasSubtitles: d.has_subtitles,
          isVertical: d.genres?.includes('Mini Dorama') || false,
          viewsCount: d.views_count,
          episodes: (d.episodes || []).sort((a: any, b: any) => a.number - b.number).map((ep: any) => ({
            id: ep.id,
            number: ep.number,
            title: ep.title,
            duration: ep.duration,
            thumbnail: ep.thumbnail,
            videoUrl: ep.video_url,
            videoType: ep.video_type || 'youtube',
            youtubeId: ep.youtubeId,
            isFree: ep.is_free,
            synopsis: ep.synopsis,
          })),
        }));
        setDoramas(formatted);
      }
    } catch (err) {
      console.log('Supabase tables fallback:', err);
    }
  };

  const handleLogout = async () => {
    if (isSupabaseConfigured) {
      await supabase.auth.signOut();
    }
    setCurrentUser(null);
  };

  // Check URL query parameters for PinPay return redirect
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('payment') === 'success' || params.get('status') === 'approved' || params.get('status') === 'paid') {
      const newSub: UserSubscription = {
        isVip: true,
        planName: 'Membro VIP Coração Dorameiro (Aprovado)',
        price: 15,
        paymentMethod: 'pinpay',
        expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      };
      setSubscription(newSub);
      localStorage.setItem('coracaodorameiro_vip', JSON.stringify(newSub));

      if (currentUser && isSupabaseConfigured) {
        supabase.from('profiles').update({
          is_vip: true,
          payment_method: 'pinpay',
          vip_expires_at: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        }).eq('id', currentUser.id).then();
      }
      
      confetti({
        particleCount: 160,
        spread: 90,
        origin: { y: 0.5 }
      });

      window.history.replaceState({}, document.title, window.location.pathname);
    }
  }, [currentUser]);

  // Listen for PWA beforeinstallprompt and appinstalled events
  useEffect(() => {
    // Check if running in standalone mode or already dismissed/installed
    const isStandalone = typeof window !== 'undefined' && (
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as any).standalone === true ||
      document.referrer.includes('android-app://')
    );
    const hasInstalled = localStorage.getItem('pwa_installed') === 'true';
    const hasDismissed = localStorage.getItem('pwa_banner_dismissed') === 'true';

    if (isStandalone || hasInstalled || hasDismissed) {
      setCanInstallPwa(false);
      return;
    }

    const handleBeforeInstall = (e: any) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setCanInstallPwa(true);
    };

    const handleAppInstalled = () => {
      try {
        localStorage.setItem('pwa_installed', 'true');
      } catch {
        // ignore
      }
      setCanInstallPwa(false);
      setDeferredPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    window.addEventListener('appinstalled', handleAppInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const handleInstallPwa = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      try {
        localStorage.setItem('pwa_installed', 'true');
      } catch {
        // ignore
      }
      setCanInstallPwa(false);
    }
    setDeferredPrompt(null);
  };

  const handleToggleFavorite = async (doramaId: string) => {
    setFavorites((prev) => {
      const updated = prev.includes(doramaId)
        ? prev.filter((id) => id !== doramaId)
        : [...prev, doramaId];
      localStorage.setItem('coracaodorameiro_favorites', JSON.stringify(updated));
      return updated;
    });

    if (currentUser && isSupabaseConfigured) {
      if (favorites.includes(doramaId)) {
        await supabase.from('favorites').delete().eq('user_id', currentUser.id).eq('dorama_id', doramaId);
      } else {
        await supabase.from('favorites').insert({ user_id: currentUser.id, dorama_id: doramaId });
      }
    }
  };

  const handleSubscriptionSuccess = async (paymentMethod: 'pix' | 'credit_card' | 'pinpay') => {
    const newSub: UserSubscription = {
      isVip: true,
      planName: 'Membro VIP Coração Dorameiro',
      price: 15,
      paymentMethod,
      expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    };
    setSubscription(newSub);
    localStorage.setItem('coracaodorameiro_vip', JSON.stringify(newSub));

    if (currentUser && isSupabaseConfigured) {
      await supabase.from('profiles').update({
        is_vip: true,
        payment_method: paymentMethod,
        vip_expires_at: newSub.expiresAt,
      }).eq('id', currentUser.id);
    }

    setShowSubscriptionModal(false);
  };

  const handlePlayEpisode1 = (dorama: Dorama) => {
    if (dorama.episodes.length > 0) {
      setPlayingState({ dorama, episode: dorama.episodes[0] });
    }
  };

  const handlePlayEpisode = (dorama: Dorama, episode: Episode) => {
    setPlayingState({ dorama, episode });
  };

  const handleNextEpisode = () => {
    if (!playingState) return;
    const { dorama, episode } = playingState;
    const currentIndex = dorama.episodes.findIndex((e) => e.id === episode.id);

    if (currentIndex >= 0 && currentIndex < dorama.episodes.length - 1) {
      const nextEp = dorama.episodes[currentIndex + 1];
      if (!nextEp.isFree && !subscription.isVip) {
        setShowSubscriptionModal(true);
      } else {
        setPlayingState({ dorama, episode: nextEp });
      }
    }
  };

  const handleAddDorama = async (newDorama: Dorama) => {
    setDoramas((prev) => [newDorama, ...prev]);

    if (isSupabaseConfigured) {
      try {
        await supabase.from('doramas').insert({
          id: newDorama.id,
          title: newDorama.title,
          original_title: newDorama.originalTitle,
          synopsis: newDorama.synopsis,
          country: newDorama.country,
          year: newDorama.year,
          match_score: newDorama.matchScore,
          age_rating: newDorama.ageRating,
          genres: newDorama.genres,
          poster_url: newDorama.posterUrl,
          banner_url: newDorama.bannerUrl,
          episodes_count: newDorama.episodesCount,
          is_top10: newDorama.isTop10 || false,
          top10_rank: newDorama.top10Rank,
          views_count: newDorama.viewsCount,
        });

        if (newDorama.episodes.length > 0) {
          const epPayload = newDorama.episodes.map((ep) => ({
            id: ep.id,
            dorama_id: newDorama.id,
            number: ep.number,
            title: ep.title,
            duration: ep.duration,
            thumbnail: ep.thumbnail,
            video_url: ep.videoUrl,
            video_type: ep.videoType || 'youtube',
            youtube_id: ep.youtubeId,
            is_free: ep.isFree,
            synopsis: ep.synopsis,
          }));
          await supabase.from('episodes').insert(epPayload);
        }
      } catch (err) {
        console.error('Error saving new dorama to Supabase:', err);
      }
    }
  };

  const handleDeleteDorama = async (doramaId: string) => {
    setDoramas((prev) => prev.filter((d) => d.id !== doramaId));
    if (isSupabaseConfigured) {
      try {
        await supabase.from('doramas').delete().eq('id', doramaId);
      } catch (err) {
        console.error('Error deleting dorama:', err);
      }
    }
  };

  const handleUpdatePinpayUrl = (url: string) => {
    setPinpayCheckoutUrl(url);
    localStorage.setItem('coracaodorameiro_pinpay_url', url);
  };

  // Filtered Doramas based on categories
  const filteredDoramas = useMemo(() => {
    let result = [...doramas];

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return result.filter(
        (d) =>
          d.title.toLowerCase().includes(q) ||
          d.originalTitle.toLowerCase().includes(q) ||
          d.country.toLowerCase().includes(q) ||
          d.genres.some((g) => g.toLowerCase().includes(q))
      );
    }

    if (activeTab === 'dublados') {
      result = result.filter((d) => d.isDubbed);
    } else if (activeTab === 'legendados') {
      result = result.filter((d) => d.hasSubtitles && !d.isDubbed);
    } else if (activeTab === 'mini-doramas') {
      result = result.filter((d) => d.isVertical || d.genres.includes('Mini Dorama'));
    } else if (activeTab === 'my-list') {
      result = result.filter((d) => favorites.includes(d.id));
    }

    return result;
  }, [doramas, searchQuery, activeTab, favorites]);

  const featuredDorama = doramas[0] || MOCK_DORAMAS[0];

  // VIEW 0: DORAMA DETAIL PAGE
  const doramaPageMatch = location.pathname.match(/^\/dorama\/([^/]+)$/);
  const doramaPageId = doramaPageMatch?.[1] ?? null;
  const doramaForPage = doramaPageId
    ? (doramas.find((d) => d.id === doramaPageId) ?? MOCK_DORAMAS.find((d) => d.id === doramaPageId) ?? null)
    : null;

  if (doramaForPage) {
    return (
      <>
        <DoramaPage
          dorama={doramaForPage}
          subscription={subscription}
          favorites={favorites}
          onPlayEpisode={handlePlayEpisode}
          onToggleFavorite={handleToggleFavorite}
          onOpenSubscriptionModal={() => setShowSubscriptionModal(true)}
          onBack={() => {
            if (window.history.length > 1) navigate(-1);
            else navigate('/');
          }}
        />
        {playingState && (
          <VideoPlayer
            dorama={playingState.dorama}
            episode={playingState.episode}
            onClose={() => setPlayingState(null)}
            onNextEpisode={handleNextEpisode}
            subscription={subscription}
            onOpenSubscriptionModal={() => setShowSubscriptionModal(true)}
          />
        )}
        {showSubscriptionModal && (
          <SubscriptionModal
            onClose={() => setShowSubscriptionModal(false)}
            onSuccess={handleSubscriptionSuccess}
            pinpayCheckoutUrl={pinpayCheckoutUrl}
          />
        )}
        {showAuthModal && (
          <AuthModal
            onClose={() => setShowAuthModal(false)}
            onAuthSuccess={(user) => {
              setCurrentUser(user);
              setShowAuthModal(false);
            }}
          />
        )}
      </>
    );
  }

  // VIEW 1: DEDICATED ADMIN PORTAL (PROTECTED WITH PASSWORD)
  if (isAdminRoute) {
    return (
      <AdminPortal
        doramas={doramas}
        onAddDorama={handleAddDorama}
        onDeleteDorama={handleDeleteDorama}
        pinpayCheckoutUrl={pinpayCheckoutUrl}
        onUpdatePinpayUrl={handleUpdatePinpayUrl}
        onBackToSite={() => {
          setIsAdminRoute(false);
          if (window.location.pathname.toLowerCase().startsWith('/admin')) {
            window.history.pushState({}, '', '/');
          }
          if (window.location.hash.toLowerCase() === '#admin') {
            window.location.hash = '';
          }
        }}
      />
    );
  }

  // VIEW 2: REGULAR CUSTOMER CLIENT STREAMING PLATFORM
  return (
    <div className="min-h-screen bg-[#09070b] text-slate-100 flex flex-col font-sans selection:bg-rose-600 selection:text-white">
      
      {/* Top Navigation (100% clean for clients, no admin icons) */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        subscription={subscription}
        onOpenSubscriptionModal={() => setShowSubscriptionModal(true)}
        canInstallPwa={canInstallPwa}
        onInstallPwa={handleInstallPwa}
        user={currentUser}
        onOpenAuthModal={() => setShowAuthModal(true)}
        onLogout={handleLogout}
      />

      {/* Main Content Area */}
      <main className="flex-1 pb-16 md:pb-8">
        {searchQuery ? (
          <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 pt-6 sm:pt-8">
            <h2 className="text-lg sm:text-2xl font-bold text-white mb-1.5 sm:mb-2">
              Resultados para: <span className="text-rose-400 font-black">"{searchQuery}"</span>
            </h2>
            <p className="text-xs text-slate-400 mb-4 sm:mb-6">
              {filteredDoramas.length} doramas encontrados
            </p>

            {filteredDoramas.length > 0 ? (
              <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2.5 sm:gap-6">
                {filteredDoramas.map((d) => (
                  <DoramaCard
                    key={d.id}
                    dorama={d}
                    onSelect={(selected) => navigate('/dorama/' + selected.id)}
                    onQuickPlay={handlePlayEpisode1}
                    isFavorite={favorites.includes(d.id)}
                    onToggleFavorite={handleToggleFavorite}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 space-y-3">
                <HeartCrack className="w-12 h-12 text-slate-600 mx-auto" />
                <p className="text-base text-slate-300 font-semibold">Nenhum dorama encontrado</p>
                <p className="text-xs text-slate-500">Tente buscar por outro termo.</p>
              </div>
            )}
          </div>
        ) : activeTab === 'my-list' ? (
          <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 pt-6 sm:pt-8">
            <div className="flex items-center gap-2 mb-1 sm:mb-2">
              <Heart className="w-5 h-5 text-rose-500 fill-rose-500" />
              <h2 className="text-lg sm:text-2xl font-bold text-white">Minha Lista de Favoritos</h2>
            </div>
            <p className="text-xs text-slate-400 mb-4 sm:mb-6">
              Histórias salvas para assistir quando quiser
            </p>

            {filteredDoramas.length > 0 ? (
              <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2.5 sm:gap-6">
                {filteredDoramas.map((d) => (
                  <DoramaCard
                    key={d.id}
                    dorama={d}
                    onSelect={(selected) => navigate('/dorama/' + selected.id)}
                    onQuickPlay={handlePlayEpisode1}
                    isFavorite={favorites.includes(d.id)}
                    onToggleFavorite={handleToggleFavorite}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-white/[0.02] border border-white/5 rounded-2xl p-8 max-w-md mx-auto space-y-3">
                <HeartCrack className="w-10 h-10 text-rose-500 mx-auto" />
                <h3 className="text-sm font-bold text-white">Sua lista está vazia</h3>
                <p className="text-xs text-slate-400">
                  Navegue pelas histórias e toque no botão "+" para salvá-las aqui.
                </p>
                <button
                  onClick={() => setActiveTab('all')}
                  className="px-4 py-2 rounded-full bg-rose-600 hover:bg-rose-500 text-xs font-bold text-white transition-colors"
                >
                  Explorar Catálogo
                </button>
              </div>
            )}
          </div>
        ) : (
          <>
            {activeTab === 'all' && (
              <HeroBanner
                dorama={featuredDorama}
                onPlayEpisode1={handlePlayEpisode1}
                onOpenDetails={(d) => navigate('/dorama/' + d.id)}
                isFavorite={favorites.includes(featuredDorama.id)}
                onToggleFavorite={handleToggleFavorite}
              />
            )}

            <div className="space-y-2 sm:space-y-4 -mt-6 sm:-mt-10 relative z-20">
              {activeTab === 'all' && (
                <Top10Row
                  doramas={doramas}
                  onSelect={(d) => navigate('/dorama/' + d.id)}
                  onQuickPlay={handlePlayEpisode1}
                />
              )}

              {/* Mini Doramas Verticais (9:16) */}
              {(activeTab === 'all' || activeTab === 'mini-doramas') && (
                <DoramaRow
                  title="📱 Mini Doramas Verticais (Formato 9:16)"
                  subtitle="Episódios curtos e viciantes para assistir na palma da mão"
                  doramas={doramas.filter((d) => d.isVertical || d.genres.includes('Mini Dorama'))}
                  onSelect={(d) => navigate('/dorama/' + d.id)}
                  onQuickPlay={handlePlayEpisode1}
                  favorites={favorites}
                  onToggleFavorite={handleToggleFavorite}
                />
              )}

              {/* Doramas Dublados em Português */}
              {(activeTab === 'all' || activeTab === 'dublados') && (
                <DoramaRow
                  title="🎙️ Doramas Dublados em Português"
                  subtitle="Assista com áudio 100% em português brasileiro"
                  doramas={doramas.filter((d) => d.isDubbed)}
                  onSelect={(d) => navigate('/dorama/' + d.id)}
                  onQuickPlay={handlePlayEpisode1}
                  favorites={favorites}
                  onToggleFavorite={handleToggleFavorite}
                />
              )}

              {/* Vingança e Reviravolta */}
              {activeTab === 'all' && (
                <DoramaRow
                  title="⚡ Vingança, Herdeiros & Reviravoltas"
                  subtitle="Títulos intensos com traição, superação e justiça"
                  doramas={doramas.filter((d) => d.genres.includes('Vingança') || d.genres.includes('Ação'))}
                  onSelect={(d) => navigate('/dorama/' + d.id)}
                  onQuickPlay={handlePlayEpisode1}
                  favorites={favorites}
                  onToggleFavorite={handleToggleFavorite}
                />
              )}

              {/* Doramas Legendados */}
              {(activeTab === 'all' || activeTab === 'legendados') && (
                <DoramaRow
                  title="💬 Doramas Legendados em Alta Definição"
                  subtitle="Áudio original com legendas completas em português"
                  doramas={doramas.filter((d) => !d.isDubbed && d.hasSubtitles)}
                  onSelect={(d) => navigate('/dorama/' + d.id)}
                  onQuickPlay={handlePlayEpisode1}
                  favorites={favorites}
                  onToggleFavorite={handleToggleFavorite}
                />
              )}

              {/* Romances & Comédias */}
              {activeTab === 'all' && (
                <DoramaRow
                  title="💖 Romances Apaixonantes"
                  subtitle="As histórias de amor mais amadas pelas dorameiras"
                  doramas={doramas.filter((d) => d.genres.includes('Romance'))}
                  onSelect={(d) => navigate('/dorama/' + d.id)}
                  onQuickPlay={handlePlayEpisode1}
                  favorites={favorites}
                  onToggleFavorite={handleToggleFavorite}
                />
              )}
            </div>
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 pt-8 pb-24 md:pb-8 px-4 text-center text-xs text-slate-500 space-y-3">
        <p className="font-bold text-slate-300 flex items-center justify-center gap-1.5">
          <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
          <span>Coração Dorameiro • O Seu Streaming de Doramas e Mini Séries</span>
        </p>
        <p>
          Acesso VIP por R$ 15,00/mês via PIX sem renovação automática. Assista online no celular e computador.
        </p>

        {/* Discrete Admin Link in Footer */}
        <div className="pt-2">
          <button
            onClick={() => {
              setIsAdminRoute(true);
              window.history.pushState({}, '', '/admin');
            }}
            className="text-[11px] text-slate-600 hover:text-slate-400 flex items-center gap-1 mx-auto transition-colors"
            title="Acesso restrito ao painel do dono"
          >
            <Lock className="w-3 h-3" />
            <span>Acesso da Administração</span>
          </button>
        </div>
      </footer>

      {/* Video Streaming Player */}
      {playingState && (
        <VideoPlayer
          dorama={playingState.dorama}
          episode={playingState.episode}
          onClose={() => setPlayingState(null)}
          onNextEpisode={handleNextEpisode}
          subscription={subscription}
          onOpenSubscriptionModal={() => setShowSubscriptionModal(true)}
        />
      )}

      {/* VIP Subscription Modal */}
      {showSubscriptionModal && (
        <SubscriptionModal
          onClose={() => setShowSubscriptionModal(false)}
          onSuccess={handleSubscriptionSuccess}
          pinpayCheckoutUrl={pinpayCheckoutUrl}
        />
      )}

      {/* Auth Modal (Login / Register) */}
      {showAuthModal && (
        <AuthModal
          onClose={() => setShowAuthModal(false)}
          onAuthSuccess={(user) => {
            setCurrentUser(user);
            setShowAuthModal(false);
          }}
        />
      )}

      {/* PWA Install Notification Prompt */}
      <PWAInstallBanner
        canInstall={canInstallPwa}
        onInstall={handleInstallPwa}
      />
    </div>
  );
}
export default App;
