import React, { useState } from 'react';
import { 
  X, TrendingUp, Film, PlusCircle, Check, Server, CreditCard, Tv, Globe, Key 
} from 'lucide-react';
import type { Dorama, Country, Genre, VideoSourceType } from '../types';

interface AdminPanelProps {
  onClose: () => void;
  onAddDorama: (dorama: Dorama) => void;
  pinpayCheckoutUrl: string;
  onUpdatePinpayUrl: (url: string) => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  onClose,
  onAddDorama,
  pinpayCheckoutUrl,
  onUpdatePinpayUrl,
}) => {
  const [activeTab, setActiveTab] = useState<'catalog' | 'pinpay' | 'metrics'>('catalog');
  
  // Financial metrics
  const [subscribersCount, setSubscribersCount] = useState(200);
  const subscriptionPrice = 15;
  const grossRevenue = subscribersCount * subscriptionPrice;
  const netProfit = grossRevenue;

  // New Dorama form state
  const [title, setTitle] = useState('');
  const [country, setCountry] = useState<Country>('China');
  const [streamType, setStreamType] = useState<VideoSourceType>('youtube');
  const [videoUrl, setVideoUrl] = useState('');
  const [synopsis, setSynopsis] = useState('');
  const [posterUrl, setPosterUrl] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  // PinPay settings
  const [tempPinpayUrl, setTempPinpayUrl] = useState(pinpayCheckoutUrl);
  const [pinpayToken, setPinpayToken] = useState('sk_live_pinpay_demo_782918237');
  const [pinpaySaved, setPinpaySaved] = useState(false);

  const handleSavePinpay = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdatePinpayUrl(tempPinpayUrl);
    setPinpaySaved(true);
    setTimeout(() => setPinpaySaved(false), 2000);
  };

  const handleCreateDorama = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title) return;

    const newDorama: Dorama = {
      id: `dorama-${Date.now()}`,
      title,
      originalTitle: title,
      synopsis: synopsis || 'Série oficial em alta no catálogo.',
      country,
      year: 2024,
      matchScore: 99,
      ageRating: '12+',
      genres: ['Romance', 'Drama'] as Genre[],
      posterUrl: posterUrl || 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=500&auto=format&fit=crop&q=80',
      bannerUrl: 'https://images.unsplash.com/photo-1514539079130-25950c84af65?w=1600&auto=format&fit=crop&q=80',
      episodesCount: 24,
      isDubbed: false,
      hasSubtitles: true,
      viewsCount: '1.4k',
      episodes: [
        {
          id: `ep1-${Date.now()}`,
          number: 1,
          title: 'Episódio 1: Estreia Oficial',
          duration: '45 min',
          thumbnail: posterUrl || 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=500&auto=format&fit=crop&q=80',
          videoUrl: videoUrl || 'https://www.youtube.com/watch?v=0yL9L6a4K0s',
          videoType: streamType,
          isFree: true,
          synopsis: 'Episódio 1 livre para degustação dos clientes.'
        },
        {
          id: `ep2-${Date.now()}`,
          number: 2,
          title: 'Episódio 2: VIP Bloqueado',
          duration: '45 min',
          thumbnail: posterUrl || 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=500&auto=format&fit=crop&q=80',
          videoUrl: videoUrl || 'https://www.youtube.com/watch?v=0yL9L6a4K0s',
          videoType: streamType,
          isFree: false,
          synopsis: 'Apenas membros VIP R$ 15 têm acesso liberado.'
        }
      ]
    };

    onAddDorama(newDorama);
    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md overflow-y-auto animate-in fade-in">
      <div 
        className="relative w-full max-w-3xl bg-[#0f111a] rounded-3xl overflow-hidden shadow-2xl border border-white/10 text-left my-auto p-6 sm:p-8 space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-2">
            <Server className="w-5 h-5 text-pink-400" />
            <div>
              <h2 className="text-lg sm:text-xl font-black text-white">Painel Administrativo Coração Dorameiro</h2>
              <p className="text-xs text-slate-400">Gerencie títulos, mini doramas 9:16 e o gateway PinPay</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-white/10 text-xs font-bold">
          <button
            onClick={() => setActiveTab('catalog')}
            className={`pb-2.5 px-4 flex items-center gap-1.5 border-b-2 transition-colors ${
              activeTab === 'catalog' ? 'border-pink-500 text-white' : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            <Film className="w-4 h-4 text-pink-400" />
            <span>Cadastrar Dorama / Stream</span>
          </button>

          <button
            onClick={() => setActiveTab('pinpay')}
            className={`pb-2.5 px-4 flex items-center gap-1.5 border-b-2 transition-colors ${
              activeTab === 'pinpay' ? 'border-blue-500 text-white' : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            <CreditCard className="w-4 h-4 text-blue-400" />
            <span>Configurar PinPay (R$ 15)</span>
          </button>

          <button
            onClick={() => setActiveTab('metrics')}
            className={`pb-2.5 px-4 flex items-center gap-1.5 border-b-2 transition-colors ${
              activeTab === 'metrics' ? 'border-emerald-500 text-white' : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            <TrendingUp className="w-4 h-4 text-emerald-400" />
            <span>Simulador de Lucro</span>
          </button>
        </div>

        {/* TAB 1: Cadastrar Dorama */}
        {activeTab === 'catalog' && (
          <form onSubmit={handleCreateDorama} className="space-y-4 text-xs">
            
            {/* Callout on Option 3: Official Streams */}
            <div className="p-3 bg-red-950/20 border border-red-500/20 rounded-xl text-slate-300 space-y-1">
              <div className="flex items-center gap-1.5 text-red-400 font-bold">
                <Tv className="w-4 h-4" />
                <span>Opção 3: Canais Oficiais Gratuitos (Tencent, iQIYI, KBS World)</span>
              </div>
              <p className="text-[11px] text-slate-400">
                Cole o link ou ID de qualquer dorama postado oficialmente no YouTube pelas produtoras. O app exibirá no player em tela cheia com legendas em português ativadas automaticamente e sem custo de servidor!
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-slate-400 font-semibold">Título do Dorama</label>
                <input
                  type="text"
                  placeholder="Ex: O Amor Mais Belo"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-pink-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-slate-400 font-semibold">País</label>
                <select
                  value={country}
                  onChange={(e) => setCountry(e.target.value as Country)}
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-pink-500"
                >
                  <option value="China">China (C-Drama - WeTV / iQIYI)</option>
                  <option value="Coreia do Sul">Coreia do Sul (K-Drama - KBS / SBS)</option>
                  <option value="Japão">Japão (J-Drama)</option>
                  <option value="Tailândia">Tailândia</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-slate-400 font-semibold">Tipo de Transmissão</label>
                <select
                  value={streamType}
                  onChange={(e) => setStreamType(e.target.value as VideoSourceType)}
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-pink-500"
                >
                  <option value="youtube">YouTube Oficial (Custo R$ 0 / Legenda PT inclusa)</option>
                  <option value="hls">Stream Direto Limpo HLS (.m3u8)</option>
                  <option value="mp4">Arquivo Direto MP4</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-slate-400 font-semibold">
                  {streamType === 'youtube' ? 'Link do YouTube ou ID do Vídeo' : 'URL do Stream .m3u8'}
                </label>
                <input
                  type="text"
                  placeholder={streamType === 'youtube' ? 'https://www.youtube.com/watch?v=...' : 'https://cdn.exemplo.com/stream.m3u8'}
                  value={videoUrl}
                  onChange={(e) => setVideoUrl(e.target.value)}
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-pink-500 font-mono text-[11px]"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-slate-400 font-semibold">URL da Capa (Opcional)</label>
              <input
                type="text"
                placeholder="https://..."
                value={posterUrl}
                onChange={(e) => setPosterUrl(e.target.value)}
                className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-pink-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-slate-400 font-semibold">Sinopse</label>
              <textarea
                rows={2}
                placeholder="Breve história do dorama..."
                value={synopsis}
                onChange={(e) => setSynopsis(e.target.value)}
                className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-pink-500 resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-pink-600 hover:bg-pink-500 text-white font-bold flex items-center justify-center gap-2 shadow-lg shadow-pink-600/30 transition-all text-sm"
            >
              {isSuccess ? (
                <>
                  <Check className="w-4 h-4 text-white" />
                  <span>Dorama Adicionado com Sucesso!</span>
                </>
              ) : (
                <>
                  <PlusCircle className="w-4 h-4" />
                  <span>Publicar Dorama no Catálogo</span>
                </>
              )}
            </button>
          </form>
        )}

        {/* TAB 2: Configurar PinPay */}
        {activeTab === 'pinpay' && (
          <form onSubmit={handleSavePinpay} className="space-y-4 text-xs">
            <div className="p-4 bg-blue-950/20 border border-blue-500/20 rounded-2xl space-y-2">
              <div className="flex items-center gap-2 text-blue-400 font-bold">
                <Globe className="w-4 h-4" />
                <span>Integração Oficial com PinPay (hub.usepinpay.com)</span>
              </div>
              <p className="text-slate-300 leading-relaxed text-[11px]">
                A PinPay oferece checkout de alta conversão para infoprodutos e assinaturas com Pix instantâneo e cartão.
              </p>
            </div>

            <div className="space-y-1">
              <label className="text-slate-400 font-semibold flex items-center justify-between">
                <span>Link do Checkout Criado na PinPay</span>
                <span className="text-[10px] text-pink-400">Ex: Produto VIP R$ 15,00</span>
              </label>
              <input
                type="text"
                placeholder="https://pay.usepinpay.com/seu-checkout-vip"
                value={tempPinpayUrl}
                onChange={(e) => setTempPinpayUrl(e.target.value)}
                className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2.5 text-white font-mono text-[11px] focus:outline-none focus:border-blue-500"
              />
              <p className="text-[10px] text-slate-500">
                Quando o cliente clicar em "Assinar R$ 15", ele será direcionado diretamente para esse checkout seguro.
              </p>
            </div>

            <div className="space-y-1">
              <label className="text-slate-400 font-semibold flex items-center gap-1">
                <Key className="w-3.5 h-3.5 text-amber-400" />
                <span>Chave Secreta da API (PINPAY_TOKEN - Opcional para backend)</span>
              </label>
              <input
                type="password"
                value={pinpayToken}
                onChange={(e) => setPinpayToken(e.target.value)}
                className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2.5 text-white font-mono text-[11px] focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="p-3 bg-black/30 border border-white/5 rounded-xl text-[11px] text-slate-400 space-y-1">
              <p className="font-bold text-white">Webhook de Aprovação Automática:</p>
              <p>URL para cadastrar no painel da PinPay: <code className="text-blue-300">https://seu-dominio.com/api/pinpay-webhook</code></p>
              <p>Evento escutado: <code className="text-emerald-400">payment_approved</code> (libera o VIP imediatamente).</p>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold flex items-center justify-center gap-2 shadow-lg shadow-blue-600/30 transition-all text-sm"
            >
              {pinpaySaved ? (
                <>
                  <Check className="w-4 h-4 text-white" />
                  <span>Configurações da PinPay Salvas!</span>
                </>
              ) : (
                <>
                  <Check className="w-4 h-4" />
                  <span>Salvar Dados da PinPay</span>
                </>
              )}
            </button>
          </form>
        )}

        {/* TAB 3: Simulador de Faturamento */}
        {activeTab === 'metrics' && (
          <div className="space-y-4">
            <div className="bg-white/[0.03] border border-white/5 rounded-2xl p-4 sm:p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-emerald-400" />
                  <span>Simulador de Lucro Líquido (R$ 15,00/mês com Opção 3)</span>
                </h3>
                <span className="text-xs text-slate-400 font-mono">
                  {subscribersCount} assinantes
                </span>
              </div>

              <input
                type="range"
                min="10"
                max="2000"
                step="10"
                value={subscribersCount}
                onChange={(e) => setSubscribersCount(parseInt(e.target.value))}
                className="w-full accent-emerald-500 bg-white/10 rounded cursor-pointer h-2"
              />

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-center text-xs">
                <div className="bg-black/30 p-3 rounded-xl border border-white/5">
                  <p className="text-slate-400 font-medium">Faturamento Bruto</p>
                  <p className="text-xl font-black text-white mt-1">
                    R$ {grossRevenue.toLocaleString('pt-BR')},00
                  </p>
                </div>

                <div className="bg-black/30 p-3 rounded-xl border border-white/5">
                  <p className="text-slate-400 font-medium">Custo Servidor Vídeo</p>
                  <p className="text-xl font-black text-emerald-400 mt-1">
                    R$ 0,00 <span className="text-[10px] text-slate-400 block font-normal">(Streams Oficiais)</span>
                  </p>
                </div>

                <div className="bg-emerald-500/10 p-3 rounded-xl border border-emerald-500/20">
                  <p className="text-emerald-300 font-semibold">Lucro Estimado</p>
                  <p className="text-xl font-black text-emerald-400 mt-1">
                    ~R$ {netProfit.toLocaleString('pt-BR')},00
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
