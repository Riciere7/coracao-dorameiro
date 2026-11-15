import React, { useState } from 'react';
import { Download, X, Smartphone, CheckCircle, Share } from 'lucide-react';

interface PWAInstallBannerProps {
  canInstall: boolean;
  onInstall: () => void;
}

export const PWAInstallBanner: React.FC<PWAInstallBannerProps> = ({
  canInstall,
  onInstall,
}) => {
  const [isDismissed, setIsDismissed] = useState(() => {
    if (typeof window === 'undefined') return false;

    // 1. Check if running as installed standalone app (iOS Safari or Android)
    const isStandalone = 
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as any).standalone === true ||
      document.referrer.includes('android-app://');

    // 2. Check if user already installed or previously dismissed the prompt
    const hasInstalled = localStorage.getItem('pwa_installed') === 'true';
    const hasDismissed = localStorage.getItem('pwa_banner_dismissed') === 'true';

    return isStandalone || hasInstalled || hasDismissed;
  });

  const [showIosGuide, setShowIosGuide] = useState(false);

  // Check if iOS
  const isIos = typeof window !== 'undefined' && /iPad|iPhone|iPod/.test(navigator.userAgent);

  const handleDismiss = () => {
    setIsDismissed(true);
    try {
      localStorage.setItem('pwa_banner_dismissed', 'true');
    } catch {
      // ignore
    }
  };

  const handleInstallClick = () => {
    try {
      localStorage.setItem('pwa_installed', 'true');
    } catch {
      // ignore
    }
    setIsDismissed(true);
    onInstall();
  };

  const handleIosInstalledConfirmation = () => {
    try {
      localStorage.setItem('pwa_installed', 'true');
      localStorage.setItem('pwa_banner_dismissed', 'true');
    } catch {
      // ignore
    }
    setIsDismissed(true);
  };

  if (isDismissed) return null;

  return (
    <div className="fixed bottom-20 sm:bottom-6 left-3 right-3 sm:left-auto sm:right-6 sm:max-w-md z-40 bg-gradient-to-r from-[#161824] to-[#12131d] border border-pink-500/30 rounded-2xl p-4 shadow-2xl backdrop-blur-xl animate-in slide-in-from-bottom-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-pink-600/20 border border-pink-500/30 flex items-center justify-center text-pink-400 shrink-0">
            <Smartphone className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs sm:text-sm font-bold text-white flex items-center gap-1.5">
              <span>Instalar o Coração Dorameiro</span>
              <span className="text-[9px] bg-emerald-500/20 text-emerald-400 px-1.5 py-0.5 rounded font-black">LEVE</span>
            </h4>
            <p className="text-[11px] text-slate-300 mt-0.5 leading-snug">
              Não gasta a memória do celular e abre em tela cheia como um app nativo.
            </p>
          </div>
        </div>

        <button
          onClick={handleDismiss}
          className="text-slate-400 hover:text-white p-1"
          title="Não mostrar novamente"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="mt-3 flex items-center gap-2">
        {canInstall ? (
          <button
            onClick={handleInstallClick}
            className="flex-1 py-2 px-3 rounded-xl bg-pink-600 hover:bg-pink-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-md shadow-pink-600/30 transition-all"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Instalar no Celular Agora</span>
          </button>
        ) : isIos ? (
          <button
            onClick={() => setShowIosGuide(!showIosGuide)}
            className="flex-1 py-2 px-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors border border-white/10"
          >
            <Share className="w-3.5 h-3.5 text-pink-400" />
            <span>Como instalar no iPhone</span>
          </button>
        ) : (
          <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
            <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
            <span>Disponível direto pelo navegador no PC e celular</span>
          </div>
        )}
      </div>

      {/* iOS Instructions Dropdown */}
      {showIosGuide && (
        <div className="mt-3 pt-3 border-t border-white/10 text-[11px] text-slate-300 space-y-2">
          <p className="font-semibold text-white">No Safari do seu iPhone:</p>
          <p>1. Toque no botão de <strong>Compartilhar</strong> (ícone do quadrado com seta para cima).</p>
          <p>2. Role a lista e toque em <strong>"Adicionar à Tela de Início"</strong>.</p>
          <button
            onClick={handleIosInstalledConfirmation}
            className="w-full mt-2 py-1.5 px-3 rounded-lg bg-emerald-600/30 hover:bg-emerald-600/50 text-emerald-300 font-bold text-[11px] border border-emerald-500/40 flex items-center justify-center gap-1.5 transition-colors"
          >
            <CheckCircle className="w-3.5 h-3.5" />
            <span>Já adicionei à Tela de Início (Não mostrar mais)</span>
          </button>
        </div>
      )}
    </div>
  );
};
