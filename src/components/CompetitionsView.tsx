import React, { useState } from 'react';
import {
  Trophy,
  Award,
  Clock,
  Users,
  Flame,
  CheckCircle2,
  ExternalLink,
  Code2,
  Sparkles,
  Send,
  Star,
  ChevronRight,
  TrendingUp
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Competition } from '../types';
import { MOCK_COMPETITIONS } from '../data/mockData';

export const CompetitionsView: React.FC = () => {
  const [competitions, setCompetitions] = useState<Competition[]>(MOCK_COMPETITIONS);
  const [selectedComp, setSelectedComp] = useState<Competition | null>(null);
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState(false);
  const [repoLink, setRepoLink] = useState('');
  const [demoLink, setDemoLink] = useState('');
  const [projectDescription, setProjectDescription] = useState('');
  const [hasSubmitted, setHasSubmitted] = useState(false);

  const handleRegister = (comp: Competition) => {
    setCompetitions((prev) =>
      prev.map((c) => (c.id === comp.id ? { ...c, participantsCount: c.participantsCount + 1 } : c))
    );
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
    });
  };

  const handleSubmitProject = (e: React.FormEvent) => {
    e.preventDefault();
    setHasSubmitted(true);
    confetti({
      particleCount: 150,
      spread: 90,
      origin: { y: 0.5 },
    });
    setTimeout(() => {
      setHasSubmitted(false);
      setIsSubmitModalOpen(false);
      setRepoLink('');
      setDemoLink('');
      setProjectDescription('');
    }, 2500);
  };

  return (
    <div className="space-y-6 pb-16">
      {/* Top Hero Banner */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 text-slate-900 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200 text-xs font-semibold">
            <Trophy className="w-3.5 h-3.5 text-amber-600" />
            Global Tech Hackathons & Algorithmic Clashes
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Competitions, Cash Prize Pools & Peer Reviews
          </h1>
          <p className="text-xs sm:text-sm text-slate-600">
            Compete with students worldwide, build breakthrough AI & full-stack applications, receive structured peer reviews, and win industry prizes & recruiter spotlights.
          </p>
        </div>

        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-center">
          <span className="text-[11px] text-slate-500 uppercase font-bold tracking-wider">Season Prize Pool</span>
          <div className="text-2xl font-bold text-amber-600 mt-0.5">$8,500 USD</div>
          <span className="text-[11px] text-slate-400">Sponsored by TechTutor Ventures</span>
        </div>
      </div>

      {/* Competitions Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {competitions.map((comp) => (
          <div
            key={comp.id}
            className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-all space-y-4 flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span
                  className={`text-[10px] font-bold uppercase px-2.5 py-1 rounded-full border ${
                    comp.status === 'live'
                      ? 'bg-rose-50 text-rose-700 border-rose-200'
                      : 'bg-blue-50 text-blue-700 border-blue-200'
                  }`}
                >
                  ● {comp.status === 'live' ? 'LIVE COMPETITION' : 'UPCOMING'}
                </span>

                <span className="text-xs sm:text-sm font-bold text-amber-600 flex items-center gap-1">
                  <Trophy className="w-4 h-4" />
                  {comp.prize} Prize Pool
                </span>
              </div>

              <h3 className="text-base sm:text-lg font-bold text-slate-900">
                {comp.title}
              </h3>

              <p className="text-xs text-slate-600 leading-relaxed">
                {comp.description}
              </p>

              <div className="flex items-center gap-4 text-xs text-slate-500 pt-1">
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-slate-400" />
                  {comp.deadline}
                </span>
                <span>&bull;</span>
                <span className="flex items-center gap-1">
                  <Users className="w-3.5 h-3.5 text-slate-400" />
                  {comp.participantsCount} Registered Coders
                </span>
              </div>

              {/* Rules Bullet List */}
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-100 text-xs space-y-1.5">
                <span className="font-semibold text-slate-800">
                  Challenge Guidelines:
                </span>
                <ul className="list-disc list-inside text-slate-600 space-y-1 text-[11px]">
                  {comp.rules.map((rule, idx) => (
                    <li key={idx}>{rule}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={() => handleRegister(comp)}
                className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs transition-colors cursor-pointer"
              >
                Register Free
              </button>

              <button
                onClick={() => {
                  setSelectedComp(comp);
                  setIsSubmitModalOpen(true);
                }}
                className="flex-1 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-xs transition-colors cursor-pointer flex items-center justify-center gap-1.5"
              >
                <Send className="w-3.5 h-3.5" />
                Submit Project
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Global Academy Hall of Fame Leaderboard */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Flame className="w-5 h-5 text-amber-500" />
              Global Coding Leaderboard
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Rankings updated live across Quizzes, Sandboxes, and Hackathons.
            </p>
          </div>

          <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-lg border border-emerald-200">
            Season 4 Live
          </span>
        </div>

        <div className="space-y-2">
          {[
            { rank: 1, name: 'Sofia Rodriguez', xp: '14,820 XP', badge: 'Grandmaster', country: '🇪🇸' },
            { rank: 2, name: 'Alex Johnson (You)', xp: '12,450 XP', badge: 'Diamond Master', country: '🇺🇸' },
            { rank: 3, name: 'Kenji Sato', xp: '11,900 XP', badge: 'Diamond Master', country: '🇯🇵' },
            { rank: 4, name: 'Priya Sharma', xp: '10,750 XP', badge: 'Platinum Pro', country: '🇮🇳' },
            { rank: 5, name: 'Lucas Meyer', xp: '9,820 XP', badge: 'Platinum Pro', country: '🇩🇪' },
          ].map((user) => (
            <div
              key={user.rank}
              className={`flex items-center justify-between p-3.5 rounded-xl border transition-colors ${
                user.rank === 2
                  ? 'bg-blue-50/70 border-blue-200 ring-1 ring-blue-500/20'
                  : 'bg-slate-50/50 border-slate-100'
              }`}
            >
              <div className="flex items-center gap-3">
                <span
                  className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold ${
                    user.rank === 1
                      ? 'bg-amber-400 text-slate-950'
                      : user.rank === 2
                      ? 'bg-blue-600 text-white'
                      : user.rank === 3
                      ? 'bg-amber-700 text-white'
                      : 'bg-slate-200 text-slate-700'
                  }`}
                >
                  {user.rank}
                </span>

                <div>
                  <div className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                    <span>{user.country}</span>
                    <span>{user.name}</span>
                  </div>
                  <div className="text-[10px] text-slate-500">{user.badge}</div>
                </div>
              </div>

              <span className="text-xs font-bold text-blue-600">
                {user.xp}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Submission Modal */}
      {isSubmitModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-2xl w-full max-w-lg p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Send className="w-5 h-5 text-blue-600" />
                Submit Solution for {selectedComp?.title}
              </h3>
              <button
                onClick={() => setIsSubmitModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 text-xs font-semibold"
              >
                Close
              </button>
            </div>

            {hasSubmitted ? (
              <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-2">
                <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                <h4 className="text-base font-bold text-slate-900">Project Submitted to Judges!</h4>
                <p className="text-xs text-slate-600">
                  Your submission has been entered into the automated peer review pipeline. Good luck!
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmitProject} className="space-y-3 text-xs">
                <div>
                  <label className="font-semibold text-slate-700">GitHub Repository URL:</label>
                  <input
                    type="url"
                    required
                    placeholder="https://github.com/user/my-techtutor-project"
                    value={repoLink}
                    onChange={(e) => setRepoLink(e.target.value)}
                    className="w-full mt-1 bg-slate-50 text-slate-900 border border-slate-200 p-2.5 rounded-xl focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="font-semibold text-slate-700">Live Demo / Deployment URL (Optional):</label>
                  <input
                    type="url"
                    placeholder="https://my-app.vercel.app"
                    value={demoLink}
                    onChange={(e) => setDemoLink(e.target.value)}
                    className="w-full mt-1 bg-slate-50 text-slate-900 border border-slate-200 p-2.5 rounded-xl focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="font-semibold text-slate-700">Brief Architecture Summary:</label>
                  <textarea
                    required
                    placeholder="Describe your tech stack, key algorithms, and instructions to run..."
                    value={projectDescription}
                    onChange={(e) => setProjectDescription(e.target.value)}
                    className="w-full mt-1 h-20 bg-slate-50 text-slate-900 border border-slate-200 p-2.5 rounded-xl focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:outline-none resize-none"
                  />
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsSubmitModalOpen(false)}
                    className="flex-1 py-2.5 rounded-xl bg-slate-100 text-slate-700 font-semibold hover:bg-slate-200 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-xs transition-colors cursor-pointer"
                  >
                    Submit for Review
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
