import React, { useState } from 'react';
import {
  Video,
  Users,
  MessageSquare,
  ThumbsUp,
  Send,
  HelpCircle,
  Code2,
  Play,
  Calendar,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Clock,
  Share2,
  ChevronRight,
  Flame,
  Award,
  Terminal,
  Layers,
  Copy,
  Check
} from 'lucide-react';
import { LiveClass, LiveClassQuestion, LiveClassPoll, CourseTier } from '../types';
import { MOCK_LIVE_CLASSES } from '../data/mockData';

interface LiveClassViewProps {
  userTier: CourseTier;
  onOpenPlaygroundWithCode: (code: string, lang: string) => void;
  onOpenPricing: () => void;
}

export const LiveClassView: React.FC<LiveClassViewProps> = ({
  userTier,
  onOpenPlaygroundWithCode,
  onOpenPricing,
}) => {
  const [classes, setClasses] = useState<LiveClass[]>(MOCK_LIVE_CLASSES);
  const [selectedClassId, setSelectedClassId] = useState<string>(MOCK_LIVE_CLASSES[0].id);
  const [activeSubTab, setActiveSubTab] = useState<'qa' | 'polls' | 'scratchpad' | 'info'>('qa');

  // Question form state
  const [newQuestionText, setNewQuestionText] = useState('');
  const [newQuestionSnippet, setNewQuestionSnippet] = useState('');
  const [showCodeInput, setShowCodeInput] = useState(false);
  const [filterQuestion, setFilterQuestion] = useState<'all' | 'unanswered' | 'top'>('all');

  // Interactive Live Chat reactions
  const [reactions, setReactions] = useState<{ id: string; emoji: string }[]>([]);
  const [copiedCode, setCopiedCode] = useState(false);

  const activeClass = classes.find((c) => c.id === selectedClassId) || classes[0];

  // Upvote Question
  const handleUpvoteQuestion = (questionId: string) => {
    setClasses((prev) =>
      prev.map((c) => {
        if (c.id !== activeClass.id) return c;
        return {
          ...c,
          questions: c.questions.map((q) => {
            if (q.id === questionId) {
              const newUpvoted = !q.userUpvoted;
              return {
                ...q,
                upvotes: newUpvoted ? q.upvotes + 1 : q.upvotes - 1,
                userUpvoted: newUpvoted,
              };
            }
            return q;
          }),
        };
      })
    );
  };

  // Submit New Question to Live Q&A
  const handlePostQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newQuestionText.trim()) return;

    const newQ: LiveClassQuestion = {
      id: `q-${Date.now()}`,
      studentName: 'Alex Rivera (You)',
      studentAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&auto=format&fit=crop&q=80',
      text: newQuestionText.trim(),
      codeSnippet: newQuestionSnippet.trim() ? newQuestionSnippet.trim() : undefined,
      upvotes: 1,
      isAnswered: false,
      timestamp: 'Just now',
      userUpvoted: true,
    };

    setClasses((prev) =>
      prev.map((c) => {
        if (c.id !== activeClass.id) return c;
        return {
          ...c,
          questions: [newQ, ...c.questions],
        };
      })
    );

    setNewQuestionText('');
    setNewQuestionSnippet('');
    setShowCodeInput(false);
  };

  // Submit Vote on Live Poll
  const handleVotePoll = (pollId: string, optionId: string) => {
    setClasses((prev) =>
      prev.map((c) => {
        if (c.id !== activeClass.id) return c;
        return {
          ...c,
          polls: c.polls.map((p) => {
            if (p.id !== pollId || p.userVotedOptionId) return p;
            return {
              ...p,
              userVotedOptionId: optionId,
              totalVotes: p.totalVotes + 1,
              options: p.options.map((opt) =>
                opt.id === optionId ? { ...opt, votes: opt.votes + 1 } : opt
              ),
            };
          }),
        };
      })
    );
  };

  // Send Floating Emoji Reaction
  const handleSendReaction = (emoji: string) => {
    const id = `react-${Date.now()}-${Math.random()}`;
    setReactions((prev) => [...prev, { id, emoji }]);
    setTimeout(() => {
      setReactions((prev) => prev.filter((r) => r.id !== id));
    }, 2000);
  };

  // Filtered Questions
  const filteredQuestions = activeClass.questions
    .filter((q) => {
      if (filterQuestion === 'unanswered') return !q.isAnswered;
      return true;
    })
    .sort((a, b) => {
      if (filterQuestion === 'top') return b.upvotes - a.upvotes;
      return 0;
    });

  return (
    <div className="space-y-6 pb-16">
      {/* Top Banner */}
      <div className="bg-slate-900 rounded-3xl p-6 sm:p-8 text-white relative overflow-hidden border border-slate-800 shadow-sm">
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/20 text-red-400 border border-red-500/30 text-xs font-bold uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-ping"></span>
              Gainstars Live Interactive Classrooms
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Live Broadcast Masterclasses & Q&A Arena
            </h1>
            <p className="text-xs sm:text-sm text-slate-300">
              Engage directly with Gainstars Lead Instructors. Ask questions in real-time, vote on peer discussions, and code collaboratively in live stream lectures.
            </p>
          </div>

          {/* Quick Stats Pill */}
          <div className="flex items-center gap-4 bg-slate-800/80 p-3 rounded-2xl border border-slate-700">
            <div className="text-center px-2">
              <div className="text-lg font-bold text-amber-400">
                {activeClass.attendeesCount}+
              </div>
              <div className="text-[10px] text-slate-400 uppercase font-semibold">
                Live Learners
              </div>
            </div>
            <div className="h-8 w-px bg-slate-700"></div>
            <div className="text-center px-2">
              <div className="text-lg font-bold text-blue-400">
                {activeClass.questions.length}
              </div>
              <div className="text-[10px] text-slate-400 uppercase font-semibold">
                Q&A Threads
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid: Stream & Discussion Studio */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Live Stream Player + Scratchpad (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Live Video Stage */}
          <div className="relative group">
            {/* Ambient Backlight Glow */}
            <div className="absolute -inset-1 bg-gradient-to-r from-red-600/30 via-amber-500/20 to-blue-600/30 rounded-3xl blur-xl opacity-75 group-hover:opacity-100 transition duration-700 -z-10 pointer-events-none" />

            <div className="bg-slate-950 rounded-3xl overflow-hidden border border-slate-800 shadow-2xl relative">
              {/* Live Indicator Bar */}
              <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 px-4 py-3 flex items-center justify-between text-xs border-b border-slate-800/90">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="px-2.5 py-0.5 rounded-full bg-red-600 text-white font-extrabold text-[10px] uppercase tracking-wider flex items-center gap-1.5 shadow-xs">
                    <span className="w-2 h-2 bg-white rounded-full animate-ping"></span>
                    LIVE STREAM
                  </span>
                  <span className="text-slate-200 font-semibold truncate max-w-xs sm:max-w-md font-serif text-xs sm:text-sm">
                    {activeClass.title}
                  </span>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-[11px] font-mono text-emerald-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                    1080p60 Ultra HD
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-300 text-xs bg-slate-900/90 px-2.5 py-1 rounded-lg border border-slate-800">
                    <Users className="w-3.5 h-3.5 text-amber-400" />
                    <span className="font-mono font-bold text-amber-300">{activeClass.attendeesCount}</span>
                  </div>
                  <a
                    href={`https://www.youtube.com/watch?v=${activeClass.youtubeId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Watch live directly on YouTube"
                    className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* YouTube Stream Embed */}
              <div className="relative aspect-video w-full bg-black">
                <iframe
                  src={`https://www.youtube.com/embed/${activeClass.youtubeId}?autoplay=1&mute=0&rel=0&modestbranding=1`}
                  title={activeClass.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="w-full h-full border-0"
                />

                {/* Floating Reaction Emojis Overlay */}
                <div className="absolute bottom-4 right-4 pointer-events-none flex flex-col gap-2 items-center z-20">
                  {reactions.map((r) => (
                    <div
                      key={r.id}
                      className="text-2xl animate-bounce duration-1000 transform transition-transform filter drop-shadow-md"
                    >
                      {r.emoji}
                    </div>
                  ))}
                </div>
              </div>

              {/* Reaction Bar & Quick Actions */}
              <div className="p-3.5 bg-slate-950 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-semibold text-slate-400 hidden sm:inline">
                    Interactive Reactions:
                  </span>
                  {['🔥', '👏', '⭐', '💡', '❤️', '🚀', '🙌'].map((emoji) => (
                    <button
                      key={emoji}
                      onClick={() => handleSendReaction(emoji)}
                      className="px-2.5 py-1 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-sm transition-transform active:scale-130 cursor-pointer shadow-xs hover:border-amber-400/40"
                    >
                      {emoji}
                    </button>
                  ))}
                </div>

                {activeClass.scratchpadCode && (
                  <button
                    onClick={() =>
                      onOpenPlaygroundWithCode(
                        activeClass.scratchpadCode || '',
                        'javascript'
                      )
                    }
                    className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow-sm"
                  >
                    <Code2 className="w-3.5 h-3.5" />
                    <span>Open Code in Sandbox</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Instructor & Class Information */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <img
                  src={activeClass.instructorAvatar}
                  alt={activeClass.instructorName}
                  className="w-12 h-12 rounded-full object-cover border-2 border-blue-600 shadow-xs"
                />
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    {activeClass.instructorName}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {activeClass.instructorTitle}
                  </p>
                </div>
              </div>

              <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold border border-blue-100">
                {activeClass.category}
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {activeClass.description}
            </p>

            {/* Prerequisites */}
            {activeClass.prerequisites && activeClass.prerequisites.length > 0 && (
              <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold text-slate-500">
                  Prerequisites:
                </span>
                {activeClass.prerequisites.map((req, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-700 text-xs font-medium"
                  >
                    {req}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Upcoming Live Classes Selector */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-2 font-serif">
                <Calendar className="w-4 h-4 text-blue-600" />
                Gainstars Weekly Masterclass Broadcasts
              </h3>
              <span className="text-xs text-slate-400 font-medium">{classes.length} Sessions Scheduled</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {classes.map((c) => (
                <div
                  key={c.id}
                  onClick={() => setSelectedClassId(c.id)}
                  className={`p-3 rounded-2xl border transition-all cursor-pointer flex gap-3 group relative overflow-hidden ${
                    c.id === selectedClassId
                      ? 'bg-blue-50/80 border-blue-400 ring-2 ring-blue-500/30 shadow-md'
                      : 'bg-slate-50/70 border-slate-200 hover:border-slate-300 hover:bg-white'
                  }`}
                >
                  {/* Thumbnail */}
                  <div className="relative w-24 h-16 sm:w-28 sm:h-20 rounded-xl overflow-hidden bg-slate-950 shrink-0 border border-slate-200 shadow-xs">
                    <img
                      src={c.thumbnail}
                      alt={c.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    
                    {c.status === 'live' ? (
                      <span className="absolute top-1 left-1 px-1.5 py-0.2 rounded bg-red-600 text-white font-extrabold text-[8px] uppercase tracking-wider animate-pulse flex items-center gap-0.5 shadow-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
                        LIVE
                      </span>
                    ) : (
                      <span className="absolute top-1 left-1 px-1.5 py-0.2 rounded bg-slate-900/80 text-amber-300 font-bold text-[8px] uppercase border border-amber-500/30">
                        UPCOMING
                      </span>
                    )}

                    <span className="absolute bottom-1 right-1 px-1 py-0.2 rounded bg-black/80 text-white font-mono text-[9px] font-semibold">
                      {c.durationMinutes}m
                    </span>
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
                    <div>
                      <div className="text-[10px] font-bold text-amber-600 uppercase tracking-wider truncate mb-0.5">
                        {c.category}
                      </div>
                      <h4 className="text-xs font-bold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-2 leading-snug">
                        {c.title}
                      </h4>
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1 border-t border-slate-100">
                      <span className="truncate max-w-[120px]">{c.instructorName}</span>
                      <span className="font-semibold text-slate-700 font-mono text-[10px]">{c.status === 'live' ? 'Now' : c.startTime.split('(')[0]}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Q&A Discussion Studio & Polls (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col h-full min-h-[620px]">
            {/* Tab Navigation Header */}
            <div className="flex border-b border-slate-200 bg-slate-50">
              <button
                onClick={() => setActiveSubTab('qa')}
                className={`flex-1 py-3 px-3 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                  activeSubTab === 'qa'
                    ? 'bg-white text-blue-600 border-b-2 border-blue-600'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <HelpCircle className="w-3.5 h-3.5" />
                Live Q&A ({activeClass.questions.length})
              </button>

              <button
                onClick={() => setActiveSubTab('polls')}
                className={`flex-1 py-3 px-3 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                  activeSubTab === 'polls'
                    ? 'bg-white text-blue-600 border-b-2 border-blue-600'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Flame className="w-3.5 h-3.5 text-amber-500" />
                Live Polls ({activeClass.polls.length})
              </button>

              {activeClass.scratchpadCode && (
                <button
                  onClick={() => setActiveSubTab('scratchpad')}
                  className={`flex-1 py-3 px-3 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                    activeSubTab === 'scratchpad'
                      ? 'bg-white text-blue-600 border-b-2 border-blue-600'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Terminal className="w-3.5 h-3.5" />
                  Live Code
                </button>
              )}
            </div>

            {/* TAB 1: Live Q&A Discussion */}
            {activeSubTab === 'qa' && (
              <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-4">
                  {/* Filter & Subtitle */}
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-700">
                      Live Question Discussion
                    </span>
                    <div className="flex items-center gap-1 bg-slate-100 p-0.5 rounded-lg text-[11px] font-semibold">
                      <button
                        onClick={() => setFilterQuestion('all')}
                        className={`px-2 py-0.5 rounded ${
                          filterQuestion === 'all'
                            ? 'bg-white text-slate-900 shadow-2xs'
                            : 'text-slate-500'
                        }`}
                      >
                        All
                      </button>
                      <button
                        onClick={() => setFilterQuestion('top')}
                        className={`px-2 py-0.5 rounded ${
                          filterQuestion === 'top'
                            ? 'bg-white text-slate-900 shadow-2xs'
                            : 'text-slate-500'
                        }`}
                      >
                        Top Voted
                      </button>
                      <button
                        onClick={() => setFilterQuestion('unanswered')}
                        className={`px-2 py-0.5 rounded ${
                          filterQuestion === 'unanswered'
                            ? 'bg-white text-slate-900 shadow-2xs'
                            : 'text-slate-500'
                        }`}
                      >
                        Open
                      </button>
                    </div>
                  </div>

                  {/* Questions Feed */}
                  <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
                    {filteredQuestions.length === 0 ? (
                      <div className="p-6 text-center text-slate-400 text-xs">
                        No questions in this category yet. Be the first to ask the instructor!
                      </div>
                    ) : (
                      filteredQuestions.map((q) => (
                        <div
                          key={q.id}
                          className={`p-3.5 rounded-xl border transition-all ${
                            q.isAnswered
                              ? 'bg-emerald-50/50 border-emerald-200'
                              : 'bg-slate-50 border-slate-100 hover:border-slate-200'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex items-center gap-2">
                              <img
                                src={q.studentAvatar}
                                alt={q.studentName}
                                className="w-6 h-6 rounded-full object-cover"
                              />
                              <span className="text-xs font-bold text-slate-900">
                                {q.studentName}
                              </span>
                              <span className="text-[10px] text-slate-400">
                                {q.timestamp}
                              </span>
                            </div>

                            {/* Upvote Button */}
                            <button
                              onClick={() => handleUpvoteQuestion(q.id)}
                              className={`px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1 transition-colors cursor-pointer ${
                                q.userUpvoted
                                  ? 'bg-blue-600 text-white'
                                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                              }`}
                            >
                              <ThumbsUp className="w-3 h-3" />
                              <span>{q.upvotes}</span>
                            </button>
                          </div>

                          {/* Question Text */}
                          <p className="text-xs text-slate-800 font-medium mt-2 leading-relaxed">
                            {q.text}
                          </p>

                          {/* Optional Code Snippet in Question */}
                          {q.codeSnippet && (
                            <pre className="mt-2 p-2.5 rounded-lg bg-slate-900 text-slate-200 font-mono text-[11px] overflow-x-auto">
                              <code>{q.codeSnippet}</code>
                            </pre>
                          )}

                          {/* Tutor Answer Box */}
                          {q.isAnswered && q.answerText && (
                            <div className="mt-3 p-3 rounded-lg bg-emerald-100/70 border border-emerald-200 space-y-1">
                              <div className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-900">
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                                <span>Answered by {q.answeredBy || 'Instructor'}:</span>
                              </div>
                              <p className="text-xs text-emerald-950 leading-relaxed">
                                {q.answerText}
                              </p>
                            </div>
                          )}
                        </div>
                      ))
                    )}
                  </div>
                </div>

                {/* Post New Question Form */}
                <form
                  onSubmit={handlePostQuestion}
                  className="pt-3 border-t border-slate-100 space-y-2.5"
                >
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold text-slate-700">
                      Ask Instructor a Question
                    </label>
                    <button
                      type="button"
                      onClick={() => setShowCodeInput(!showCodeInput)}
                      className="text-[11px] font-semibold text-blue-600 hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <Code2 className="w-3 h-3" />
                      {showCodeInput ? 'Hide Code' : 'Attach Code Snippet'}
                    </button>
                  </div>

                  <div className="relative">
                    <input
                      type="text"
                      value={newQuestionText}
                      onChange={(e) => setNewQuestionText(e.target.value)}
                      placeholder="Type your question for the live discussion..."
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-hidden bg-slate-50"
                    />
                  </div>

                  {showCodeInput && (
                    <textarea
                      value={newQuestionSnippet}
                      onChange={(e) => setNewQuestionSnippet(e.target.value)}
                      placeholder="// Paste code snippet here (optional)..."
                      rows={3}
                      className="w-full p-2.5 rounded-xl border border-slate-200 font-mono text-xs focus:ring-2 focus:ring-blue-500 outline-hidden bg-slate-900 text-slate-200"
                    />
                  )}

                  <button
                    type="submit"
                    disabled={!newQuestionText.trim()}
                    className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs flex items-center justify-center gap-1.5 shadow-xs transition-colors cursor-pointer disabled:opacity-40"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Submit Question to Broadcast Q&A</span>
                  </button>
                </form>
              </div>
            )}

            {/* TAB 2: Live Interactive Polls */}
            {activeSubTab === 'polls' && (
              <div className="p-4 sm:p-5 space-y-5 overflow-y-auto max-h-[560px]">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-700">
                    Live Instructor Concept Polls
                  </span>
                  <span className="text-[11px] text-slate-400 font-medium">
                    Answer to compare live with cohort
                  </span>
                </div>

                <div className="space-y-4">
                  {activeClass.polls.map((poll) => (
                    <div
                      key={poll.id}
                      className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3"
                    >
                      <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                        {poll.question}
                      </h4>

                      {poll.codeSnippet && (
                        <pre className="p-2.5 rounded-lg bg-slate-900 text-slate-200 font-mono text-[11px] overflow-x-auto">
                          <code>{poll.codeSnippet}</code>
                        </pre>
                      )}

                      <div className="space-y-2">
                        {poll.options.map((opt) => {
                          const pct =
                            poll.totalVotes > 0
                              ? Math.round((opt.votes / poll.totalVotes) * 100)
                              : 0;
                          const isUserSelected = poll.userVotedOptionId === opt.id;
                          const isCorrect = poll.correctOptionId === opt.id;

                          return (
                            <button
                              key={opt.id}
                              disabled={Boolean(poll.userVotedOptionId)}
                              onClick={() => handleVotePoll(poll.id, opt.id)}
                              className={`w-full p-3 rounded-xl border text-left text-xs font-semibold relative overflow-hidden transition-all cursor-pointer ${
                                isUserSelected
                                  ? 'bg-blue-50 border-blue-400 ring-1 ring-blue-500'
                                  : 'bg-white border-slate-200 hover:border-slate-300'
                              }`}
                            >
                              {/* Percentage Fill Bar */}
                              {poll.userVotedOptionId && (
                                <div
                                  className={`absolute top-0 bottom-0 left-0 opacity-15 transition-all duration-500 ${
                                    isCorrect ? 'bg-emerald-600' : 'bg-blue-600'
                                  }`}
                                  style={{ width: `${pct}%` }}
                                />
                              )}

                              <div className="relative z-10 flex items-center justify-between">
                                <span className="text-slate-800">{opt.text}</span>
                                {poll.userVotedOptionId && (
                                  <span className="font-mono text-slate-600 font-bold ml-2">
                                    {pct}% ({opt.votes})
                                  </span>
                                )}
                              </div>
                            </button>
                          );
                        })}
                      </div>

                      {poll.userVotedOptionId && poll.explanation && (
                        <div className="p-3 rounded-xl bg-blue-50 border border-blue-100 text-xs text-blue-900 leading-relaxed">
                          <span className="font-bold">💡 Instructor Note: </span>
                          {poll.explanation}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 3: Shared Live Code Scratchpad */}
            {activeSubTab === 'scratchpad' && activeClass.scratchpadCode && (
              <div className="p-4 sm:p-5 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-700">
                      Instructor Shared Code Stream
                    </span>
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(activeClass.scratchpadCode || '');
                        setCopiedCode(true);
                        setTimeout(() => setCopiedCode(false), 2000);
                      }}
                      className="text-xs text-blue-600 hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      {copiedCode ? (
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                      <span>{copiedCode ? 'Copied' : 'Copy Code'}</span>
                    </button>
                  </div>

                  <pre className="p-4 rounded-xl bg-slate-900 text-emerald-400 font-mono text-xs overflow-x-auto leading-relaxed border border-slate-800">
                    <code>{activeClass.scratchpadCode}</code>
                  </pre>
                </div>

                <button
                  onClick={() =>
                    onOpenPlaygroundWithCode(
                      activeClass.scratchpadCode || '',
                      'javascript'
                    )
                  }
                  className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-xs transition-colors cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Execute Code in Live Code Sandbox</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
