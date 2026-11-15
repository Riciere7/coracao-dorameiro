import React, { useState } from 'react';
import { Search, Crown, Heart, X, User as UserIcon, LogOut, Home, Mic, Smartphone } from 'lucide-react';
import type { UserSubscription } from '../types';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  subscription: UserSubscription;
  onOpenSubscriptionModal: () => void;
  canInstallPwa: boolean;
  onInstallPwa: () => void;
  user: any | null;
  onOpenAuthModal: () => void;
  onLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  searchQuery,
  setSearchQuery,
  subscription,
  onOpenSubscriptionModal,
  user,
  onOpenAuthModal,
  onLogout,
}) => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  const desktopNavItems = [
    { id: 'all', label: 'Início' },
    { id: 'dublados', label: 'Dublados' },
    { id: 'legendados', label: 'Legendados' },
    { id: 'mini-doramas', label: 'Mini Doramas (9:16)' },
    { id: 'my-list', label: 'Minha Lista' },
  ];

  const userInitial = user?.email ? user.email[0].toUpperCase() : 'U';

  return (
    <>
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-[#09070b]/95 border-b border-white/5 pt-safe transition-all">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-13 sm:h-16 flex items-center justify-between gap-2">
          
          {/* Brand Logo */}
          <div 
            onClick={() => { setActiveTab('all'); setSearchQuery(''); }}
            className="flex items-center gap-1.5 sm:gap-2 cursor-pointer group shrink-0"
          >
            <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-tr from-rose-600 via-pink-500 to-amber-400 flex items-center justify-center shadow-md shadow-pink-500/25 shrink-0">
              <Heart className="w-3.5 h-3.5 sm:w-5 sm:h-5 text-white fill-white" />
            </div>
            <div className="flex flex-col">
              <span className="text-xs sm:text-lg font-black tracking-tight text-white flex items-center gap-1 leading-none">
                CORAÇÃO <span className="text-pink-500">DORAMEIRO</span>
              </span>
              <span className="hidden sm:inline text-[9px] uppercase tracking-widest text-pink-300/80 font-bold mt-0.5">
                Doramas & Mini Séries
              </span>
            </div>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-1">
            {desktopNavItems.map((item) => (
              <button
                key={item.id}
                onClick={() => { setActiveTab(item.id); setSearchQuery(''); }}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  activeTab === item.id && !searchQuery
                    ? 'text-white bg-pink-500/15 border border-pink-500/30'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right Action Icons & VIP Badge */}
          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            
            {/* Search Bar */}
            <div className="relative flex items-center">
              {isSearchOpen ? (
                <div className="flex items-center bg-white/10 rounded-full px-2 py-1 border border-pink-500/30 w-32 sm:w-60 animate-in fade-in zoom-in-95">
                  <Search className="w-3.5 h-3.5 text-pink-400 mr-1 shrink-0" />
                  <input
                    type="text"
                    placeholder="Buscar..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="bg-transparent border-none outline-none text-xs text-white placeholder-slate-400 w-full"
                    autoFocus
                  />
                  <button 
                    onClick={() => { setIsSearchOpen(false); setSearchQuery(''); }}
                    className="text-slate-400 hover:text-white ml-0.5 p-0.5"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setIsSearchOpen(true)}
                  className="p-1.5 sm:p-2 rounded-full text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
                  title="Pesquisar"
                >
                  <Search className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
              )}
            </div>

            {/* VIP CTA on Header */}
            {subscription.isVip ? (
              <div className="flex items-center gap-1 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 text-[10px] sm:text-xs font-bold tracking-wide">
                <Crown className="w-3 h-3 text-amber-400 fill-amber-400" />
                <span>VIP</span>
              </div>
            ) : (
              <button
                onClick={onOpenSubscriptionModal}
                className="px-2 sm:px-3.5 py-1 sm:py-1.5 rounded-full bg-gradient-to-r from-rose-600 via-pink-600 to-amber-500 text-white text-[10px] sm:text-xs font-black shadow-md shadow-pink-600/30 active:scale-95 transition-all flex items-center gap-1"
              >
                <Crown className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-amber-200 fill-amber-200" />
                <span>VIP R$ 15</span>
              </button>
            )}

            {/* User Account / Login Button */}
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gradient-to-tr from-pink-600 to-rose-600 flex items-center justify-center text-xs font-bold text-white shadow-md transition-transform"
                  title={user.email}
                >
                  {userInitial}
                </button>

                {showUserMenu && (
                  <div className="absolute right-0 mt-2 w-48 bg-[#14161f] border border-white/10 rounded-2xl p-2 shadow-2xl z-50 text-xs">
                    <div className="px-3 py-2 border-b border-white/5">
                      <p className="text-[10px] text-slate-400 uppercase font-semibold">Conta</p>
                      <p className="text-white font-medium truncate">{user.email}</p>
                    </div>
                    <button
                      onClick={() => { onLogout(); setShowUserMenu(false); }}
                      className="w-full mt-1 flex items-center gap-2 px-3 py-2 rounded-xl text-rose-400 hover:bg-rose-500/10 transition-colors text-left font-medium"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Sair da conta</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={onOpenAuthModal}
                className="p-1 sm:px-3 sm:py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-semibold border border-white/10 transition-colors flex items-center gap-1"
                title="Entrar"
              >
                <UserIcon className="w-3.5 h-3.5 text-slate-300" />
                <span className="hidden sm:inline">Entrar</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* MOBILE BOTTOM NAVIGATION BAR (DOCK) - Estilo WeTV / Instagram / Doramei */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#0c0e15]/95 backdrop-blur-xl border-t border-white/10 px-1 py-1 flex items-center justify-around pb-safe shadow-2xl">
        <button
          onClick={() => { setActiveTab('all'); setSearchQuery(''); }}
          className={`flex flex-col items-center justify-center py-1 px-2 min-w-[56px] transition-colors ${
            activeTab === 'all' && !searchQuery ? 'text-rose-500 font-bold' : 'text-slate-400'
          }`}
        >
          <Home className="w-4 h-4" />
          <span className="text-[10px] mt-0.5">Início</span>
        </button>

        <button
          onClick={() => { setActiveTab('dublados'); setSearchQuery(''); }}
          className={`flex flex-col items-center justify-center py-1 px-2 min-w-[56px] transition-colors ${
            activeTab === 'dublados' ? 'text-rose-500 font-bold' : 'text-slate-400'
          }`}
        >
          <Mic className="w-4 h-4" />
          <span className="text-[10px] mt-0.5">Dublados</span>
        </button>

        <button
          onClick={() => { setActiveTab('mini-doramas'); setSearchQuery(''); }}
          className={`flex flex-col items-center justify-center py-1 px-2 min-w-[56px] transition-colors ${
            activeTab === 'mini-doramas' ? 'text-rose-500 font-bold' : 'text-slate-400'
          }`}
        >
          <Smartphone className="w-4 h-4" />
          <span className="text-[10px] mt-0.5">9:16 Vídeos</span>
        </button>

        <button
          onClick={() => { setActiveTab('my-list'); setSearchQuery(''); }}
          className={`flex flex-col items-center justify-center py-1 px-2 min-w-[56px] transition-colors ${
            activeTab === 'my-list' ? 'text-rose-500 font-bold' : 'text-slate-400'
          }`}
        >
          <Heart className="w-4 h-4" />
          <span className="text-[10px] mt-0.5">Favoritos</span>
        </button>

        <button
          onClick={onOpenSubscriptionModal}
          className="flex flex-col items-center justify-center py-1 px-2 min-w-[56px] text-amber-300 font-bold"
        >
          <Crown className="w-4 h-4 text-amber-400 fill-amber-400" />
          <span className="text-[10px] mt-0.5">VIP R$ 15</span>
        </button>
      </nav>
    </>
  );
};
