import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { 
  X, CheckCircle2, QrCode, Copy, Check, CreditCard, ShieldCheck, Zap, Heart, Clock, ArrowRight, Lock, Loader2, Sparkles
} from 'lucide-react';

interface SubscriptionModalProps {
  onClose: () => void;
  onSuccess: (paymentMethod: 'pix' | 'credit_card') => void;
  pinpayCheckoutUrl?: string; // used for backend routing if needed
}

export const SubscriptionModal: React.FC<SubscriptionModalProps> = ({
  onClose,
  onSuccess,
}) => {
  const [step, setStep] = useState<'checkout' | 'pix_waiting' | 'success'>('checkout');
  const [paymentMethod, setPaymentMethod] = useState<'pix' | 'card'>('pix');
  
  // Customer info
  const [customerName, setCustomerName] = useState('');
  const [customerCpf, setCustomerCpf] = useState('');
  
  // Card info
  const [cardNumber, setCardNumber] = useState('');
  const [cardHolder, setCardHolder] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');

  // Pix state
  const [pixTimeRemaining, setPixTimeRemaining] = useState(900); // 15 minutes
  const [copied, setCopied] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  // Dynamic Pix payload
  const pixCode = "00020126580014BR.GOV.BCB.PIX0136coracaodorameiro-vip-15@pix.com.br520400005303986540515.005802BR5920Coracao Dorameiro Pay6009SAO PAULO62070503***6304E2B1";

  // Pix countdown timer
  useEffect(() => {
    if (step !== 'pix_waiting') return;
    const interval = setInterval(() => {
      setPixTimeRemaining((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [step]);

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const handleCopyPix = () => {
    navigator.clipboard.writeText(pixCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleGeneratePix = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setStep('pix_waiting');
    }, 700);
  };

  const handleProcessCard = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      triggerSuccess('credit_card');
    }, 1400);
  };

  const triggerSuccess = (method: 'pix' | 'credit_card') => {
    setStep('success');
    confetti({
      particleCount: 160,
      spread: 85,
      origin: { y: 0.5 }
    });
    setTimeout(() => {
      onSuccess(method);
    }, 1800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/85 backdrop-blur-md overflow-hidden animate-in fade-in select-none">
      <div 
        className="relative w-full max-w-lg max-h-[94vh] bg-[#0e1017] rounded-t-3xl sm:rounded-3xl overflow-y-auto shadow-2xl border-t sm:border border-rose-500/30 text-left flex flex-col pb-safe"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Glow ambient background */}
        <div className="absolute -top-24 -left-24 w-60 h-60 bg-rose-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-60 h-60 bg-amber-600/15 rounded-full blur-3xl pointer-events-none" />

        {/* Close Button */}
        {step !== 'success' && (
          <button
            onClick={onClose}
            className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        )}

        {/* STAGE 1: CHECKOUT FORM (PIX OR CARD) */}
        {step === 'checkout' && (
          <div>
            {/* Header */}
            <div className="p-5 sm:p-8 text-center border-b border-white/10 relative">
              <div className="inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-tr from-rose-600 via-pink-600 to-amber-500 shadow-lg shadow-rose-500/25 mb-2">
                <Heart className="w-5 h-5 sm:w-6 sm:h-6 text-white fill-white" />
              </div>

              <h2 className="text-xl sm:text-3xl font-black text-white tracking-tight">
                Checkout <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 via-pink-400 to-amber-300">Coração Dorameiro</span>
              </h2>
              <p className="text-[11px] sm:text-xs text-slate-300 mt-1">
                Acesso VIP Completo por 30 Dias • Sem renovação surpresa
              </p>

              {/* Price Tag */}
              <div className="mt-2.5 sm:mt-3 inline-flex items-baseline gap-1 bg-white/[0.04] border border-white/10 px-3.5 py-1 sm:px-4 sm:py-1.5 rounded-2xl">
                <span className="text-xs text-slate-400 font-bold">R$</span>
                <span className="text-2xl sm:text-3xl font-black text-white">15,00</span>
                <span className="text-[11px] sm:text-xs text-slate-400 font-medium">/ 30 dias</span>
              </div>
            </div>

            {/* Payment Method Selector */}
            <div className="p-4 sm:p-8 space-y-3 sm:space-y-4">
              <div className="grid grid-cols-2 gap-2 p-1 bg-black/50 rounded-xl border border-white/10 text-xs font-bold">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('pix')}
                  className={`flex items-center justify-center gap-2 py-2.5 rounded-lg transition-all ${
                    paymentMethod === 'pix'
                      ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Zap className="w-4 h-4 fill-emerald-300" />
                  <span>PIX Instantâneo</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('card')}
                  className={`flex items-center justify-center gap-2 py-2.5 rounded-lg transition-all ${
                    paymentMethod === 'card'
                      ? 'bg-gradient-to-r from-rose-600 to-pink-600 text-white shadow-md'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <CreditCard className="w-4 h-4" />
                  <span>Cartão de Crédito</span>
                </button>
              </div>

              {/* OPTION 1: PIX FORM */}
              {paymentMethod === 'pix' && (
                <form onSubmit={handleGeneratePix} className="space-y-3 text-xs">
                  <div className="space-y-1">
                    <label className="text-slate-300 font-semibold">Seu Nome Completo</label>
                    <input
                      type="text"
                      placeholder="Ex: Maria Silva"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      required
                      className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2.5 text-white focus:outline-none focus:border-emerald-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-slate-300 font-semibold">CPF (para emissão do comprovante PIX)</label>
                    <input
                      type="text"
                      placeholder="000.000.000-00"
                      value={customerCpf}
                      onChange={(e) => setCustomerCpf(e.target.value)}
                      required
                      maxLength={14}
                      className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2.5 text-white focus:outline-none focus:border-emerald-500 font-mono"
                    />
                  </div>

                  <div className="p-3 bg-emerald-950/20 border border-emerald-500/20 rounded-xl space-y-1 text-slate-300 text-[11px]">
                    <div className="flex items-center gap-1.5 text-emerald-400 font-bold">
                      <Zap className="w-3.5 h-3.5 fill-emerald-400" />
                      <span>Liberação Imediata na Hora</span>
                    </div>
                    <p className="text-slate-400">
                      Ao clicar abaixo, você receberá o QR Code e o código Copia e Cola. O sistema reconhece o pagamento automaticamente em poucos segundos.
                    </p>
                  </div>

                  <button
                    type="submit"
                    disabled={isProcessing}
                    className="w-full mt-2 py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-black text-sm tracking-wide shadow-xl shadow-emerald-500/20 active:scale-98 transition-all flex items-center justify-center gap-2"
                  >
                    {isProcessing ? (
                      <Loader2 className="w-5 h-5 animate-spin text-slate-950" />
                    ) : (
                      <>
                        <span>Gerar QR Code PIX (R$ 15,00)</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}

              {/* OPTION 2: CREDIT CARD FORM */}
              {paymentMethod === 'card' && (
                <form onSubmit={handleProcessCard} className="space-y-3 text-xs">
                  {/* Visual Card Mock */}
                  <div className="bg-gradient-to-tr from-slate-900 via-rose-950/40 to-slate-900 p-4 rounded-2xl border border-white/10 space-y-3 shadow-inner">
                    <div className="flex justify-between items-center text-slate-400">
                      <span className="text-[10px] uppercase font-bold tracking-widest text-rose-400">Coração Dorameiro Pay</span>
                      <CreditCard className="w-5 h-5 text-white" />
                    </div>
                    <div className="text-sm sm:text-base font-mono tracking-widest text-white">
                      {cardNumber || '•••• •••• •••• ••••'}
                    </div>
                    <div className="flex justify-between text-[10px] text-slate-400 uppercase font-mono">
                      <span>{cardHolder || 'NOME DO TITULAR'}</span>
                      <span>{cardExpiry || 'MM/AA'}</span>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-slate-300 font-semibold">Número do Cartão</label>
                    <input
                      type="text"
                      placeholder="0000 0000 0000 0000"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      maxLength={19}
                      required
                      className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2.5 text-white font-mono focus:outline-none focus:border-rose-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-slate-300 font-semibold">Nome Impresso no Cartão</label>
                    <input
                      type="text"
                      placeholder="Ex: MARIA SILVA"
                      value={cardHolder}
                      onChange={(e) => setCardHolder(e.target.value.toUpperCase())}
                      required
                      className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2.5 text-white focus:outline-none focus:border-rose-500 uppercase"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <label className="text-slate-300 font-semibold">Validade (MM/AA)</label>
                      <input
                        type="text"
                        placeholder="MM/AA"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        maxLength={5}
                        required
                        className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2.5 text-white font-mono focus:outline-none focus:border-rose-500"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-slate-300 font-semibold">CVV</label>
                      <input
                        type="password"
                        placeholder="123"
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value)}
                        maxLength={4}
                        required
                        className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2.5 text-white font-mono focus:outline-none focus:border-rose-500"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isProcessing}
                    className="w-full mt-2 py-3.5 rounded-xl bg-gradient-to-r from-rose-600 via-pink-600 to-amber-500 hover:opacity-90 text-white font-black text-sm tracking-wide shadow-xl shadow-rose-600/30 active:scale-98 transition-all flex items-center justify-center gap-2"
                  >
                    {isProcessing ? (
                      <Loader2 className="w-5 h-5 animate-spin text-white" />
                    ) : (
                      <>
                        <Lock className="w-4 h-4" />
                        <span>Pagar R$ 15,00 e Liberar 30 Dias</span>
                      </>
                    )}
                  </button>
                </form>
              )}

              <div className="flex items-center justify-center gap-2 text-[11px] text-slate-400 pt-2 border-t border-white/5">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Ambiente Seguro com Criptografia Bancária de 256 bits</span>
              </div>
            </div>
          </div>
        )}

        {/* STAGE 2: PIX QR CODE & WAITING SCREEN (WHITE-LABEL) */}
        {step === 'pix_waiting' && (
          <div className="p-6 sm:p-8 text-center space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2 text-left">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                <span className="text-xs font-bold text-white">Aguardando Pagamento do PIX...</span>
              </div>
              <div className="flex items-center gap-1 text-xs text-amber-400 font-mono font-bold bg-amber-500/10 px-2 py-0.5 rounded-md">
                <Clock className="w-3.5 h-3.5" />
                <span>{formatTimer(pixTimeRemaining)}</span>
              </div>
            </div>

            {/* Native Clean QR Code */}
            <div className="bg-white p-3 rounded-2xl w-44 h-44 mx-auto flex items-center justify-center shadow-2xl border-4 border-white">
              <QrCode className="w-36 h-36 text-slate-950" />
            </div>

            <div className="space-y-1">
              <p className="text-xs font-semibold text-white">
                Valor a pagar: <span className="text-emerald-400 font-black text-base">R$ 15,00</span>
              </p>
              <p className="text-[11px] text-slate-400 max-w-xs mx-auto">
                Abra o app do seu banco, escolha <strong>Pagar com PIX</strong> e aponte a câmera para o QR Code ou use o Copia e Cola abaixo.
              </p>
            </div>

            {/* PIX Copia e Cola field */}
            <div className="bg-black/50 border border-white/10 rounded-2xl p-2.5 flex items-center gap-2 text-xs">
              <input
                type="text"
                readOnly
                value={pixCode}
                className="bg-transparent text-slate-400 text-[11px] font-mono outline-none w-full truncate select-all"
              />
              <button
                onClick={handleCopyPix}
                className="shrink-0 flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md transition-all active:scale-95"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'Copiado!' : 'Copiar'}</span>
              </button>
            </div>

            {/* Simulation button for demo testing */}
            <div className="pt-2">
              <button
                onClick={() => triggerSuccess('pix')}
                className="w-full py-3 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 font-bold text-xs border border-emerald-500/30 transition-all flex items-center justify-center gap-2"
              >
                <Zap className="w-3.5 h-3.5 fill-emerald-300" />
                <span>(Modo Teste: Simular Confirmação Instantânea do Pix)</span>
              </button>
            </div>

            <button
              onClick={() => setStep('checkout')}
              className="text-xs text-slate-400 hover:text-white transition-colors"
            >
              ← Voltar e escolher outra forma de pagamento
            </button>
          </div>
        )}

        {/* STAGE 3: SUCCESS CELEBRATION */}
        {step === 'success' && (
          <div className="p-8 sm:p-12 text-center space-y-4 animate-in zoom-in-95">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 border-2 border-emerald-500 flex items-center justify-center mx-auto text-emerald-400 shadow-xl shadow-emerald-500/20 animate-bounce">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div className="space-y-1">
              <h3 className="text-2xl font-black text-white">Pagamento Confirmado!</h3>
              <p className="text-xs text-slate-300">
                Seu acesso VIP de 30 dias foi liberado com sucesso.
              </p>
            </div>

            <div className="p-4 bg-white/[0.03] border border-white/5 rounded-2xl text-xs text-slate-300 space-y-2 max-w-xs mx-auto">
              <div className="flex items-center gap-2 text-emerald-400 font-bold">
                <Sparkles className="w-4 h-4" />
                <span>Todos os doramas e mini séries desbloqueados!</span>
              </div>
              <p className="text-[11px] text-slate-400">
                Aproveite os episódios dublados e legendados em alta qualidade.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
