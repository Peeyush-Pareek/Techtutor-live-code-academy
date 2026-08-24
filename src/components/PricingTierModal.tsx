import React, { useState } from 'react';
import {
  X,
  Check,
  Sparkles,
  Zap,
  ShieldCheck,
  Lock,
  CreditCard,
  Building2,
  Trophy,
  ArrowRight,
  Star
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { CourseTier, SubscriptionPlan } from '../types';

interface PricingTierModalProps {
  currentTier: CourseTier;
  onUpgradeTier: (newTier: CourseTier) => void;
  onClose: () => void;
}

export const PricingTierModal: React.FC<PricingTierModalProps> = ({
  currentTier,
  onUpgradeTier,
  onClose,
}) => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly');
  const [selectedPlanForCheckout, setSelectedPlanForCheckout] = useState<SubscriptionPlan | null>(null);
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [isPaymentComplete, setIsPaymentComplete] = useState(false);

  const plans: SubscriptionPlan[] = [
    {
      id: 'plan-free',
      tier: 'free',
      name: 'Starter Tier',
      priceMonthly: 0,
      priceAnnual: 0,
      features: [
        'Access to standard YouTube tech courses',
        'Basic web sandbox & code playground',
        'Global leaderboard access',
        'Community forum support',
      ],
      ctaText: 'Current Plan',
    },
    {
      id: 'plan-premium',
      tier: 'premium',
      name: 'Pro Developer',
      priceMonthly: 19,
      priceAnnual: 190,
      popular: false,
      features: [
        'All Free features + Premium masterclasses',
        'Unlimited AI code debugger & optimizer',
        'Interactive chapter bookmarks & timestamps',
        '1 monthly 1-on-1 tutoring credit included',
        'Official course completion badges',
      ],
      ctaText: 'Upgrade to Pro',
    },
    {
      id: 'plan-gold',
      tier: 'gold',
      name: 'Gold Tutoring & Masterclass',
      priceMonthly: 49,
      priceAnnual: 490,
      popular: true,
      badge: 'MOST POPULAR',
      features: [
        'Everything in Pro Developer',
        'Access to exclusive Gold YouTube deep-dives',
        '4 live 1-on-1 tutoring sessions per month',
        'Parent Oversight Portal & PDF reports',
        'Session video recordings & whiteboard exports',
        'Guaranteed tutor response within 2 hours',
      ],
      ctaText: 'Unlock Gold Plan',
    },
    {
      id: 'plan-vip',
      tier: 'vip',
      name: 'VIP & Commercial Academy',
      priceMonthly: 149,
      priceAnnual: 1290,
      popular: false,
      badge: 'COMMERCIAL LICENSE',
      features: [
        'Everything in Gold Plan',
        'Unlimited 1-on-1 tutoring booking privileges',
        'Dedicated senior industry mentor & direct Slack access',
        'Full Commercial Franchise License (White-label & re-sellable)',
        'Custom domain setup & custom branding portal',
      ],
      ctaText: 'Get VIP Franchise',
    },
  ];

  const handleStartCheckout = (plan: SubscriptionPlan) => {
    if (plan.tier === currentTier) return;
    setSelectedPlanForCheckout(plan);
  };

  const handleConfirmPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPlanForCheckout) return;

    setIsProcessingPayment(true);
    setTimeout(() => {
      setIsProcessingPayment(false);
      setIsPaymentComplete(true);
      onUpgradeTier(selectedPlanForCheckout.tier);

      confetti({
        particleCount: 180,
        spread: 100,
        origin: { y: 0.5 },
      });

      setTimeout(() => {
        setIsPaymentComplete(false);
        setSelectedPlanForCheckout(null);
        onClose();
      }, 2200);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="bg-white border border-slate-200 rounded-2xl w-full max-w-5xl max-h-[92vh] flex flex-col overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="px-6 py-5 bg-white border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-blue-50 text-blue-600 border border-blue-100">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                Choose Your Learning & Tutoring Tier
              </h2>
              <p className="text-xs text-slate-500">
                Unlock 1-on-1 live coding mentorship, Gold YouTube courses, Parent Portals, and Commercial Licenses.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 bg-slate-50/50">
          {/* Billing Switch */}
          <div className="flex justify-center">
            <div className="bg-white p-1 rounded-xl border border-slate-200 flex items-center gap-1 shadow-xs">
              <button
                type="button"
                onClick={() => setBillingCycle('monthly')}
                className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  billingCycle === 'monthly'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Monthly Billing
              </button>
              <button
                type="button"
                onClick={() => setBillingCycle('annual')}
                className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                  billingCycle === 'annual'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Annual Billing
                <span className="text-[10px] bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded font-bold">
                  Save 20%
                </span>
              </button>
            </div>
          </div>

          {/* Pricing Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {plans.map((plan) => {
              const isCurrent = plan.tier === currentTier;
              const price = billingCycle === 'monthly' ? plan.priceMonthly : plan.priceAnnual;
              const period = billingCycle === 'monthly' ? '/mo' : '/yr';

              return (
                <div
                  key={plan.id}
                  className={`relative rounded-2xl p-5 flex flex-col justify-between space-y-5 transition-all bg-white ${
                    plan.popular
                      ? 'border-2 border-blue-600 shadow-md ring-2 ring-blue-500/10'
                      : 'border border-slate-200 shadow-xs hover:border-slate-300'
                  }`}
                >
                  {/* Badge */}
                  {plan.badge && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <span className="bg-blue-600 text-white text-[10px] font-bold uppercase px-3 py-0.5 rounded-full shadow-xs">
                        {plan.badge}
                      </span>
                    </div>
                  )}

                  <div className="space-y-3 pt-2">
                    <div>
                      <h3 className="text-base font-bold text-slate-900">{plan.name}</h3>
                      <div className="mt-2 flex items-baseline gap-1">
                        <span className="text-3xl font-bold text-slate-900">${price}</span>
                        <span className="text-xs text-slate-500">{price > 0 ? period : ''}</span>
                      </div>
                    </div>

                    {/* Features List */}
                    <div className="space-y-2 pt-2 border-t border-slate-100">
                      {plan.features.map((feat, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-slate-600">
                          <Check className="w-3.5 h-3.5 text-blue-600 flex-shrink-0 mt-0.5" />
                          <span className="leading-tight">{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* CTA Button */}
                  <button
                    onClick={() => handleStartCheckout(plan)}
                    disabled={isCurrent}
                    className={`w-full py-2.5 rounded-xl font-bold text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer ${
                      isCurrent
                        ? 'bg-slate-100 text-slate-400 cursor-default'
                        : plan.popular
                        ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-xs'
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-800'
                    }`}
                  >
                    {isCurrent ? 'Current Plan' : plan.ctaText}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Checkout Payment Sheet Modal */}
      {selectedPlanForCheckout && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-2xl w-full max-w-md p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-blue-600" />
                Secure Checkout: {selectedPlanForCheckout.name}
              </h3>
              <button
                onClick={() => setSelectedPlanForCheckout(null)}
                className="text-slate-400 hover:text-slate-600 text-xs font-semibold"
              >
                Cancel
              </button>
            </div>

            {isPaymentComplete ? (
              <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-2">
                <ShieldCheck className="w-12 h-12 text-emerald-600 mx-auto" />
                <h4 className="text-lg font-bold text-slate-900">Payment Successful!</h4>
                <p className="text-xs text-slate-600">
                  Welcome to {selectedPlanForCheckout.name}. All corresponding courses, tutoring credits, and features are immediately unlocked!
                </p>
              </div>
            ) : (
              <form onSubmit={handleConfirmPayment} className="space-y-3 text-xs">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex justify-between items-center">
                  <span className="text-slate-600 font-medium">Selected Plan Total:</span>
                  <span className="text-lg font-bold text-slate-900">
                    ${billingCycle === 'monthly' ? selectedPlanForCheckout.priceMonthly : selectedPlanForCheckout.priceAnnual}
                    <span className="text-xs font-normal text-slate-500">/{billingCycle === 'monthly' ? 'mo' : 'yr'}</span>
                  </span>
                </div>

                <div>
                  <label className="font-semibold text-slate-700">Cardholder Name:</label>
                  <input
                    type="text"
                    required
                    defaultValue="Alex Johnson"
                    className="w-full mt-1 bg-slate-50 text-slate-900 border border-slate-200 p-2.5 rounded-xl focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="font-semibold text-slate-700">Card Number:</label>
                  <input
                    type="text"
                    required
                    defaultValue="4242 •••• •••• 4242"
                    className="w-full mt-1 bg-slate-50 text-slate-900 border border-slate-200 p-2.5 rounded-xl font-mono focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="font-semibold text-slate-700">Expiry Date:</label>
                    <input
                      type="text"
                      required
                      defaultValue="12/28"
                      className="w-full mt-1 bg-slate-50 text-slate-900 border border-slate-200 p-2.5 rounded-xl font-mono focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="font-semibold text-slate-700">CVC / CVV:</label>
                    <input
                      type="text"
                      required
                      defaultValue="888"
                      className="w-full mt-1 bg-slate-50 text-slate-900 border border-slate-200 p-2.5 rounded-xl font-mono focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-2 text-[11px] text-slate-500">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>256-bit encrypted SSL payment powered by Stripe. Cancel anytime.</span>
                </div>

                <button
                  type="submit"
                  disabled={isProcessingPayment}
                  className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-xs transition-colors cursor-pointer disabled:opacity-50"
                >
                  {isProcessingPayment ? 'Authorizing Payment...' : `Pay & Unlock ${selectedPlanForCheckout.name}`}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
