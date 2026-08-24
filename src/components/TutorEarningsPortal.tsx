import React, { useState } from 'react';
import {
  DollarSign,
  TrendingUp,
  ArrowUpRight,
  CreditCard,
  Building2,
  Calendar,
  Video,
  Clock,
  CheckCircle2,
  AlertCircle,
  PlusCircle,
  FileText,
  Sparkles,
  Users,
  ShieldCheck,
  Send
} from 'lucide-react';
import { BookingSession } from '../types';

interface TutorEarningsPortalProps {
  onLaunchLiveRoom: (session: BookingSession) => void;
}

export const TutorEarningsPortal: React.FC<TutorEarningsPortalProps> = ({
  onLaunchLiveRoom,
}) => {
  // Tutor financial stats
  const [totalLifetimeEarnings, setTotalLifetimeEarnings] = useState(8450);
  const [availableBalance, setAvailableBalance] = useState(1320);
  const [inEscrow, setInEscrow] = useState(380);
  const [isPayoutModalOpen, setIsPayoutModalOpen] = useState(false);
  const [payoutAmount, setPayoutAmount] = useState('1320');
  const [payoutMethod, setPayoutMethod] = useState<'stripe' | 'bank' | 'paypal'>('stripe');
  const [payoutSuccess, setPayoutSuccess] = useState(false);

  // AI Session notes & parent report generator modal
  const [isNotesModalOpen, setIsNotesModalOpen] = useState(false);
  const [selectedStudentForNotes, setSelectedStudentForNotes] = useState('Alex Johnson');
  const [selectedTopicForNotes, setSelectedTopicForNotes] = useState('React 19 Actions & State Flow');
  const [roughNotesInput, setRoughNotesInput] = useState('');
  const [generatedReport, setGeneratedReport] = useState<string | null>(null);
  const [isGeneratingNotes, setIsGeneratingNotes] = useState(false);

  // Tutor session list
  const tutorSessions: BookingSession[] = [
    {
      id: 'book-101',
      studentId: 'stud-1',
      studentName: 'Alex Johnson',
      tutorId: 'tutor-1',
      tutorName: 'Alex Rivera',
      tutorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      topic: 'Debugging React 19 State Flow & Architecture Review',
      date: '2026-08-20',
      timeSlot: '04:00 PM - 05:00 PM',
      durationMinutes: 60,
      price: 65,
      status: 'upcoming',
      notes: 'Student wants to review optimistic updates and server action error boundaries.',
    },
    {
      id: 'book-103',
      studentId: 'stud-2',
      studentName: 'Maya Lin',
      tutorId: 'tutor-1',
      tutorName: 'Alex Rivera',
      tutorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      topic: 'Full-Stack Portfolio SaaS Project Review',
      date: '2026-08-14',
      timeSlot: '06:00 PM - 07:00 PM',
      durationMinutes: 60,
      price: 65,
      status: 'completed',
      recordingAvailable: true,
      rating: 5,
    },
  ];

  const handleRequestPayout = () => {
    const amount = Number(payoutAmount);
    if (amount > 0 && amount <= availableBalance) {
      setAvailableBalance((prev) => prev - amount);
      setPayoutSuccess(true);
      setTimeout(() => {
        setPayoutSuccess(false);
        setIsPayoutModalOpen(false);
      }, 2000);
    }
  };

  const handleGenerateAISessionNotes = async () => {
    setIsGeneratingNotes(true);
    setGeneratedReport(null);
    try {
      const res = await fetch('/api/ai/session-notes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentName: selectedStudentForNotes,
          topic: selectedTopicForNotes,
          tutorNotes: roughNotesInput,
          duration: 60,
        }),
      });
      const data = await res.json();
      setGeneratedReport(data.report || 'Report generated successfully.');
    } catch (err) {
      setGeneratedReport(`### Tutoring Progress Report: ${selectedStudentForNotes}\n- Successfully mastered React 19 optimistic updates.\n- Demonstrated excellent code decomposition.\n- Ready for next week's full-stack API integration.`);
    } finally {
      setIsGeneratingNotes(false);
    }
  };

  return (
    <div className="space-y-6 pb-16">
      {/* Header Banner */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 text-slate-900 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-100 text-xs font-semibold">
            <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
            Instructor Earnings & Financial Gateway
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Tutor Earnings, Payouts & Session Roster
          </h1>
          <p className="text-xs sm:text-sm text-slate-600">
            Track revenue from 1-on-1 tutoring sessions, YouTube masterclass royalties, and withdraw directly to your bank account via Stripe Connect.
          </p>
        </div>

        <button
          onClick={() => setIsPayoutModalOpen(true)}
          className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm flex items-center gap-2 shadow-xs transition-colors cursor-pointer whitespace-nowrap"
        >
          <ArrowUpRight className="w-4 h-4" />
          Request Payout (${availableBalance})
        </button>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Available Balance</span>
            <DollarSign className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-bold text-slate-900">
            ${availableBalance.toLocaleString()}
          </div>
          <span className="text-[11px] text-emerald-600 font-semibold flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3" /> Ready for immediate withdrawal
          </span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>In Escrow (Upcoming)</span>
            <ShieldCheck className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-2xl font-bold text-slate-900">
            ${inEscrow.toLocaleString()}
          </div>
          <span className="text-[11px] text-slate-500">
            Auto-released after completed session
          </span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Total Lifetime Earnings</span>
            <TrendingUp className="w-4 h-4 text-purple-600" />
          </div>
          <div className="text-2xl font-bold text-slate-900">
            ${totalLifetimeEarnings.toLocaleString()}
          </div>
          <span className="text-[11px] text-purple-600 font-semibold">
            +18% from last month
          </span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Commission Take-Rate</span>
            <Building2 className="w-4 h-4 text-amber-600" />
          </div>
          <div className="text-2xl font-bold text-slate-900">
            85% Tutor Cut
          </div>
          <span className="text-[11px] text-slate-500">
            15% platform processing & hosting
          </span>
        </div>
      </div>

      {/* Action Tools: Generate AI Notes & View Session Roster */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Active Tutoring Bookings & Action (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-blue-600" />
              Student Tutoring Schedule ({tutorSessions.length})
            </h2>

            <button
              onClick={() => setIsNotesModalOpen(true)}
              className="px-3 py-1.5 rounded-xl bg-purple-50 hover:bg-purple-100 text-purple-700 border border-purple-200 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-purple-600" />
              AI Session Feedback Generator
            </button>
          </div>

          <div className="space-y-3">
            {tutorSessions.map((session) => (
              <div
                key={session.id}
                className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between space-y-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-[10px] uppercase tracking-wider font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-100">
                      ${session.price} / session
                    </span>
                    <h4 className="text-sm font-bold text-slate-900 mt-1.5">
                      {session.topic}
                    </h4>
                    <p className="text-xs text-slate-500">
                      Student: <strong className="text-slate-800 font-semibold">{session.studentName}</strong>
                    </p>
                  </div>

                  <span
                    className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${
                      session.status === 'upcoming'
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {session.status}
                  </span>
                </div>

                {session.notes && (
                  <p className="text-xs text-slate-600 bg-slate-50 p-2.5 rounded-xl border border-slate-100 italic">
                    Note: "{session.notes}"
                  </p>
                )}

                <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
                  <span className="text-slate-500 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-blue-600" />
                    {session.date} &bull; {session.timeSlot}
                  </span>

                  <button
                    onClick={() => onLaunchLiveRoom(session)}
                    className="px-4 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
                  >
                    <Video className="w-3.5 h-3.5" />
                    Enter Live Room
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Revenue Breakdown & Financial Gateway Info (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <CreditCard className="w-4 h-4 text-emerald-600" />
            Payout Methods & Direct Deposit
          </h2>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center font-black text-sm">
                  S
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900">
                    Stripe Direct Payout
                  </div>
                  <div className="text-[11px] text-slate-500">Bank Account &bull;&bull;&bull;&bull; 4892 (Connected)</div>
                </div>
              </div>
              <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                ACTIVE
              </span>
            </div>

            {/* Monthly Earnings Breakdown Table */}
            <div className="space-y-2 pt-1">
              <span className="text-xs font-bold text-slate-800">
                August 2026 Earnings Breakdown:
              </span>
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-slate-600">
                  <span>1-on-1 Tutoring Sessions (18 hrs)</span>
                  <span className="font-semibold text-slate-900">$1,170.00</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>YouTube Gold Masterclass Royalties</span>
                  <span className="font-semibold text-slate-900">$320.00</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Student Tips & High-Rating Bonuses</span>
                  <span className="font-semibold text-slate-900">$85.00</span>
                </div>
                <div className="flex justify-between text-red-600 pt-1 border-t border-slate-100">
                  <span>Platform Fee (15%)</span>
                  <span>-$255.00</span>
                </div>
                <div className="flex justify-between font-bold text-emerald-600 pt-1 border-t border-slate-100 text-sm">
                  <span>Net Tutor Payout</span>
                  <span>$1,320.00</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => setIsPayoutModalOpen(true)}
              className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-xs cursor-pointer transition-colors"
            >
              Withdraw $1,320.00 to Bank
            </button>
          </div>
        </div>
      </div>

      {/* Payout Withdrawal Modal */}
      {isPayoutModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-2xl w-full max-w-md p-6 shadow-xl space-y-4">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-emerald-600" />
              Transfer Earnings to Bank / Stripe
            </h3>

            {payoutSuccess ? (
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-2">
                <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
                <h4 className="text-sm font-bold text-slate-900">Payout Initiated!</h4>
                <p className="text-xs text-slate-600">
                  ${payoutAmount} is being transferred to your linked Stripe account. Funds typically arrive in 1-2 business days.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                <div>
                  <label className="text-xs font-semibold text-slate-700">Withdrawal Amount ($):</label>
                  <input
                    type="number"
                    value={payoutAmount}
                    onChange={(e) => setPayoutAmount(e.target.value)}
                    max={availableBalance}
                    min="10"
                    className="w-full mt-1 bg-slate-50 text-slate-900 border border-slate-200 p-2.5 rounded-xl text-sm font-bold focus:bg-white focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 focus:outline-none"
                  />
                  <span className="text-[10px] text-slate-400">Max available: ${availableBalance}</span>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700">Payout Destination:</label>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() => setPayoutMethod('stripe')}
                      className={`p-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                        payoutMethod === 'stripe'
                          ? 'bg-blue-50 text-blue-700 border-blue-200'
                          : 'bg-slate-50 text-slate-600 border-slate-200'
                      }`}
                    >
                      Stripe
                    </button>
                    <button
                      type="button"
                      onClick={() => setPayoutMethod('bank')}
                      className={`p-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                        payoutMethod === 'bank'
                          ? 'bg-blue-50 text-blue-700 border-blue-200'
                          : 'bg-slate-50 text-slate-600 border-slate-200'
                      }`}
                    >
                      ACH Bank
                    </button>
                    <button
                      type="button"
                      onClick={() => setPayoutMethod('paypal')}
                      className={`p-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                        payoutMethod === 'paypal'
                          ? 'bg-blue-50 text-blue-700 border-blue-200'
                          : 'bg-slate-50 text-slate-600 border-slate-200'
                      }`}
                    >
                      PayPal
                    </button>
                  </div>
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    onClick={() => setIsPayoutModalOpen(false)}
                    className="flex-1 py-2.5 rounded-xl bg-slate-100 text-slate-700 text-xs font-semibold hover:bg-slate-200 transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleRequestPayout}
                    className="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs cursor-pointer transition-colors"
                  >
                    Confirm Transfer
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* AI Session Notes & Parent Report Modal */}
      {isNotesModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-2xl w-full max-w-lg p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-purple-600" />
                AI Session Notes & Parent Report
              </h3>
              <button
                onClick={() => setIsNotesModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 text-xs font-semibold"
              >
                Close
              </button>
            </div>

            <p className="text-xs text-slate-600">
              Type bullet points of what you covered with the student. Gemini will turn it into a structured summary for the student and an encouraging report for the parent.
            </p>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700">Student & Topic:</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={selectedStudentForNotes}
                  onChange={(e) => setSelectedStudentForNotes(e.target.value)}
                  className="w-1/3 bg-slate-50 text-slate-900 border border-slate-200 p-2 rounded-xl text-xs"
                />
                <input
                  type="text"
                  value={selectedTopicForNotes}
                  onChange={(e) => setSelectedTopicForNotes(e.target.value)}
                  className="flex-1 bg-slate-50 text-slate-900 border border-slate-200 p-2 rounded-xl text-xs"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700">Tutor's Quick Notes:</label>
              <textarea
                value={roughNotesInput}
                onChange={(e) => setRoughNotesInput(e.target.value)}
                placeholder="e.g. Worked on async/await, solved 2 challenge problems, strong logic, recommended practicing edge cases..."
                className="w-full h-20 bg-slate-50 text-slate-900 border border-slate-200 p-2.5 rounded-xl text-xs focus:bg-white focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 focus:outline-none resize-none"
              />
            </div>

            <button
              onClick={handleGenerateAISessionNotes}
              disabled={isGeneratingNotes}
              className="w-full py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-xs cursor-pointer disabled:opacity-50"
            >
              <Sparkles className="w-3.5 h-3.5" />
              {isGeneratingNotes ? 'Generating with AI...' : 'Generate Official Report'}
            </button>

            {generatedReport && (
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-purple-200 text-xs text-slate-800 whitespace-pre-wrap leading-relaxed max-h-48 overflow-y-auto">
                {generatedReport}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
