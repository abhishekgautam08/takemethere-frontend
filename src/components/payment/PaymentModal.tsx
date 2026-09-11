'use client';

import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import {
  X,
  CheckCircle2,
  Lock,
  Sparkles,
  CreditCard,
  QrCode,
  Building2,
  ShieldCheck,
  Loader2,
  ArrowRight,
  Zap,
} from 'lucide-react';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (creditsAdded: number) => void;
  destinationName?: string;
}

export function PaymentModal({
  isOpen,
  onClose,
  onSuccess,
  destinationName,
}: PaymentModalProps) {
  const { purchaseCredit } = useAuth();

  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'netbanking'>('upi');
  const [upiId, setUpiId] = useState('user@okaxis');
  const [cardNumber, setCardNumber] = useState('•••• •••• •••• 4242');
  const [isProcessing, setIsProcessing] = useState(false);
  const [successReceipt, setSuccessReceipt] = useState<any | null>(null);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handlePay = async () => {
    setError(null);
    setIsProcessing(true);
    try {
      // Simulate real-world network payment authorization
      const res = await purchaseCredit(1, paymentMethod);
      setSuccessReceipt(res);
      setTimeout(() => {
        onSuccess(res.creditsAdded || 1);
      }, 1400);
    } catch (err: any) {
      setError(err.message || 'Payment processing failed. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-lg rounded-3xl bg-[#0a0f1d] border border-white/[0.12] shadow-[0_25px_70px_-15px_rgba(0,0,0,0.9),0_0_40px_rgba(16,185,129,0.15)] overflow-hidden">
        {/* Glow ambient */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 blur-[100px] pointer-events-none -z-10" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-500/10 blur-[100px] pointer-events-none -z-10" />

        {/* Close Button */}
        <button
          onClick={onClose}
          disabled={isProcessing}
          className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-white bg-white/[0.04] hover:bg-white/[0.08] transition-colors border border-white/[0.06] disabled:opacity-50"
        >
          <X className="w-4 h-4" />
        </button>

        {successReceipt ? (
          /* Payment Success State */
          <div className="p-8 sm:p-10 text-center space-y-5 animate-scale-up">
            <div className="w-20 h-20 rounded-3xl bg-emerald-500/20 border-2 border-emerald-400 text-emerald-400 flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/20 animate-bounce">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div>
              <span className="text-[10px] font-black uppercase tracking-widest text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                Payment Verified
              </span>
              <h3 className="text-2xl font-black text-white mt-3">₹50 Paid Successfully!</h3>
              <p className="text-xs text-slate-400 mt-1.5 max-w-sm mx-auto">
                1 Itinerary credit has been added to your account. Generating your itinerary now...
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.07] text-left text-xs text-slate-300 space-y-2">
              <div className="flex justify-between items-center text-slate-400 text-[11px]">
                <span>Transaction Ref</span>
                <span className="font-mono text-cyan-300 font-semibold">{successReceipt.transactionId}</span>
              </div>
              <div className="flex justify-between items-center text-slate-400 text-[11px]">
                <span>Destination</span>
                <span className="text-white font-medium">{destinationName || 'Personalized Trip'}</span>
              </div>
              <div className="flex justify-between items-center text-slate-400 text-[11px] pt-1.5 border-t border-white/[0.05]">
                <span>Amount</span>
                <span className="text-emerald-400 font-black text-sm">₹50.00 INR</span>
              </div>
            </div>

            <div className="flex items-center justify-center gap-2 text-xs text-emerald-400 font-bold animate-pulse">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Initiating AI Agents...</span>
            </div>
          </div>
        ) : (
          /* Payment Form State */
          <div className="p-6 sm:p-8 space-y-6">
            {/* Header */}
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-[11px] font-extrabold uppercase tracking-wider mb-2.5">
                <Zap className="w-3.5 h-3.5" />
                <span>2 Free Itineraries Used</span>
              </div>
              <h2 className="text-2xl font-black text-white tracking-tight">
                Unlock AI Itinerary
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                You have used your 2 free complimentary itineraries. Generate your next custom itinerary for just <span className="text-white font-black">₹50 INR</span>.
              </p>
            </div>

            {/* Error Alert */}
            {error && (
              <div className="p-3 rounded-xl bg-red-500/15 border border-red-500/30 text-red-300 text-xs flex items-center gap-2">
                <span>{error}</span>
              </div>
            )}

            {/* Order Summary Pill */}
            <div className="p-4 rounded-2xl bg-[#060912] border border-white/[0.08] flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">1 Premium Itinerary Pass</h4>
                  <p className="text-[11px] text-slate-400">
                    {destinationName ? `Custom itinerary for ${destinationName}` : 'Full multi-agent planning'}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <span className="text-lg font-black text-emerald-400">₹50</span>
                <span className="text-[10px] text-slate-500 block uppercase font-bold">INR</span>
              </div>
            </div>

            {/* Payment Method Selector */}
            <div className="space-y-3">
              <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block">
                Choose Payment Method
              </label>

              <div className="grid grid-cols-3 gap-2.5">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('upi')}
                  className={`p-3 rounded-2xl border text-center transition-all ${
                    paymentMethod === 'upi'
                      ? 'bg-emerald-500/10 border-emerald-500/40 text-white shadow-sm shadow-emerald-500/20'
                      : 'bg-[#070c18] border-white/[0.06] text-slate-400 hover:text-white hover:border-white/[0.12]'
                  }`}
                >
                  <QrCode className="w-5 h-5 mx-auto mb-1.5 text-emerald-400" />
                  <span className="text-xs font-extrabold block">UPI</span>
                  <span className="text-[9px] text-slate-500 block">Instant</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('card')}
                  className={`p-3 rounded-2xl border text-center transition-all ${
                    paymentMethod === 'card'
                      ? 'bg-emerald-500/10 border-emerald-500/40 text-white shadow-sm shadow-emerald-500/20'
                      : 'bg-[#070c18] border-white/[0.06] text-slate-400 hover:text-white hover:border-white/[0.12]'
                  }`}
                >
                  <CreditCard className="w-5 h-5 mx-auto mb-1.5 text-cyan-400" />
                  <span className="text-xs font-extrabold block">Card</span>
                  <span className="text-[9px] text-slate-500 block">Debit / Credit</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('netbanking')}
                  className={`p-3 rounded-2xl border text-center transition-all ${
                    paymentMethod === 'netbanking'
                      ? 'bg-emerald-500/10 border-emerald-500/40 text-white shadow-sm shadow-emerald-500/20'
                      : 'bg-[#070c18] border-white/[0.06] text-slate-400 hover:text-white hover:border-white/[0.12]'
                  }`}
                >
                  <Building2 className="w-5 h-5 mx-auto mb-1.5 text-blue-400" />
                  <span className="text-xs font-extrabold block">NetBanking</span>
                  <span className="text-[9px] text-slate-500 block">All Banks</span>
                </button>
              </div>

              {/* Dynamic Payment Method Content */}
              {paymentMethod === 'upi' && (
                <div className="p-3.5 rounded-2xl bg-[#060a14] border border-white/[0.06] space-y-3 animate-fade-in">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-slate-400">Supported UPI Apps:</span>
                    <div className="flex gap-1.5">
                      <span className="px-2 py-0.5 rounded-md bg-white/[0.05] text-[10px] text-slate-300 font-bold">GPay</span>
                      <span className="px-2 py-0.5 rounded-md bg-white/[0.05] text-[10px] text-slate-300 font-bold">PhonePe</span>
                      <span className="px-2 py-0.5 rounded-md bg-white/[0.05] text-[10px] text-slate-300 font-bold">Paytm</span>
                    </div>
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                      UPI ID / VPA
                    </label>
                    <input
                      type="text"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      placeholder="e.g. yourname@oksbi"
                      className="w-full bg-[#03060f] text-white px-3.5 py-2.5 rounded-xl border border-white/[0.08] text-xs focus:outline-none focus:border-emerald-400"
                    />
                  </div>
                </div>
              )}

              {paymentMethod === 'card' && (
                <div className="p-3.5 rounded-2xl bg-[#060a14] border border-white/[0.06] space-y-2.5 animate-fade-in">
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                      Card Number
                    </label>
                    <input
                      type="text"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      className="w-full bg-[#03060f] text-white px-3.5 py-2 rounded-xl border border-white/[0.08] text-xs font-mono focus:outline-none focus:border-emerald-400"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                        Expiry
                      </label>
                      <input
                        type="text"
                        defaultValue="12/28"
                        className="w-full bg-[#03060f] text-white px-3.5 py-2 rounded-xl border border-white/[0.08] text-xs font-mono focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                        CVV
                      </label>
                      <input
                        type="password"
                        defaultValue="•••"
                        className="w-full bg-[#03060f] text-white px-3.5 py-2 rounded-xl border border-white/[0.08] text-xs font-mono focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}

              {paymentMethod === 'netbanking' && (
                <div className="p-3.5 rounded-2xl bg-[#060a14] border border-white/[0.06] space-y-2 animate-fade-in">
                  <span className="text-[11px] text-slate-400 block mb-1">Popular Indian Banks:</span>
                  <div className="grid grid-cols-2 gap-2">
                    {['HDFC Bank', 'State Bank of India', 'ICICI Bank', 'Axis Bank'].map((bank, idx) => (
                      <button
                        key={bank}
                        type="button"
                        className={`p-2 rounded-xl text-left text-xs font-bold border transition-colors ${
                          idx === 0 ? 'bg-emerald-500/10 border-emerald-500/30 text-white' : 'bg-white/[0.02] border-white/[0.05] text-slate-400 hover:text-white'
                        }`}
                      >
                        {bank}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Action Button */}
            <div className="space-y-3 pt-2">
              <button
                type="button"
                onClick={handlePay}
                disabled={isProcessing}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 text-slate-950 font-black text-sm shadow-xl shadow-emerald-500/25 hover:shadow-emerald-500/40 hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2.5 disabled:opacity-50"
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Processing ₹50 Payment...</span>
                  </>
                ) : (
                  <>
                    <Lock className="w-4 h-4" />
                    <span>Pay ₹50 & Generate Itinerary</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              <div className="flex items-center justify-center gap-2 text-[11px] text-slate-400">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>256-Bit SSL Encrypted & Instant Credit Activation</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
