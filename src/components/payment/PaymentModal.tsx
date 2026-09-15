'use client';

import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { api } from '@/lib/api';
import { RazorpayVerifyResponse } from '@/types';
import {
  X,
  CheckCircle2,
  Lock,
  Sparkles,
  ShieldCheck,
  Loader2,
  ArrowRight,
  Zap,
  IndianRupee,
} from 'lucide-react';

// Razorpay global type declaration
declare global {
  interface Window {
    Razorpay: any;
  }
}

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
  const { user, refreshUser, refreshUsage } = useAuth();

  const [isProcessing, setIsProcessing] = useState(false);
  const [successReceipt, setSuccessReceipt] = useState<RazorpayVerifyResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handlePay = async () => {
    setError(null);
    setIsProcessing(true);

    try {
      // Step 1: Create Razorpay order on backend
      const order = await api.createRazorpayOrder(1);

      // Step 2: Open Razorpay Checkout popup
      const options = {
        key: order.keyId,
        amount: order.amount,
        currency: order.currency,
        name: 'TakeMeThere',
        description: `1 Premium Itinerary Credit${destinationName ? ` — ${destinationName}` : ''}`,
        order_id: order.orderId,
        handler: async (response: {
          razorpay_order_id: string;
          razorpay_payment_id: string;
          razorpay_signature: string;
        }) => {
          try {
            // Step 3: Verify payment on backend
            const verifyRes = await api.verifyRazorpayPayment({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              credits: 1,
            });

            // Step 4: Update user state and show success
            await refreshUser();
            await refreshUsage();
            setSuccessReceipt(verifyRes);

            setTimeout(() => {
              onSuccess(verifyRes.creditsAdded || 1);
            }, 1400);
          } catch (err: any) {
            setError(err.message || 'Payment verification failed. Please contact support.');
          } finally {
            setIsProcessing(false);
          }
        },
        prefill: {
          name: user?.name || '',
          email: user?.email || '',
        },
        theme: {
          color: '#10b981',
          backdrop_color: 'rgba(0, 0, 0, 0.85)',
        },
        modal: {
          ondismiss: () => {
            setIsProcessing(false);
          },
          confirm_close: true,
          escape: true,
        },
        notes: {
          destination: destinationName || 'Custom Trip',
        },
        config: {
          display: {
            blocks: {
              upi: {
                name: 'Pay using UPI',
                instruments: [
                  { method: 'upi', flows: ['qr', 'collect', 'intent'] },
                ],
              },
            },
            sequence: ['block.upi'],
            preferences: {
              show_default_blocks: true,
            },
          },
        },
      };

      if (typeof window.Razorpay === 'undefined') {
        throw new Error('Payment gateway is loading. Please try again in a moment.');
      }

      const rzp = new window.Razorpay(options);

      rzp.on('payment.failed', (response: any) => {
        setError(
          response?.error?.description ||
          'Payment failed. Please try again or use a different payment method.'
        );
        setIsProcessing(false);
      });

      rzp.open();
    } catch (err: any) {
      setError(err.message || 'Failed to initiate payment. Please try again.');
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
              <h3 className="text-2xl font-black text-white mt-3">₹{successReceipt.amountPaid} Paid Successfully!</h3>
              <p className="text-xs text-slate-400 mt-1.5 max-w-sm mx-auto">
                {successReceipt.creditsAdded} Itinerary credit has been added to your account. Generating your itinerary now...
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.07] text-left text-xs text-slate-300 space-y-2">
              <div className="flex justify-between items-center text-slate-400 text-[11px]">
                <span>Transaction Ref</span>
                <span className="font-mono text-cyan-300 font-semibold">{successReceipt.transactionId}</span>
              </div>
              <div className="flex justify-between items-center text-slate-400 text-[11px]">
                <span>Razorpay Order</span>
                <span className="font-mono text-cyan-300 font-semibold text-[10px]">{successReceipt.razorpayOrderId}</span>
              </div>
              <div className="flex justify-between items-center text-slate-400 text-[11px]">
                <span>Destination</span>
                <span className="text-white font-medium">{destinationName || 'Personalized Trip'}</span>
              </div>
              <div className="flex justify-between items-center text-slate-400 text-[11px] pt-1.5 border-t border-white/[0.05]">
                <span>Amount</span>
                <span className="text-emerald-400 font-black text-sm">₹{successReceipt.amountPaid}.00 INR</span>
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

            {/* Razorpay Payment Info */}
            <div className="p-3.5 rounded-2xl bg-[#060a14] border border-white/[0.06] space-y-3">
              <div className="flex items-center gap-2 text-[11px] text-slate-300">
                <IndianRupee className="w-3.5 h-3.5 text-emerald-400" />
                <span className="font-bold">Secure Payment via Razorpay</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {['UPI', 'GPay', 'PhonePe', 'Paytm', 'Credit Card', 'Debit Card', 'NetBanking', 'Wallets'].map((method) => (
                  <span
                    key={method}
                    className="px-2 py-0.5 rounded-md bg-white/[0.05] text-[10px] text-slate-300 font-bold border border-white/[0.04]"
                  >
                    {method}
                  </span>
                ))}
              </div>
              <p className="text-[10px] text-slate-500">
                All payment methods are handled securely by Razorpay. You&apos;ll be redirected to complete payment.
              </p>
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
                    <span>Opening Razorpay...</span>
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
                <span>PCI DSS Compliant • 256-Bit SSL Encrypted • Razorpay Secured</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
