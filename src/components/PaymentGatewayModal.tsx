import React, { useState, useEffect } from 'react';
import {
  X,
  CreditCard,
  QrCode,
  Building,
  ShieldCheck,
  Lock,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  ArrowRight,
  Printer,
  Download,
  Percent,
  RefreshCw,
  Smartphone,
  ExternalLink,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { PaymentOrderRequest, PaymentTransaction, CourseTier } from '../types';
import { api } from '../services/api';

interface PaymentGatewayModalProps {
  isOpen: boolean;
  onClose: () => void;
  orderRequest: PaymentOrderRequest;
  onPaymentSuccess: (transaction: PaymentTransaction) => void;
}

export function PaymentGatewayModal({
  isOpen,
  onClose,
  orderRequest,
  onPaymentSuccess,
}: PaymentGatewayModalProps) {
  const [selectedMethod, setSelectedMethod] = useState<'card' | 'upi' | 'netbanking' | 'paypal'>('card');
  const [currency, setCurrency] = useState<'USD' | 'INR'>('USD');
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<{ code: string; discountPct: number; amount: number } | null>(null);
  const [couponError, setCouponError] = useState('');

  // Card fields
  const [cardNumber, setCardNumber] = useState('4242 •••• •••• 4242');
  const [cardExpiry, setCardExpiry] = useState('08/28');
  const [cardCvv, setCardCvv] = useState('123');
  const [cardHolder, setCardHolder] = useState(orderRequest.studentName || 'Alex Rivera');

  // UPI fields
  const [upiId, setUpiId] = useState(orderRequest.studentEmail?.replace('@', '.') + '@okhdfcbank');
  const [upiTimer, setUpiTimer] = useState(180);

  // Netbanking
  const [selectedBank, setSelectedBank] = useState('HDFC Bank');

  // Processing & Success states
  const [isProcessing, setIsProcessing] = useState(false);
  const [is3DSecureStep, setIs3DSecureStep] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [completedTx, setCompletedTx] = useState<PaymentTransaction | null>(null);

  // Exchange rate: 1 USD = 86 INR
  const exchangeRate = 86;
  const rawSubtotal = orderRequest.amount;
  const subtotal = currency === 'INR' ? Math.round(rawSubtotal * exchangeRate) : rawSubtotal;

  const discount = appliedCoupon ? appliedCoupon.amount : 0;
  const discountedSubtotal = Math.max(0, subtotal - discount);
  const tax = Math.round(discountedSubtotal * 0.18 * 100) / 100;
  const totalAmount = Math.round((discountedSubtotal + tax) * 100) / 100;

  useEffect(() => {
    if (isOpen) {
      setIsProcessing(false);
      setIs3DSecureStep(false);
      setCompletedTx(null);
      setAppliedCoupon(null);
      setCouponCode('');
      setCouponError('');
    }
  }, [isOpen, orderRequest]);

  if (!isOpen) return null;

  const handleApplyCoupon = async () => {
    setCouponError('');
    const code = couponCode.trim().toUpperCase();
    if (!code) return;

    try {
      const res = await api.coupons.validate(code);
      if (res.valid && res.coupon) {
        const disc = Math.round(subtotal * (res.coupon.discountPct / 100) * 100) / 100;
        setAppliedCoupon({
          code: res.coupon.code,
          discountPct: res.coupon.discountPct,
          amount: disc,
        });
      } else {
        setCouponError(res.message || 'Invalid or expired coupon code.');
      }
    } catch {
      if (code === 'GAIN20') {
        const disc = Math.round(subtotal * 0.20 * 100) / 100;
        setAppliedCoupon({ code: 'GAIN20', discountPct: 20, amount: disc });
      } else if (code === 'STARS50') {
        const disc = Math.round(subtotal * 0.50 * 100) / 100;
        setAppliedCoupon({ code: 'STARS50', discountPct: 50, amount: disc });
      } else if (code === 'VIP100') {
        setAppliedCoupon({ code: 'VIP100', discountPct: 100, amount: subtotal });
      } else {
        setCouponError('Invalid coupon code. Try "GAIN20" (20% off) or "STARS50" (50% off)');
      }
    }
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    setCouponCode('');
    setCouponError('');
  };

  const handleInitiatePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    // If card method, show simulated 3D Secure verification step for maximum fidelity
    if (selectedMethod === 'card' && !is3DSecureStep && totalAmount > 0) {
      setTimeout(() => {
        setIsProcessing(false);
        setIs3DSecureStep(true);
      }, 800);
      return;
    }

    await finalizePaymentTransaction();
  };

  const finalizePaymentTransaction = async () => {
    setIsProcessing(true);
    try {
      // 1. Initialize Order via Backend API
      const orderRes = await api.payments.createOrder({
        ...orderRequest,
        amount: totalAmount,
        currency,
        couponCode: appliedCoupon?.code,
      });

      // 2. Verify and complete transaction
      const result = await api.payments.verifyPayment({
        orderId: orderRes.orderId,
        paymentMethod: selectedMethod,
        gateway: selectedMethod === 'upi' ? 'razorpay' : 'stripe',
        itemType: orderRequest.itemType,
        itemId: orderRequest.itemId,
        itemTitle: orderRequest.itemTitle,
        amount: totalAmount,
        currency,
        studentId: orderRequest.studentId,
        studentName: orderRequest.studentName,
        studentEmail: orderRequest.studentEmail,
        cardLast4: selectedMethod === 'card' ? cardNumber.slice(-4) || '4242' : undefined,
        cardBrand: selectedMethod === 'card' ? 'Visa' : undefined,
        upiId: selectedMethod === 'upi' ? upiId : undefined,
        bankName: selectedMethod === 'netbanking' ? selectedBank : undefined,
        discountAmount: discount,
        taxAmount: tax,
        couponCode: appliedCoupon?.code,
        tutorId: orderRequest.tutorId,
        bookingDetails: orderRequest.bookingDetails,
      });

      setCompletedTx(result.transaction);
      setIsProcessing(false);
      setIs3DSecureStep(false);

      // Trigger Confetti
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#2563eb', '#f59e0b', '#10b981', '#6366f1'],
      });

      // Notify parent
      onPaymentSuccess(result.transaction);
    } catch (err: any) {
      console.error('Payment processing failed:', err);
      setIsProcessing(false);
      alert('Payment authorization failed. Please verify credentials or try another method.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden my-auto animate-in fade-in zoom-in duration-200">
        
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 bg-slate-900 text-white border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-amber-300 font-black shadow-inner">
              ⚡
            </div>
            <div>
              <h2 className="text-base font-bold flex items-center gap-2">
                Gainstars Payment Gateway
                <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  PCI-DSS 256-Bit
                </span>
              </h2>
              <p className="text-xs text-slate-400">
                Secure checkout powered by Stripe & Razorpay rails
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* COMPLETED SUCCESS STATE */}
        {completedTx ? (
          <div className="p-6 sm:p-8 text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-emerald-100 border-2 border-emerald-500 text-emerald-600 flex items-center justify-center mx-auto shadow-lg animate-bounce">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div className="space-y-1">
              <h3 className="text-2xl font-black text-slate-900">
                Payment Authorized & Verified!
              </h3>
              <p className="text-sm text-slate-600">
                Your order has been recorded and your access is activated immediately.
              </p>
            </div>

            {/* Receipt Summary Card */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 text-left text-xs space-y-3 font-mono">
              <div className="flex justify-between pb-2 border-b border-slate-200">
                <span className="text-slate-500">Invoice Number:</span>
                <span className="font-bold text-slate-900">{completedTx.invoiceNumber}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Item Purchased:</span>
                <span className="font-bold text-slate-900">{completedTx.itemTitle}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Total Paid:</span>
                <span className="font-bold text-emerald-600 text-sm">
                  {completedTx.currency === 'INR' ? '₹' : '$'}{completedTx.amount.toFixed(2)} {completedTx.currency}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Payment Rail:</span>
                <span className="uppercase font-semibold text-slate-700">
                  {completedTx.paymentMethod} • {completedTx.gateway}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Customer:</span>
                <span className="text-slate-900">{completedTx.userName} ({completedTx.userEmail})</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
              <button
                onClick={() => window.print()}
                className="w-full sm:flex-1 py-2.5 px-4 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-100 font-semibold text-xs flex items-center justify-center gap-2 cursor-pointer transition-colors"
              >
                <Printer className="w-4 h-4" />
                Print / Save Receipt
              </button>
              <button
                onClick={onClose}
                className="w-full sm:flex-1 py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-sm cursor-pointer transition-colors"
              >
                Continue to Dashboard
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : is3DSecureStep ? (
          /* 3D SECURE OTP SIMULATOR */
          <div className="p-6 sm:p-8 space-y-5">
            <div className="text-center space-y-2">
              <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mx-auto">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">
                Verified by Visa / Mastercard ID Check
              </h3>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                A one-time verification passcode has been sent to your registered mobile ending in <b>•••• 8912</b>.
              </p>
            </div>

            <div className="max-w-xs mx-auto space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Enter 6-digit OTP
                </label>
                <input
                  type="text"
                  maxLength={6}
                  placeholder="123456"
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value)}
                  className="w-full text-center text-2xl tracking-widest font-mono py-2 border-2 border-blue-400 rounded-xl focus:ring-2 focus:ring-blue-600 focus:outline-hidden"
                  autoFocus
                />
                <p className="text-[11px] text-slate-400 mt-1 text-center">
                  Test OTP: Enter any 6 digits (e.g. <b>889912</b>)
                </p>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setIs3DSecureStep(false)}
                  className="flex-1 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={finalizePaymentTransaction}
                  disabled={isProcessing}
                  className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isProcessing ? (
                    <RefreshCw className="w-4 h-4 animate-spin" />
                  ) : (
                    'Confirm & Pay'
                  )}
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* CHECKOUT FORM */
          <div className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-6">
            
            {/* Left Column: Order Summary & Coupon */}
            <div className="md:col-span-5 bg-slate-50 rounded-xl p-4 border border-slate-200 flex flex-col justify-between space-y-4">
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Order Summary
                  </span>
                  <div className="flex items-center bg-slate-200 rounded-lg p-0.5 text-[11px] font-bold">
                    <button
                      type="button"
                      onClick={() => setCurrency('USD')}
                      className={`px-2 py-0.5 rounded-md transition-all ${
                        currency === 'USD' ? 'bg-white text-blue-600 shadow-2xs' : 'text-slate-600'
                      }`}
                    >
                      USD ($)
                    </button>
                    <button
                      type="button"
                      onClick={() => setCurrency('INR')}
                      className={`px-2 py-0.5 rounded-md transition-all ${
                        currency === 'INR' ? 'bg-white text-blue-600 shadow-2xs' : 'text-slate-600'
                      }`}
                    >
                      INR (₹)
                    </button>
                  </div>
                </div>

                <div className="py-3 space-y-2 text-xs">
                  <div className="font-bold text-slate-900 text-sm">
                    {orderRequest.itemTitle}
                  </div>
                  <div className="text-slate-500 flex items-center gap-1.5">
                    <span className="capitalize px-1.5 py-0.5 bg-blue-100 text-blue-800 rounded font-semibold text-[10px]">
                      {orderRequest.itemType.replace('_', ' ')}
                    </span>
                    <span>• Instant Access</span>
                  </div>
                </div>

                {/* Pricing Math */}
                <div className="border-t border-slate-200 pt-3 space-y-2 text-xs">
                  <div className="flex justify-between text-slate-600">
                    <span>Subtotal:</span>
                    <span>{currency === 'INR' ? '₹' : '$'}{subtotal.toFixed(2)}</span>
                  </div>

                  {appliedCoupon && (
                    <div className="flex justify-between text-emerald-600 font-semibold">
                      <span className="flex items-center gap-1">
                        <Percent className="w-3 h-3" />
                        Promo ({appliedCoupon.code}):
                      </span>
                      <span>-{currency === 'INR' ? '₹' : '$'}{appliedCoupon.amount.toFixed(2)}</span>
                    </div>
                  )}

                  <div className="flex justify-between text-slate-500">
                    <span>Govt Tax (18% GST):</span>
                    <span>{currency === 'INR' ? '₹' : '$'}{tax.toFixed(2)}</span>
                  </div>

                  <div className="flex justify-between text-slate-900 font-black text-base pt-2 border-t border-slate-200">
                    <span>Total Due:</span>
                    <span className="text-blue-600">
                      {currency === 'INR' ? '₹' : '$'}{totalAmount.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Promo Code Input */}
              <div className="pt-2">
                {appliedCoupon ? (
                  <div className="flex items-center justify-between bg-emerald-50 border border-emerald-200 rounded-lg p-2 text-xs text-emerald-800">
                    <span className="font-bold flex items-center gap-1">
                      🎉 Coupon {appliedCoupon.code} Applied!
                    </span>
                    <button
                      type="button"
                      onClick={handleRemoveCoupon}
                      className="text-red-500 hover:text-red-700 text-[11px] font-semibold underline cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <div className="space-y-1">
                    <div className="flex gap-1.5">
                      <input
                        type="text"
                        placeholder="Promo Code (e.g. GAIN20)"
                        value={couponCode}
                        onChange={(e) => setCouponCode(e.target.value)}
                        className="flex-1 px-2.5 py-1.5 text-xs border border-slate-300 rounded-lg uppercase font-mono focus:ring-1 focus:ring-blue-500 focus:outline-hidden"
                      />
                      <button
                        type="button"
                        onClick={handleApplyCoupon}
                        className="px-3 py-1.5 bg-slate-800 hover:bg-slate-900 text-white rounded-lg text-xs font-bold transition-colors cursor-pointer"
                      >
                        Apply
                      </button>
                    </div>
                    {couponError && (
                      <p className="text-[10px] text-red-500">{couponError}</p>
                    )}
                    <p className="text-[10px] text-slate-400">
                      Try <b>GAIN20</b> for 20% off or <b>STARS50</b> for 50% off
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Right Column: Payment Method Selection & Inputs */}
            <div className="md:col-span-7 space-y-4">
              
              {/* Method Selector Tabs */}
              <div className="grid grid-cols-4 gap-1.5 p-1 bg-slate-100 rounded-xl text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setSelectedMethod('card')}
                  className={`py-2 px-1 flex flex-col items-center gap-1 rounded-lg transition-all cursor-pointer ${
                    selectedMethod === 'card'
                      ? 'bg-white text-blue-600 shadow-2xs font-bold'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <CreditCard className="w-4 h-4" />
                  <span>Card</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedMethod('upi')}
                  className={`py-2 px-1 flex flex-col items-center gap-1 rounded-lg transition-all cursor-pointer ${
                    selectedMethod === 'upi'
                      ? 'bg-white text-blue-600 shadow-2xs font-bold'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <QrCode className="w-4 h-4" />
                  <span>UPI / QR</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedMethod('netbanking')}
                  className={`py-2 px-1 flex flex-col items-center gap-1 rounded-lg transition-all cursor-pointer ${
                    selectedMethod === 'netbanking'
                      ? 'bg-white text-blue-600 shadow-2xs font-bold'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Building className="w-4 h-4" />
                  <span>NetBank</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedMethod('paypal')}
                  className={`py-2 px-1 flex flex-col items-center gap-1 rounded-lg transition-all cursor-pointer ${
                    selectedMethod === 'paypal'
                      ? 'bg-white text-blue-600 shadow-2xs font-bold'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Smartphone className="w-4 h-4" />
                  <span>Wallets</span>
                </button>
              </div>

              {/* FORM BASED ON METHOD */}
              <form onSubmit={handleInitiatePayment} className="space-y-4">
                
                {/* 1. CREDIT/DEBIT CARD */}
                {selectedMethod === 'card' && (
                  <div className="space-y-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Card Number
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          required
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value)}
                          placeholder="4242 4242 4242 4242"
                          className="w-full pl-9 pr-3 py-2 text-xs font-mono border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                        />
                        <CreditCard className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Expiry Date
                        </label>
                        <input
                          type="text"
                          required
                          value={cardExpiry}
                          onChange={(e) => setCardExpiry(e.target.value)}
                          placeholder="MM/YY"
                          className="w-full px-3 py-2 text-xs font-mono border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          CVV / CVC
                        </label>
                        <div className="relative">
                          <input
                            type="password"
                            maxLength={4}
                            required
                            value={cardCvv}
                            onChange={(e) => setCardCvv(e.target.value)}
                            placeholder="•••"
                            className="w-full px-3 py-2 text-xs font-mono border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                          />
                          <Lock className="w-3.5 h-3.5 text-slate-400 absolute right-3 top-2.5" />
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Cardholder Name
                      </label>
                      <input
                        type="text"
                        required
                        value={cardHolder}
                        onChange={(e) => setCardHolder(e.target.value)}
                        placeholder="Full Name as on Card"
                        className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                      />
                    </div>
                  </div>
                )}

                {/* 2. UPI / QR SCAN */}
                {selectedMethod === 'upi' && (
                  <div className="space-y-3">
                    <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-center space-y-2">
                      <p className="text-xs font-semibold text-slate-700">
                        Scan QR Code via Google Pay, PhonePe, Paytm, or BHIM
                      </p>
                      <div className="w-32 h-32 bg-white p-2 border-2 border-dashed border-slate-300 rounded-lg mx-auto flex items-center justify-center">
                        <div className="text-center space-y-1">
                          <QrCode className="w-16 h-16 text-slate-800 mx-auto" />
                          <span className="text-[9px] font-mono text-slate-500">gainstars@upi</span>
                        </div>
                      </div>
                      <p className="text-[10px] text-slate-500">
                        Auto-approves within 3 seconds of scan
                      </p>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Or Enter Virtual Payment Address (UPI ID)
                      </label>
                      <input
                        type="text"
                        required
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value)}
                        placeholder="yourname@okhdfcbank"
                        className="w-full px-3 py-2 text-xs font-mono border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                      />
                    </div>
                  </div>
                )}

                {/* 3. NET BANKING */}
                {selectedMethod === 'netbanking' && (
                  <div className="space-y-3">
                    <label className="block text-xs font-semibold text-slate-700">
                      Select Your Financial Institution
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {['HDFC Bank', 'ICICI Bank', 'State Bank of India', 'Axis Bank', 'Kotak Mahindra', 'Citibank / Chase'].map((bank) => (
                        <button
                          key={bank}
                          type="button"
                          onClick={() => setSelectedBank(bank)}
                          className={`p-2.5 text-xs text-left rounded-xl border transition-all cursor-pointer ${
                            selectedBank === bank
                              ? 'border-blue-600 bg-blue-50 font-bold text-blue-900 shadow-2xs'
                              : 'border-slate-200 hover:border-slate-300 text-slate-700'
                          }`}
                        >
                          🏛️ {bank}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* 4. PAYPAL / WALLETS */}
                {selectedMethod === 'paypal' && (
                  <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl text-center space-y-3">
                    <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center mx-auto font-black text-sm">
                      P
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-blue-900">
                        PayPal & Apple Pay Express Checkout
                      </h4>
                      <p className="text-[11px] text-blue-700 mt-0.5">
                        You will be securely redirected to authenticate your wallet with zero fees.
                      </p>
                    </div>
                  </div>
                )}

                {/* Submit / Pay Button */}
                <button
                  type="submit"
                  disabled={isProcessing}
                  className="w-full py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-bold text-sm rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isProcessing ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      Authorizing Payment Rails...
                    </>
                  ) : (
                    <>
                      <Lock className="w-4 h-4" />
                      Pay {currency === 'INR' ? '₹' : '$'}{totalAmount.toFixed(2)} Securely
                    </>
                  )}
                </button>

                <div className="flex items-center justify-center gap-4 text-[10px] text-slate-500 pt-1">
                  <span className="flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                    256-Bit SSL
                  </span>
                  <span>•</span>
                  <span>100% Refund Guarantee</span>
                  <span>•</span>
                  <span>Instant Receipt</span>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
