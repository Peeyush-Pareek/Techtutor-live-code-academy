import React, { useState } from 'react';
import {
  X,
  Heart,
  Sparkles,
  Download,
  FileCode,
  FileText,
  HelpCircle,
  Calendar,
  CheckCircle2,
  Lock,
  CreditCard,
  Zap,
  ArrowRight,
  Trophy,
  ShieldCheck,
  Star,
  Users,
  Code2,
} from 'lucide-react';
import { Course, Lesson, CourseTier } from '../types';
import confetti from 'canvas-confetti';

interface VideoMonetizationModalProps {
  course: Course;
  activeLesson: Lesson;
  onClose: () => void;
  onOpenPricing: () => void;
  onBookTutor?: (tutorId: string) => void;
  userTier: CourseTier;
}

export const VideoMonetizationModal: React.FC<VideoMonetizationModalProps> = ({
  course,
  activeLesson,
  onClose,
  onOpenPricing,
  onBookTutor,
  userTier,
}) => {
  const [activeTab, setActiveTab] = useState<'resources' | 'tip' | 'mentorship'>('resources');
  
  // Super Tip State
  const [tipAmount, setTipAmount] = useState<number>(199);
  const [supporterName, setSupporterName] = useState<string>('Enthusiastic Scholar');
  const [supporterMessage, setSupporterMessage] = useState<string>(
    'Thank you for this incredible YouTube masterclass! Truly illuminating.'
  );
  const [tipSuccess, setTipSuccess] = useState<boolean>(false);
  const [isProcessingTip, setIsProcessingTip] = useState<boolean>(false);

  // Resource Pack Purchase State
  const [resourcePurchased, setResourcePurchased] = useState<boolean>(false);

  const handleSendTip = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessingTip(true);
    setTimeout(() => {
      setIsProcessingTip(false);
      setTipSuccess(true);
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.6 },
      });
    }, 1000);
  };

  const handleDownloadResource = (resourceName: string) => {
    setResourcePurchased(true);
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.7 },
    });
    // Create synthetic text file download
    const element = document.createElement('a');
    const file = new Blob(
      [
        `==================================================\n` +
        `GAINSTARS TECHSTUDIO & VIDYAMARG DIGITAL PACK\n` +
        `Course: ${course.title}\n` +
        `Lecture: ${activeLesson.title}\n` +
        `Instructor: ${course.instructor.name}\n` +
        `Verified Access Token: GS-PACK-${Date.now()}\n` +
        `==================================================\n\n` +
        `Resource Content:\n` +
        `- Official Starter Boilerplate Codebase\n` +
        `- Production Deployment Configuration\n` +
        `- High-Yield Interview Solution Cheatsheet\n` +
        `- Direct Q&A Hotline: pareek.peeyush@gainstars.in\n\n` +
        `Official Portal: https://gainstars.in\n` +
        `YouTube Channel: https://youtube.com/@peeyushpareek6351\n`
      ],
      { type: 'text/plain' }
    );
    element.href = URL.createObjectURL(file);
    element.download = `${course.id}_${activeLesson.id}_resource_pack.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 text-white">
        {/* Header */}
        <div className="px-6 py-4 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] bg-amber-500/20 text-amber-300 font-extrabold px-2 py-0.5 rounded border border-amber-500/40 uppercase">
                  Monetization & Creator Hub
                </span>
                <span className="text-xs text-slate-400 font-mono hidden sm:inline">
                  {activeLesson.duration} Lecture
                </span>
              </div>
              <h3 className="text-base font-bold text-white font-serif mt-0.5">
                Video Resource Pack & Creator Support
              </h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Selection */}
        <div className="grid grid-cols-3 border-b border-slate-800 bg-slate-950/60 p-1.5 gap-1 text-xs font-semibold">
          <button
            onClick={() => setActiveTab('resources')}
            className={`py-2 px-3 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
              activeTab === 'resources'
                ? 'bg-amber-500 text-slate-950 font-bold shadow-md'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <Download className="w-3.5 h-3.5" />
            <span>Digital Pack</span>
          </button>

          <button
            onClick={() => setActiveTab('tip')}
            className={`py-2 px-3 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
              activeTab === 'tip'
                ? 'bg-amber-500 text-slate-950 font-bold shadow-md'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <Heart className="w-3.5 h-3.5" />
            <span>Super Tip / Super Chat</span>
          </button>

          <button
            onClick={() => setActiveTab('mentorship')}
            className={`py-2 px-3 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
              activeTab === 'mentorship'
                ? 'bg-amber-500 text-slate-950 font-bold shadow-md'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>1-on-1 Mentorship</span>
          </button>
        </div>

        {/* Tab Content */}
        <div className="p-5 sm:p-6 space-y-4 max-h-[75vh] overflow-y-auto">
          {/* 1. Digital Resource Pack Download */}
          {activeTab === 'resources' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-gradient-to-br from-slate-950 via-slate-900 to-amber-950/30 border border-amber-500/30 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-[10px] uppercase font-mono font-bold text-amber-400 tracking-wider">
                      Instant Digital Download
                    </span>
                    <h4 className="text-base font-bold text-white font-serif mt-0.5">
                      {activeLesson.title} — Pro Source & Cheatsheet Bundle
                    </h4>
                    <p className="text-xs text-slate-300 mt-1">
                      Everything you need to master and deploy this lecture into production.
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-lg font-black text-amber-400">₹299</span>
                    <span className="text-[11px] text-slate-400 line-through block">$15</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-slate-800">
                  <div className="flex items-center gap-2 text-xs text-slate-300">
                    <FileCode className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>Complete Production GitHub Repo</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-300">
                    <FileText className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>Printable 4K Architecture Cheatsheet (PDF)</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-300">
                    <HelpCircle className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>50+ Top Technical Interview Questions</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-300">
                    <Zap className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>VidyaMarg AI Prompt Template Library</span>
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-between gap-3">
                  <button
                    onClick={() => handleDownloadResource('Full_Bundle')}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 hover:from-amber-300 hover:to-amber-500 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 shadow-lg transition-transform active:scale-98 cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    <span>Unlock & Instant Download Bundle (₹299 / Free for Gold)</span>
                  </button>
                </div>

                {resourcePurchased && (
                  <div className="p-3 rounded-xl bg-emerald-950/60 border border-emerald-800 text-emerald-300 text-xs flex items-center gap-2 animate-in fade-in">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>
                      Digital Resource Pack downloaded successfully! Verified license key registered.
                    </span>
                  </div>
                )}
              </div>

              {/* Subscription Upsell Pass */}
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-white">
                      Want All Course Bundles Free?
                    </h5>
                    <p className="text-[11px] text-slate-400">
                      Gold & VIP members receive all video resource packs, 1-on-1 sessions, and verified certificates.
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    onClose();
                    onOpenPricing();
                  }}
                  className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition-colors cursor-pointer shrink-0"
                >
                  Explore Plans
                </button>
              </div>
            </div>
          )}

          {/* 2. Super Tip / Creator Support */}
          {activeTab === 'tip' && (
            <div className="space-y-4">
              {tipSuccess ? (
                <div className="p-6 rounded-2xl bg-emerald-950/70 border border-emerald-700 text-center space-y-3 animate-in zoom-in-95">
                  <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/40">
                    <Trophy className="w-7 h-7" />
                  </div>
                  <h4 className="text-base font-bold text-white font-serif">
                    Thank You for Supporting the Lecture! 🌟
                  </h4>
                  <p className="text-xs text-emerald-200 max-w-md mx-auto leading-relaxed">
                    Your contribution of <strong>₹{tipAmount}</strong> fuels high-quality, open-access engineering masterclasses on YouTube and Gainstars.
                  </p>
                  <div className="p-3 bg-slate-900 rounded-xl text-xs text-slate-300 font-mono max-w-sm mx-auto border border-slate-800">
                    &ldquo;{supporterMessage}&rdquo; — {supporterName}
                  </div>
                  <button
                    onClick={() => setTipSuccess(false)}
                    className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold"
                  >
                    Send Another Shoutout
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSendTip} className="space-y-4">
                  <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
                    <label className="text-xs font-bold text-slate-300 block">
                      Choose Tip / Super Chat Amount
                    </label>
                    <div className="grid grid-cols-4 gap-2">
                      {[99, 199, 499, 999].map((amt) => (
                        <button
                          key={amt}
                          type="button"
                          onClick={() => setTipAmount(amt)}
                          className={`py-2.5 rounded-xl font-mono text-xs font-bold border transition-all cursor-pointer ${
                            tipAmount === amt
                              ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-md scale-102'
                              : 'bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800'
                          }`}
                        >
                          ₹{amt}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div>
                      <label className="text-[11px] font-semibold text-slate-400">
                        Your Name / Handle
                      </label>
                      <input
                        type="text"
                        value={supporterName}
                        onChange={(e) => setSupporterName(e.target.value)}
                        className="w-full text-xs p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-amber-400"
                        required
                      />
                    </div>

                    <div>
                      <label className="text-[11px] font-semibold text-slate-400">
                        Message to Instructor ({course.instructor.name})
                      </label>
                      <textarea
                        value={supporterMessage}
                        onChange={(e) => setSupporterMessage(e.target.value)}
                        rows={2}
                        className="w-full text-xs p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-amber-400 resize-none"
                        required
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isProcessingTip}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-red-600 to-amber-500 hover:from-red-500 hover:to-amber-400 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg transition-transform active:scale-98 cursor-pointer disabled:opacity-50"
                  >
                    <Heart className="w-4 h-4 fill-current text-white" />
                    <span>
                      {isProcessingTip
                        ? 'Processing Super Chat...'
                        : `Send Super Chat (₹${tipAmount})`}
                    </span>
                  </button>
                </form>
              )}
            </div>
          )}

          {/* 3. 1-on-1 Mentorship Booking */}
          {activeTab === 'mentorship' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-gradient-to-br from-slate-950 to-slate-900 border border-slate-800 space-y-3">
                <div className="flex items-center gap-3">
                  <img
                    src={course.instructor.avatar}
                    alt={course.instructor.name}
                    className="w-12 h-12 rounded-2xl object-cover border-2 border-amber-400 shadow-md"
                  />
                  <div>
                    <h4 className="text-sm font-bold text-white font-serif">
                      1-on-1 Code Review with {course.instructor.name}
                    </h4>
                    <p className="text-xs text-slate-400">
                      Founder Gainstars.in &bull; 12+ Years Systems Architect
                    </p>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 text-xs text-slate-300 space-y-1.5">
                  <div className="flex items-center gap-2 text-amber-300 font-semibold">
                    <Star className="w-3.5 h-3.5 fill-current" />
                    <span>What's included in this private session:</span>
                  </div>
                  <ul className="list-disc pl-5 space-y-1 text-slate-300 text-[11px]">
                    <li>Line-by-line review of your project from this YouTube lecture</li>
                    <li>Architecture debugging and performance optimization tips</li>
                    <li>Personal career and interview preparation roadmap</li>
                    <li>Recorded session with collaborative code whiteboard</li>
                  </ul>
                </div>

                <div className="pt-2 flex items-center justify-between gap-3">
                  <div>
                    <span className="text-xs text-slate-400 block">Rate per 60 mins</span>
                    <span className="text-base font-bold text-white">
                      ${course.instructor.hourlyRate} / Session
                    </span>
                  </div>
                  <button
                    onClick={() => {
                      onClose();
                      if (onBookTutor) {
                        onBookTutor(course.instructor.id);
                      }
                    }}
                    className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 shadow-md transition-transform active:scale-98 cursor-pointer"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Book Private Mentorship</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
