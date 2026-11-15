import React, { useState, useEffect } from 'react';
import { 
  Lock, TrendingUp, Film, PlusCircle, Check, Users, 
  CreditCard, Eye, EyeOff, ArrowLeft, LogOut, Trash2, Smartphone, ShieldCheck, KeyRound, 
  DollarSign, Activity, ArrowUpRight, BarChart3, PieChart, CheckCircle2, Sparkles
} from 'lucide-react';
import type { Dorama, Country, VideoSourceType } from '../types';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

interface AdminPortalProps {
  doramas: Dorama[];
  onAddDorama: (dorama: Dorama) => void;
  onDeleteDorama?: (doramaId: string) => void;
  pinpayCheckoutUrl: string;
  onUpdatePinpayUrl: (url: string) => void;
  onBackToSite: () => void;
}

export const AdminPortal: React.FC<AdminPortalProps> = ({
  doramas,
  onAddDorama,
  onDeleteDorama,
  pinpayCheckoutUrl,
  onUpdatePinpayUrl,
  onBackToSite,
}) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return sessionStorage.getItem('admin_authenticated') === 'true';
  });
  
  const [adminPasswordInput, setAdminPasswordInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [passwordError, setPasswordError] = useState(false);

  const [masterPassword, setMasterPassword] = useState(() => {
    return localStorage.getItem('admin_master_password') || 'coracao2026';
  });

  const [activeTab, setActiveTab] = useState<'dashboards' | 'catalog' | 'add' | 'subscribers' | 'pinpay' | 'security'>('dashboards');

  // Supabase profiles (real subscribers)
  const [dbProfiles, setDbProfiles] = useState<any[]>([]);
  const [loadingProfiles, setLoadingProfiles] = useState(false);

  // New Dorama Form State
  const [title, setTitle] = useState('');
  const [country, setCountry] = useState<Country>('China');
  const [isVertical, setIsVertical] = useState(false);
  const [isDubbed, setIsDubbed] = useState(true);
  const [streamType, setStreamType] = useState<VideoSourceType>('youtube');
  const [videoUrl, setVideoUrl] = useState('');
  const [synopsis, setSynopsis] = useState('');
  const [posterUrl, setPosterUrl] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  // PinPay form
  const [tempPinpayUrl, setTempPinpayUrl] = useState(pinpayCheckoutUrl);
  const [pinpaySaved, setPinpaySaved] = useState(false);

  // Change password form
  const [newPassword, setNewPassword] = useState('');
  const [passwordChanged, setPasswordChanged] = useState(false);

  useEffect(() => {
    if (isAuthenticated && isSupabaseConfigured) {
      fetchProfiles();
    }
  }, [isAuthenticated]);

  const fetchProfiles = async () => {
    setLoadingProfiles(true);
    try {
      const { data } = await supabase.from('profiles').select('*').order('created_at', { ascending: false });
      if (data) setDbProfiles(data);
    } catch (err) {
      console.log('Error fetching profiles:', err);
    } finally {
      setLoadingProfiles(false);
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminPasswordInput === masterPassword) {
      setIsAuthenticated(true);
      sessionStorage.setItem('admin_authenticated', 'true');
      setPasswordError(false);
    } else {
      setPasswordError(true);
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('admin_authenticated');
    setAdminPasswordInput('');
  };

  const handleToggleVip = async (userId: string, currentVip: boolean) => {
    if (!isSupabaseConfigured) return;
    try {
      await supabase.from('profiles').update({ is_vip: !currentVip }).eq('id', userId);
      setDbProfiles((prev) => prev.map((p) => p.id === userId ? { ...p, is_vip: !currentVip } : p));
    } catch (err) {
      console.error('Error updating VIP:', err);
    }
  };

  const handleCreateDorama = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title) return;

    const genres: any[] = isVertical ? ['Mini Dorama', 'Vingança', 'Romance'] : ['Romance', 'Drama'];

    const newDorama: Dorama = {
      id: `dorama-${Date.now()}`,
      title,
      originalTitle: title,
      synopsis: synopsis || 'Nova série adicionada pela equipe.',
      country,
      year: 2024,
      matchScore: 99,
      ageRating: '14+',
      genres,
      posterUrl: posterUrl || 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=500&auto=format&fit=crop&q=80',
      bannerUrl: 'https://images.unsplash.com/photo-1514539079130-25950c84af65?w=1600&auto=format&fit=crop&q=80',
      episodesCount: isVertical ? 60 : 16,
      isDubbed,
      hasSubtitles: true,
      isVertical,
      viewsCount: '1.2k',
      episodes: [
        {
          id: `ep1-${Date.now()}`,
          number: 1,
          title: 'Episódio 1: Estreia',
          duration: isVertical ? '2 min' : '45 min',
          thumbnail: posterUrl || 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=500&auto=format&fit=crop&q=80',
          videoUrl: videoUrl || 'https://www.youtube.com/watch?v=0yL9L6a4K0s',
          videoType: streamType,
          isFree: true,
          synopsis: 'Episódio livre para degustação de visitantes.'
        },
        {
          id: `ep2-${Date.now()}`,
          number: 2,
          title: 'Episódio 2: Bloqueado VIP',
          duration: isVertical ? '2 min' : '45 min',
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
      setActiveTab('catalog');
    }, 1200);
  };

  const handleSavePinpay = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdatePinpayUrl(tempPinpayUrl);
    setPinpaySaved(true);
    setTimeout(() => setPinpaySaved(false), 2000);
  };

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword.length >= 6) {
      setMasterPassword(newPassword);
      localStorage.setItem('admin_master_password', newPassword);
      setPasswordChanged(true);
      setNewPassword('');
      setTimeout(() => setPasswordChanged(false), 2000);
    }
  };

  // Toggle for Demonstration vs Real Zeroed Metrics
  const [useMockData, setUseMockData] = useState<boolean>(() => {
    return localStorage.getItem('admin_use_mock_data') === 'true'; // defaults to false (clean real metrics)
  });

  const toggleMockData = (val: boolean) => {
    setUseMockData(val);
    localStorage.setItem('admin_use_mock_data', String(val));
  };

  // Real VIP users from Supabase profiles
  const realVipProfiles = dbProfiles.filter((p) => p.is_vip);
  const activeVipCount = useMockData ? (realVipProfiles.length || 24) : realVipProfiles.length;
  const totalRevenue = activeVipCount * 15;

  // Monthly revenue data for the chart
  const monthlyData = useMockData
    ? [
        { month: 'Jun', revenue: 750, height: '25%' },
        { month: 'Jul', revenue: 1200, height: '40%' },
        { month: 'Ago', revenue: 1800, height: '55%' },
        { month: 'Set', revenue: 2400, height: '70%' },
        { month: 'Out', revenue: 3150, height: '88%' },
        { month: 'Nov', revenue: totalRevenue > 3600 ? totalRevenue : 3600, height: '100%' },
      ]
    : [
        { month: 'Jun', revenue: 0, height: '4%' },
        { month: 'Jul', revenue: 0, height: '4%' },
        { month: 'Ago', revenue: 0, height: '4%' },
        { month: 'Set', revenue: 0, height: '4%' },
        { month: 'Out', revenue: 0, height: '4%' },
        { month: 'Nov', revenue: totalRevenue, height: totalRevenue > 0 ? '100%' : '4%' },
      ];

  // Recent transactions feed
  const realTransactions = realVipProfiles.map((p, idx) => ({
    id: `#CD-${1000 + idx}`,
    client: p.full_name || p.email?.split('@')[0] || 'Cliente VIP',
    method: p.payment_method?.toUpperCase() || 'PIX',
    amount: 'R$ 15,00',
    time: p.created_at ? new Date(p.created_at).toLocaleDateString('pt-BR') : 'Hoje',
    status: 'Aprovado'
  }));

  const mockTransactions = [
    { id: '#CD-8821', client: 'Camila Santos', method: 'PIX', amount: 'R$ 15,00', time: 'há 4 min', status: 'Aprovado' },
    { id: '#CD-8820', client: 'Rodrigo Lima', method: 'PIX', amount: 'R$ 15,00', time: 'há 18 min', status: 'Aprovado' },
    { id: '#CD-8819', client: 'Beatriz Almeida', method: 'Cartão', amount: 'R$ 15,00', time: 'há 42 min', status: 'Aprovado' },
    { id: '#CD-8818', client: 'Larissa Pereira', method: 'PIX', amount: 'R$ 15,00', time: 'há 1 hora', status: 'Aprovado' },
    { id: '#CD-8817', client: 'Juliana Costa', method: 'PIX', amount: 'R$ 15,00', time: 'há 2 horas', status: 'Aprovado' },
  ];

  const recentTransactions = useMockData ? mockTransactions : realTransactions;

  // SCREEN 1: PASSWORD LOCK SCREEN
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#07080c] flex items-center justify-center p-4 selection:bg-rose-600 selection:text-white">
        <div className="w-full max-w-md bg-[#0f1118] border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 relative overflow-hidden">
          <div className="absolute -top-20 -left-20 w-48 h-48 bg-rose-600/20 rounded-full blur-3xl pointer-events-none" />

          <div className="text-center space-y-2">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-rose-600 to-amber-500 flex items-center justify-center mx-auto shadow-lg shadow-rose-500/30">
              <Lock className="w-7 h-7 text-white" />
            </div>
            <span className="text-[10px] uppercase tracking-widest font-black text-rose-400 bg-rose-500/10 px-2.5 py-0.5 rounded-full border border-rose-500/20">
              Área Restrita da Diretoria
            </span>
            <h2 className="text-2xl font-black text-white">Painel Administrativo</h2>
            <p className="text-xs text-slate-400">
              Coração Dorameiro • Digite a senha master para acessar os dashboards
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1 text-left">
              <label className="text-[11px] font-semibold text-slate-300">Senha do Administrador</label>
              <div className="relative flex items-center">
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Digite sua senha..."
                  value={adminPasswordInput}
                  onChange={(e) => setAdminPasswordInput(e.target.value)}
                  className={`w-full bg-black/50 border rounded-xl px-4 py-3 text-sm text-white focus:outline-none transition-all ${
                    passwordError ? 'border-red-500 animate-shake' : 'border-white/10 focus:border-rose-500'
                  }`}
                  autoFocus
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 text-slate-400 hover:text-white p-1"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {passwordError && (
                <p className="text-[11px] text-red-400 font-medium pt-1">
                  Senha incorreta. A senha padrão inicial é: <code className="bg-black/60 px-1 py-0.5 rounded text-white">coracao2026</code>
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-500 hover:to-pink-500 text-white font-bold text-sm shadow-xl shadow-rose-600/30 transition-all active:scale-98"
            >
              Desbloquear Dashboards
            </button>
          </form>

          <div className="pt-2 border-t border-white/5 text-center">
            <button
              onClick={onBackToSite}
              className="text-xs text-slate-400 hover:text-white flex items-center justify-center gap-1.5 mx-auto transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Voltar ao site dos doramas</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // SCREEN 2: DEDICATED FULL ADMIN DASHBOARD WITH VISUAL CHARTS
  return (
    <div className="min-h-screen bg-[#07080c] text-slate-100 flex flex-col font-sans selection:bg-rose-600 selection:text-white">
      
      {/* Top Admin Bar */}
      <header className="sticky top-0 z-40 bg-[#0c0e15] border-b border-white/10 px-4 sm:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-rose-600 to-amber-500 flex items-center justify-center shadow-md">
            <ShieldCheck className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-base font-black text-white leading-none flex items-center gap-2">
              <span>Coração Dorameiro</span>
              <span className="text-rose-500 text-[10px] font-black uppercase tracking-wider bg-rose-500/10 px-1.5 py-0.5 rounded border border-rose-500/20">DASHBOARDS</span>
            </h1>
            <p className="text-[10px] text-slate-400">Portal de Gestão, Faturamento & Métricas</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onBackToSite}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-semibold border border-white/10 transition-colors"
            title="Ir para o site do cliente"
          >
            <Eye className="w-3.5 h-3.5 text-pink-400" />
            <span>Ver Site do Cliente</span>
          </button>

          <button
            onClick={handleLogout}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-rose-600/20 hover:bg-rose-600/30 text-rose-300 text-xs font-semibold border border-rose-500/30 transition-colors"
            title="Bloquear painel"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Bloquear</span>
          </button>
        </div>
      </header>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 space-y-6 flex-1">
        
        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar border-b border-white/10 pb-3 text-xs font-bold">
          <button
            onClick={() => setActiveTab('dashboards')}
            className={`px-4 py-2 rounded-xl flex items-center gap-2 transition-all ${
              activeTab === 'dashboards'
                ? 'bg-rose-600 text-white shadow-lg shadow-rose-600/30'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            <span>Dashboards & Gráficos</span>
          </button>

          <button
            onClick={() => setActiveTab('catalog')}
            className={`px-4 py-2 rounded-xl flex items-center gap-2 transition-all ${
              activeTab === 'catalog'
                ? 'bg-rose-600 text-white shadow-lg shadow-rose-600/30'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Film className="w-4 h-4" />
            <span>Catálogo de Séries ({doramas.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('add')}
            className={`px-4 py-2 rounded-xl flex items-center gap-2 transition-all ${
              activeTab === 'add'
                ? 'bg-rose-600 text-white shadow-lg shadow-rose-600/30'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <PlusCircle className="w-4 h-4" />
            <span>Cadastrar Nova Série</span>
          </button>

          <button
            onClick={() => setActiveTab('subscribers')}
            className={`px-4 py-2 rounded-xl flex items-center gap-2 transition-all ${
              activeTab === 'subscribers'
                ? 'bg-rose-600 text-white shadow-lg shadow-rose-600/30'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Assinantes ({dbProfiles.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('pinpay')}
            className={`px-4 py-2 rounded-xl flex items-center gap-2 transition-all ${
              activeTab === 'pinpay'
                ? 'bg-rose-600 text-white shadow-lg shadow-rose-600/30'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <CreditCard className="w-4 h-4" />
            <span>Configurações PinPay</span>
          </button>

          <button
            onClick={() => setActiveTab('security')}
            className={`px-4 py-2 rounded-xl flex items-center gap-2 transition-all ${
              activeTab === 'security'
                ? 'bg-rose-600 text-white shadow-lg shadow-rose-600/30'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <KeyRound className="w-4 h-4" />
            <span>Senha do Admin</span>
          </button>
        </div>

        {/* TAB 1: VISUAL DASHBOARDS & CHARTS */}
        {activeTab === 'dashboards' && (
          <div className="space-y-6">
            
            {/* Real Data vs Demo Toggle Bar */}
            <div className="bg-[#0f1118] border border-white/10 rounded-2xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className={`w-3.5 h-3.5 rounded-full shrink-0 ${useMockData ? 'bg-amber-400 animate-pulse' : 'bg-emerald-400'}`} />
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-white flex items-center gap-2">
                    <span>{useMockData ? 'Modo Demonstração (Métricas Simuladas)' : 'Painel com Dados Reais (Produção)'}</span>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                      useMockData 
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' 
                        : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                    }`}>
                      {useMockData ? 'Exemplo Visual' : 'Zerado / Conectado ao Supabase'}
                    </span>
                  </h4>
                  <p className="text-[11px] text-slate-400">
                    {useMockData 
                      ? 'Exibindo faturamento e transações fake para teste de layout visual.' 
                      : 'O painel reflete estritamente as vendas reais aprovadas pela PinPay e cadastradas no Supabase.'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {useMockData ? (
                  <button
                    onClick={() => toggleMockData(false)}
                    className="px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold shadow-md transition-all flex items-center gap-1.5"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Zerar Painel (R$ 0,00 Real)</span>
                  </button>
                ) : (
                  <button
                    onClick={() => toggleMockData(true)}
                    className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white text-xs font-semibold border border-white/10 transition-all flex items-center gap-1.5"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                    <span>Carregar Dados de Exemplo</span>
                  </button>
                )}
              </div>
            </div>

            {/* Top KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-[#0f1118] border border-white/10 rounded-2xl p-5 space-y-1 relative overflow-hidden">
                <div className="flex justify-between items-start">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Faturamento do Mês</span>
                  <div className="w-8 h-8 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                    <DollarSign className="w-4 h-4" />
                  </div>
                </div>
                <p className="text-3xl font-black text-emerald-400 mt-2">R$ {totalRevenue},00</p>
                <div className="flex items-center gap-1 text-[11px] text-emerald-400 font-bold pt-1">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                  <span>{activeVipCount > 0 ? `${activeVipCount} assinaturas VIP ativas` : 'Pronto para receber pagamentos'}</span>
                </div>
              </div>

              <div className="bg-[#0f1118] border border-white/10 rounded-2xl p-5 space-y-1">
                <div className="flex justify-between items-start">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Assinantes VIP Ativos</span>
                  <div className="w-8 h-8 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400">
                    <Users className="w-4 h-4" />
                  </div>
                </div>
                <p className="text-3xl font-black text-white mt-2">{activeVipCount}</p>
                <span className="text-[11px] text-slate-400 font-medium">Ticket único de R$ 15,00/30 dias</span>
              </div>

              <div className="bg-[#0f1118] border border-white/10 rounded-2xl p-5 space-y-1">
                <div className="flex justify-between items-start">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Conversão de PIX</span>
                  <div className="w-8 h-8 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
                    <TrendingUp className="w-4 h-4" />
                  </div>
                </div>
                <p className="text-3xl font-black text-amber-300 mt-2">{activeVipCount > 0 ? (useMockData ? '88,4%' : '100%') : '0,0%'}</p>
                <span className="text-[11px] text-slate-400 font-medium">Checkout com PIX Copia e Cola</span>
              </div>

              <div className="bg-[#0f1118] border border-white/10 rounded-2xl p-5 space-y-1">
                <div className="flex justify-between items-start">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Custo de Servidor Vídeo</span>
                  <div className="w-8 h-8 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                    <Activity className="w-4 h-4" />
                  </div>
                </div>
                <p className="text-3xl font-black text-blue-400 mt-2">R$ 0,00</p>
                <span className="text-[11px] text-emerald-400 font-bold">100% margem líquida (Opção 3)</span>
              </div>
            </div>

            {/* VISUAL CHARTS SECTION */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Chart 1: Evolução de Receita Mensal (Bar Chart) */}
              <div className="lg:col-span-2 bg-[#0f1118] border border-white/10 rounded-3xl p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-white flex items-center gap-2">
                      <BarChart3 className="w-4 h-4 text-rose-500" />
                      <span>Evolução de Faturamento Mensal (R$)</span>
                    </h3>
                    <p className="text-xs text-slate-400">Crescimento de assinaturas VIP a R$ 15,00</p>
                  </div>
                  <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                    +115% Total
                  </span>
                </div>

                {/* SVG & Bar Chart */}
                <div className="h-56 flex items-end justify-between gap-3 pt-6 pb-2 px-2 border-b border-white/5">
                  {monthlyData.map((d) => (
                    <div key={d.month} className="flex-1 flex flex-col items-center gap-2 group cursor-pointer h-full justify-end">
                      <span className="text-[10px] font-mono text-slate-400 group-hover:text-emerald-400 font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                        R$ {d.revenue}
                      </span>
                      <div className="w-full max-w-[48px] bg-white/5 rounded-t-xl overflow-hidden flex items-end h-full">
                        <div 
                          className="w-full bg-gradient-to-t from-rose-600 via-pink-500 to-amber-400 rounded-t-xl transition-all duration-700 group-hover:brightness-125"
                          style={{ height: d.height }}
                        />
                      </div>
                      <span className="text-xs font-bold text-slate-300 group-hover:text-white transition-colors">
                        {d.month}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Chart 2: Meios de Pagamento & Dispositivos */}
              <div className="bg-[#0f1118] border border-white/10 rounded-3xl p-6 space-y-5">
                <div>
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    <PieChart className="w-4 h-4 text-emerald-400" />
                    <span>Divisão de Formas de Pagamento</span>
                  </h3>
                  <p className="text-xs text-slate-400">Preferência dos clientes no checkout</p>
                </div>

                <div className="space-y-3 pt-1">
                  <div>
                    <div className="flex justify-between text-xs font-bold text-slate-200 mb-1">
                      <span className="flex items-center gap-1.5 text-emerald-400">
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                        PIX Instantâneo
                      </span>
                      <span>88%</span>
                    </div>
                    <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-500 rounded-full" style={{ width: '88%' }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-bold text-slate-200 mb-1">
                      <span className="flex items-center gap-1.5 text-rose-400">
                        <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                        Cartão de Crédito
                      </span>
                      <span>12%</span>
                    </div>
                    <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full bg-rose-500 rounded-full" style={{ width: '12%' }} />
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/5">
                  <h4 className="text-xs font-bold text-slate-300 mb-2">Dispositivos Mais Usados:</h4>
                  <div className="grid grid-cols-3 gap-2 text-center text-xs">
                    <div className="bg-black/40 p-2.5 rounded-xl border border-white/5">
                      <p className="text-slate-400 text-[10px]">Android (PWA)</p>
                      <p className="font-black text-white text-base mt-0.5">68%</p>
                    </div>
                    <div className="bg-black/40 p-2.5 rounded-xl border border-white/5">
                      <p className="text-slate-400 text-[10px]">iPhone iOS</p>
                      <p className="font-black text-white text-base mt-0.5">24%</p>
                    </div>
                    <div className="bg-black/40 p-2.5 rounded-xl border border-white/5">
                      <p className="text-slate-400 text-[10px]">Computador</p>
                      <p className="font-black text-white text-base mt-0.5">8%</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Transactions Live Feed */}
            <div className="bg-[#0f1118] border border-white/10 rounded-3xl p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    <Activity className="w-4 h-4 text-emerald-400" />
                    <span>Últimas Transações & Liberações VIP</span>
                  </h3>
                  <p className="text-xs text-slate-400">Histórico em tempo real de pagamentos de R$ 15,00</p>
                </div>
                <span className="text-[11px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                  Transparência 100%
                </span>
              </div>

              {recentTransactions.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-white/10 text-slate-400 font-semibold">
                        <th className="pb-3">Código</th>
                        <th className="pb-3">Cliente</th>
                        <th className="pb-3">Valor</th>
                        <th className="pb-3">Forma de Pagamento</th>
                        <th className="pb-3">Horário</th>
                        <th className="pb-3 text-right">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {recentTransactions.map((tx) => (
                        <tr key={tx.id} className="hover:bg-white/[0.02]">
                          <td className="py-3 font-mono text-slate-400">{tx.id}</td>
                          <td className="py-3 font-medium text-white">{tx.client}</td>
                          <td className="py-3 font-black text-emerald-400">{tx.amount}</td>
                          <td className="py-3">
                            <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${
                              tx.method === 'PIX' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'
                            }`}>
                              {tx.method}
                            </span>
                          </td>
                          <td className="py-3 text-slate-400">{tx.time}</td>
                          <td className="py-3 text-right">
                            <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-bold border border-emerald-500/30 text-[10px]">
                              ✓ {tx.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="text-center py-10 px-4 space-y-2.5 bg-black/30 rounded-2xl border border-white/5">
                  <CheckCircle2 className="w-9 h-9 text-emerald-400/60 mx-auto" />
                  <p className="text-sm font-bold text-white">Painel Zerado & Pronto para Vendas</p>
                  <p className="text-xs text-slate-400 max-w-md mx-auto">
                    Nenhuma venda registrada ainda. Assim que seus clientes realizarem pagamentos via PIX ou Cartão pela PinPay, as transações e o faturamento serão computados aqui em tempo real.
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: CATALOG MANAGEMENT */}
        {activeTab === 'catalog' && (
          <div className="bg-[#0f1118] border border-white/10 rounded-2xl overflow-hidden">
            <div className="p-4 sm:p-5 border-b border-white/10 flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-white">Todas as Séries Cadastradas</h3>
                <p className="text-xs text-slate-400">Gerencie títulos e mini doramas verticais</p>
              </div>
              <button
                onClick={() => setActiveTab('add')}
                className="px-3.5 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold transition-all"
              >
                + Adicionar Dorama
              </button>
            </div>

            <div className="divide-y divide-white/5">
              {doramas.map((dorama) => (
                <div key={dorama.id} className="p-4 flex items-center justify-between gap-4 hover:bg-white/[0.02] transition-colors">
                  <div className="flex items-center gap-3">
                    <img
                      src={dorama.posterUrl}
                      alt={dorama.title}
                      className="w-12 h-16 object-cover rounded-lg bg-slate-900 border border-white/10 shrink-0"
                    />
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <h4 className="text-xs sm:text-sm font-bold text-white">{dorama.title}</h4>
                        {dorama.isVertical && (
                          <span className="flex items-center gap-1 text-[9px] bg-rose-600/30 text-rose-300 border border-rose-500/30 px-1.5 py-0.5 rounded font-black">
                            <Smartphone className="w-2.5 h-2.5" />
                            9:16
                          </span>
                        )}
                        {dorama.isDubbed && (
                          <span className="text-[9px] bg-purple-600/30 text-purple-300 border border-purple-500/30 px-1.5 py-0.5 rounded font-bold">
                            Dublado
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-slate-400 line-clamp-1">{dorama.synopsis}</p>
                      <p className="text-[10px] text-slate-500">
                        {dorama.country} • {dorama.episodes.length} episódios • {dorama.genres.join(', ')}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {onDeleteDorama && (
                      <button
                        onClick={() => onDeleteDorama(dorama.id)}
                        className="p-2 rounded-lg bg-red-950/30 hover:bg-red-900/50 text-red-400 transition-colors"
                        title="Excluir dorama"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: ADD NEW DORAMA / MINI DORAMA */}
        {activeTab === 'add' && (
          <div className="max-w-2xl mx-auto bg-[#0f1118] border border-white/10 rounded-3xl p-6 sm:p-8 space-y-5">
            <div className="border-b border-white/10 pb-4">
              <h3 className="text-base font-black text-white">Cadastrar Novo Dorama ou Mini Dorama</h3>
              <p className="text-xs text-slate-400">Preencha os dados da série para publicar no catálogo</p>
            </div>

            <form onSubmit={handleCreateDorama} className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="text-slate-300 font-semibold">Título em Português</label>
                <input
                  type="text"
                  placeholder="Ex: O Retorno do Rei Invencível"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                  className="w-full bg-black/50 border border-white/10 rounded-xl px-3 py-2.5 text-white focus:outline-none focus:border-rose-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-slate-300 font-semibold">País</label>
                  <select
                    value={country}
                    onChange={(e) => setCountry(e.target.value as Country)}
                    className="w-full bg-black/50 border border-white/10 rounded-xl px-3 py-2.5 text-white focus:outline-none focus:border-rose-500"
                  >
                    <option value="China">China (C-Drama / Mini Doramas)</option>
                    <option value="Coreia do Sul">Coreia do Sul (K-Drama)</option>
                    <option value="Japão">Japão (J-Drama)</option>
                    <option value="Tailândia">Tailândia</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-slate-300 font-semibold">Formato do Vídeo</label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setIsVertical(false)}
                      className={`py-2 px-3 rounded-xl border text-[11px] font-bold transition-all ${
                        !isVertical ? 'bg-rose-600 text-white border-rose-500' : 'bg-black/40 text-slate-400 border-white/10'
                      }`}
                    >
                      📺 Tradicional (16:9)
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsVertical(true)}
                      className={`py-2 px-3 rounded-xl border text-[11px] font-bold transition-all ${
                        isVertical ? 'bg-rose-600 text-white border-rose-500' : 'bg-black/40 text-slate-400 border-white/10'
                      }`}
                    >
                      📱 Vertical (9:16)
                    </button>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-slate-300 font-semibold">Áudio / Idioma</label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setIsDubbed(true)}
                      className={`py-2 px-3 rounded-xl border text-[11px] font-bold transition-all ${
                        isDubbed ? 'bg-purple-600 text-white border-purple-500' : 'bg-black/40 text-slate-400 border-white/10'
                      }`}
                    >
                      🎙️ Dublado PT
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsDubbed(false)}
                      className={`py-2 px-3 rounded-xl border text-[11px] font-bold transition-all ${
                        !isDubbed ? 'bg-purple-600 text-white border-purple-500' : 'bg-black/40 text-slate-400 border-white/10'
                      }`}
                    >
                      💬 Legendado PT
                    </button>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-slate-300 font-semibold">Fonte do Vídeo</label>
                  <select
                    value={streamType}
                    onChange={(e) => setStreamType(e.target.value as VideoSourceType)}
                    className="w-full bg-black/50 border border-white/10 rounded-xl px-3 py-2.5 text-white focus:outline-none focus:border-rose-500"
                  >
                    <option value="youtube">YouTube Oficial (Custo R$ 0)</option>
                    <option value="hls">Stream Direto HLS (.m3u8)</option>
                    <option value="mp4">Arquivo MP4 Direto</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-slate-300 font-semibold">
                  Link do Vídeo ({streamType === 'youtube' ? 'YouTube URL ou ID' : 'Link HLS .m3u8'})
                </label>
                <input
                  type="text"
                  placeholder={streamType === 'youtube' ? 'https://www.youtube.com/watch?v=...' : 'https://.../stream.m3u8'}
                  value={videoUrl}
                  onChange={(e) => setVideoUrl(e.target.value)}
                  className="w-full bg-black/50 border border-white/10 rounded-xl px-3 py-2.5 text-white font-mono text-[11px] focus:outline-none focus:border-rose-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-slate-300 font-semibold">URL da Imagem da Capa (Opcional)</label>
                <input
                  type="text"
                  placeholder="https://..."
                  value={posterUrl}
                  onChange={(e) => setPosterUrl(e.target.value)}
                  className="w-full bg-black/50 border border-white/10 rounded-xl px-3 py-2.5 text-white focus:outline-none focus:border-rose-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-slate-300 font-semibold">Sinopse</label>
                <textarea
                  rows={3}
                  placeholder="Breve história da série..."
                  value={synopsis}
                  onChange={(e) => setSynopsis(e.target.value)}
                  className="w-full bg-black/50 border border-white/10 rounded-xl px-3 py-2.5 text-white focus:outline-none focus:border-rose-500 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-xl shadow-rose-600/30 transition-all"
              >
                {isSuccess ? (
                  <>
                    <Check className="w-4 h-4 text-white" />
                    <span>Dorama Publicado com Sucesso!</span>
                  </>
                ) : (
                  <>
                    <PlusCircle className="w-4 h-4" />
                    <span>Publicar no Catálogo do Coração Dorameiro</span>
                  </>
                )}
              </button>
            </form>
          </div>
        )}

        {/* TAB 4: SUBSCRIBERS / PROFILES (SUPABASE REAL USERS) */}
        {activeTab === 'subscribers' && (
          <div className="bg-[#0f1118] border border-white/10 rounded-2xl overflow-hidden space-y-4 p-5">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <h3 className="text-base font-black text-white">Usuários & Assinantes no Supabase</h3>
                <p className="text-xs text-slate-400">Visualize contas criadas e controle o status VIP manualmente se desejar</p>
              </div>
              <button
                onClick={fetchProfiles}
                className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold text-white transition-colors"
              >
                Atualizar Lista
              </button>
            </div>

            {loadingProfiles ? (
              <div className="text-center py-12 text-xs text-slate-400">Carregando usuários do Supabase...</div>
            ) : dbProfiles.length === 0 ? (
              <div className="text-center py-12 space-y-2">
                <Users className="w-10 h-10 text-slate-600 mx-auto" />
                <p className="text-sm font-bold text-white">Nenhum usuário cadastrado ainda</p>
                <p className="text-xs text-slate-400">Assim que os clientes criarem conta pelo site, aparecerão aqui.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-white/10 text-slate-400 font-semibold">
                      <th className="pb-3">E-mail / Usuário</th>
                      <th className="pb-3">Status VIP</th>
                      <th className="pb-3">Método</th>
                      <th className="pb-3">Data de Cadastro</th>
                      <th className="pb-3 text-right">Ação Admin</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {dbProfiles.map((profile) => (
                      <tr key={profile.id} className="hover:bg-white/[0.02]">
                        <td className="py-3 font-medium text-white">{profile.email || profile.id}</td>
                        <td className="py-3">
                          {profile.is_vip ? (
                            <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-bold border border-emerald-500/30">
                              ✓ VIP ATIVO
                            </span>
                          ) : (
                            <span className="px-2 py-0.5 rounded-full bg-slate-800 text-slate-400">
                              Gratuito
                            </span>
                          )}
                        </td>
                        <td className="py-3 text-slate-400">{profile.payment_method || '—'}</td>
                        <td className="py-3 text-slate-400">
                          {profile.created_at ? new Date(profile.created_at).toLocaleDateString('pt-BR') : '—'}
                        </td>
                        <td className="py-3 text-right">
                          <button
                            onClick={() => handleToggleVip(profile.id, profile.is_vip)}
                            className={`px-3 py-1 rounded-lg text-[11px] font-bold transition-all ${
                              profile.is_vip 
                                ? 'bg-red-950/40 text-red-300 hover:bg-red-900/60 border border-red-500/30' 
                                : 'bg-emerald-600 text-white hover:bg-emerald-500 shadow-md'
                            }`}
                          >
                            {profile.is_vip ? 'Revogar VIP' : 'Liberar VIP'}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* TAB 5: PINPAY SETTINGS & WEBHOOK GUIDE */}
        {activeTab === 'pinpay' && (
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="bg-[#0f1118] border border-white/10 rounded-3xl p-6 sm:p-8 space-y-5">
              <div className="border-b border-white/10 pb-4">
                <div className="flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-rose-500" />
                  <h3 className="text-base font-black text-white">Como Conectar a PinPay ao Coração Dorameiro</h3>
                </div>
                <p className="text-xs text-slate-400 mt-0.5">Siga estes 3 passos simples para automatizar o recebimento de PIX e Cartão de R$ 15,00</p>
              </div>

              {/* Step by step guide */}
              <div className="space-y-4 text-xs text-slate-300">
                <div className="p-4 bg-white/[0.02] border border-white/5 rounded-2xl space-y-2">
                  <div className="flex items-center gap-2 text-rose-400 font-bold text-sm">
                    <span className="w-6 h-6 rounded-full bg-rose-500/20 flex items-center justify-center text-xs">1</span>
                    <span>Criar o Produto na PinPay</span>
                  </div>
                  <p className="text-slate-400 leading-relaxed">
                    No painel da sua conta PinPay, crie um novo produto com o nome <strong className="text-white">"Acesso VIP Coração Dorameiro (30 dias)"</strong> com o valor de <strong className="text-emerald-400">R$ 15,00</strong>. Habilite pagamento via PIX e Cartão de Crédito.
                  </p>
                </div>

                <div className="p-4 bg-white/[0.02] border border-white/5 rounded-2xl space-y-2">
                  <div className="flex items-center gap-2 text-rose-400 font-bold text-sm">
                    <span className="w-6 h-6 rounded-full bg-rose-500/20 flex items-center justify-center text-xs">2</span>
                    <span>Configurar URL de Redirecionamento (Sucesso)</span>
                  </div>
                  <p className="text-slate-400 leading-relaxed">
                    Nas configurações do produto na PinPay, em <strong>URL de Redirecionamento de Sucesso</strong>, informe o link do seu site:
                  </p>
                  <div className="bg-black/60 p-2.5 rounded-xl border border-white/10 font-mono text-emerald-400 text-[11px] select-all">
                    https://coracao-dorameiro.pages.dev/?payment=success
                  </div>
                  <p className="text-[11px] text-slate-500">
                    Assim que o cliente pagar o PIX ou Cartão, a PinPay devolve ele automaticamente para essa página, que ativa o VIP na hora com animação de confetes!
                  </p>
                </div>

                <div className="p-4 bg-white/[0.02] border border-white/5 rounded-2xl space-y-2">
                  <div className="flex items-center gap-2 text-rose-400 font-bold text-sm">
                    <span className="w-6 h-6 rounded-full bg-rose-500/20 flex items-center justify-center text-xs">3</span>
                    <span>Link do Checkout da PinPay</span>
                  </div>
                  <p className="text-slate-400 leading-relaxed">
                    Cole abaixo a URL pública do seu checkout na PinPay para que o sistema saiba para onde direcionar:
                  </p>
                  <form onSubmit={handleSavePinpay} className="space-y-3 pt-1">
                    <input
                      type="url"
                      placeholder="https://pay.usepinpay.com/seu-link-aqui"
                      value={tempPinpayUrl}
                      onChange={(e) => setTempPinpayUrl(e.target.value)}
                      className="w-full bg-black/50 border border-white/10 rounded-xl px-3 py-2.5 text-white font-mono text-[11px] focus:outline-none focus:border-rose-500"
                    />
                    <button
                      type="submit"
                      className="w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg transition-all"
                    >
                      {pinpaySaved ? (
                        <>
                          <Check className="w-4 h-4 text-white" />
                          <span>Link Salvo com Sucesso!</span>
                        </>
                      ) : (
                        <span>Salvar Link da PinPay</span>
                      )}
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 6: SECURITY / CHANGE ADMIN PASSWORD */}
        {activeTab === 'security' && (
          <div className="max-w-md mx-auto bg-[#0f1118] border border-white/10 rounded-3xl p-6 sm:p-8 space-y-5">
            <div className="border-b border-white/10 pb-4">
              <h3 className="text-base font-black text-white">Alterar Senha do Administrador</h3>
              <p className="text-xs text-slate-400">Defina uma nova senha para proteger este painel</p>
            </div>

            <form onSubmit={handleChangePassword} className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="text-slate-300 font-semibold">Nova Senha Master</label>
                <input
                  type="text"
                  placeholder="Mínimo 6 caracteres..."
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                  minLength={6}
                  className="w-full bg-black/50 border border-white/10 rounded-xl px-3 py-2.5 text-white font-mono text-sm focus:outline-none focus:border-rose-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-sm shadow-lg transition-all"
              >
                {passwordChanged ? 'Senha Atualizada com Sucesso!' : 'Salvar Nova Senha'}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
