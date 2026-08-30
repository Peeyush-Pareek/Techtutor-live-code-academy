import React, { useState } from 'react';
import {
  Trophy,
  Medal,
  Flame,
  Award,
  TrendingUp,
  TrendingDown,
  Minus,
  Sparkles,
  Search,
  Zap,
  Target,
  Clock,
  ChevronRight,
  ThumbsUp,
  Filter,
  CheckCircle2,
  Crown
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { GlobalLeaderboardEntry, TechCategory } from '../types';
import { MOCK_GLOBAL_LEADERBOARD } from '../data/mockData';

interface GlobalLeaderboardProps {
  onStartQuizChallenge?: () => void;
  currentUserXP?: number;
}

export const GlobalLeaderboard: React.FC<GlobalLeaderboardProps> = ({
  onStartQuizChallenge,
  currentUserXP,
}) => {
  const [leaderboard, setLeaderboard] = useState<GlobalLeaderboardEntry[]>(MOCK_GLOBAL_LEADERBOARD);
  const [timeframe, setTimeframe] = useState<'weekly' | 'monthly' | 'alltime'>('weekly');
  const [selectedTrack, setSelectedTrack] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [cheeredUsers, setCheeredUsers] = useState<Record<string, number>>({});
  const [showCheerToast, setShowCheerToast] = useState<string | null>(null);

  const currentUser = leaderboard.find((u) => u.isCurrentUser) || leaderboard[3];

  const tracks = [
    'All',
    'Mobile App Dev',
    'PHP & Web',
    'Git & DevOps',
    'Data Structures & Algorithms',
  ];

  // Dynamic sorting and filtering based on timeframe and track
  const filteredLeaderboard = leaderboard
    .filter((user) => {
      const matchesTrack = selectedTrack === 'All' || user.topTrack === selectedTrack;
      const matchesSearch =
        user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.badges.some((b) => b.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesTrack && matchesSearch;
    })
    .sort((a, b) => {
      if (timeframe === 'weekly') {
        return b.weeklyHighScore - a.weeklyHighScore;
      }
      return b.totalXP - a.totalXP;
    })
    .map((user, idx) => ({
      ...user,
      rank: idx + 1,
    }));

  const topThree = filteredLeaderboard.slice(0, 3);
  const remainingUsers = filteredLeaderboard.slice(3);

  const handleCelebrate = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#F59E0B', '#3B82F6', '#10B981', '#8B5CF6'],
    });
  };

  const handleCheerUser = (userId: string, userName: string) => {
    setCheeredUsers((prev) => ({
      ...prev,
      [userId]: (prev[userId] || 0) + 1,
    }));
    setShowCheerToast(`🎉 Sent congratulations & cheer to ${userName}!`);
    setTimeout(() => setShowCheerToast(null), 3000);
  };

  return (
    <div className="space-y-6">
      {/* Toast Alert for Cheer Interaction */}
      {showCheerToast && (
        <div className="fixed top-20 right-6 z-50 bg-slate-900 text-white px-4 py-2.5 rounded-xl shadow-xl border border-amber-500/30 text-xs font-semibold flex items-center gap-2 animate-in fade-in slide-in-from-top-2 duration-200">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>{showCheerToast}</span>
        </div>
      )}

      {/* Season Banner & Weekly Bounty */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-2xl p-6 sm:p-7 text-white border border-slate-800 shadow-md flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative overflow-hidden">
        <div className="space-y-2 max-w-xl z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-bold">
            <Trophy className="w-3.5 h-3.5 text-amber-400 fill-current" />
            Season 14 High Score Arena &bull; Live Ranking
          </div>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white flex items-center gap-2">
            Global Academic & Technical Leaderboard
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Compete with students across 42+ countries. Earn XP by completing quizzes in Mobile Architecture, PHP MySQL PDO, Git workflows, and DSA. Top 3 gain VIP 1-on-1 mentorship with <strong className="text-amber-300">Peeyush Pareek</strong>!
          </p>
        </div>

        {/* Weekly Countdown Box */}
        <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/10 flex flex-col items-center sm:items-end text-right z-10 w-full sm:w-auto">
          <div className="flex items-center gap-1.5 text-xs text-amber-300 font-semibold mb-1">
            <Clock className="w-3.5 h-3.5" />
            <span>Weekly Sprint Ends In</span>
          </div>
          <div className="text-xl font-mono font-black text-white tracking-wider">
            2d 14h 32m
          </div>
          <div className="text-[11px] text-slate-300 mt-1">
            Prize Pool: <span className="text-amber-400 font-bold">1,500 Star Points + VIP Pass</span>
          </div>
        </div>

        {/* Decorative background glow */}
        <div className="absolute -right-10 -bottom-10 w-60 h-60 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
      </div>

      {/* Current User Standing Highlight Card */}
      {currentUser && (
        <div className="bg-gradient-to-r from-blue-50 via-indigo-50/70 to-purple-50 rounded-2xl border-2 border-blue-200 p-5 sm:p-6 shadow-xs flex flex-col lg:flex-row justify-between items-start lg:items-center gap-5">
          <div className="flex items-center gap-4">
            <div className="relative">
              <img
                src={currentUser.avatar}
                alt={currentUser.name}
                className="w-14 h-14 rounded-2xl object-cover border-2 border-blue-500 shadow-sm"
              />
              <span className="absolute -bottom-1.5 -right-1.5 bg-blue-600 text-white font-mono text-[10px] font-black px-1.5 py-0.5 rounded-md border border-white">
                #{currentUser.rank}
              </span>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-slate-900">
                  {currentUser.name}
                </h3>
                <span className="text-sm" title={currentUser.country}>
                  {currentUser.countryFlag}
                </span>
                <span className="bg-blue-100 text-blue-800 text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                  {currentUser.tier} Tier
                </span>
              </div>
              <p className="text-xs text-slate-600 mt-0.5 flex items-center gap-2 flex-wrap">
                <span>Top 2.8% Global Percentile</span>
                <span>&bull;</span>
                <span className="flex items-center gap-1 text-amber-700 font-semibold">
                  <Flame className="w-3.5 h-3.5 fill-current text-amber-500" />
                  {currentUser.streakDays} Day Streak
                </span>
                <span>&bull;</span>
                <span className="text-emerald-700 font-semibold">
                  {currentUser.accuracyRate}% Accuracy
                </span>
              </p>
            </div>
          </div>

          {/* User Score Metrics */}
          <div className="flex items-center gap-3 sm:gap-6 w-full lg:w-auto justify-between sm:justify-end border-t lg:border-t-0 pt-3 lg:pt-0 border-slate-200">
            <div className="text-center px-3 py-1.5 bg-white rounded-xl border border-slate-200/80 shadow-2xs">
              <div className="text-[11px] text-slate-500 font-medium">Weekly Score</div>
              <div className="text-base font-black text-blue-600 font-mono">
                {currentUser.weeklyHighScore} XP
              </div>
            </div>

            <div className="text-center px-3 py-1.5 bg-white rounded-xl border border-slate-200/80 shadow-2xs">
              <div className="text-[11px] text-slate-500 font-medium">All-Time XP</div>
              <div className="text-base font-black text-purple-700 font-mono">
                {currentUserXP || currentUser.totalXP} XP
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleCelebrate}
                className="px-3.5 py-2 rounded-xl bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold border border-slate-300 shadow-2xs transition-colors cursor-pointer flex items-center gap-1.5"
                title="Trigger Celebration Confetti"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                <span>Celebrate</span>
              </button>

              {onStartQuizChallenge && (
                <button
                  onClick={onStartQuizChallenge}
                  className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer flex items-center gap-1.5"
                >
                  <Zap className="w-3.5 h-3.5 fill-current" />
                  <span>Take Quiz (+XP)</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Top 3 Podium Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
        {/* Silver - Rank 2 */}
        {topThree[1] && (
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col items-center text-center relative order-2 md:order-1 hover:border-slate-300 transition-all">
            <div className="w-8 h-8 rounded-full bg-slate-100 border border-slate-300 text-slate-700 font-bold text-xs flex items-center justify-center absolute top-4 left-4 shadow-2xs">
              🥈 2
            </div>
            <div className="relative mt-2">
              <img
                src={topThree[1].avatar}
                alt={topThree[1].name}
                className="w-16 h-16 rounded-2xl object-cover border-2 border-slate-300 shadow-sm"
              />
              <span className="absolute -bottom-1 -right-1 text-base">
                {topThree[1].countryFlag}
              </span>
            </div>
            <h4 className="font-bold text-slate-900 text-sm mt-3 flex items-center gap-1">
              {topThree[1].name}
            </h4>
            <span className="text-[11px] text-slate-500">{topThree[1].topTrack}</span>

            <div className="mt-3 w-full bg-slate-50 rounded-xl p-2.5 border border-slate-100 flex items-center justify-around text-xs">
              <div>
                <div className="text-[10px] text-slate-400 font-semibold uppercase">Weekly</div>
                <div className="font-black text-slate-800 font-mono">{topThree[1].weeklyHighScore} XP</div>
              </div>
              <div className="w-px h-6 bg-slate-200" />
              <div>
                <div className="text-[10px] text-slate-400 font-semibold uppercase">Accuracy</div>
                <div className="font-black text-emerald-600 font-mono">{topThree[1].accuracyRate}%</div>
              </div>
            </div>

            <button
              onClick={() => handleCheerUser(topThree[1].id, topThree[1].name)}
              className="mt-3 w-full py-1.5 rounded-lg bg-slate-50 hover:bg-slate-100 text-slate-600 text-xs font-semibold flex items-center justify-center gap-1.5 border border-slate-200 cursor-pointer transition-colors"
            >
              <ThumbsUp className="w-3.5 h-3.5 text-blue-600" />
              <span>Cheer {cheeredUsers[topThree[1].id] ? `(${cheeredUsers[topThree[1].id]})` : ''}</span>
            </button>
          </div>
        )}

        {/* Gold - Rank 1 (Champion) */}
        {topThree[0] && (
          <div className="bg-gradient-to-b from-amber-500/10 via-amber-500/5 to-white rounded-2xl border-2 border-amber-300 p-5 shadow-sm flex flex-col items-center text-center relative order-1 md:order-2 md:-translate-y-2 hover:border-amber-400 transition-all">
            <div className="w-9 h-9 rounded-full bg-amber-400 text-amber-950 font-black text-sm flex items-center justify-center absolute top-4 left-4 shadow-sm border border-amber-200">
              <Crown className="w-5 h-5 fill-amber-950" />
            </div>
            <span className="bg-amber-100 text-amber-800 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider absolute top-4 right-4">
              #1 Champion
            </span>

            <div className="relative mt-3">
              <img
                src={topThree[0].avatar}
                alt={topThree[0].name}
                className="w-20 h-20 rounded-2xl object-cover border-3 border-amber-400 shadow-md ring-4 ring-amber-400/20"
              />
              <span className="absolute -bottom-1 -right-1 text-lg">
                {topThree[0].countryFlag}
              </span>
            </div>

            <h4 className="font-bold text-slate-900 text-base mt-3 flex items-center gap-1">
              {topThree[0].name}
            </h4>
            <span className="text-xs font-semibold text-amber-800">{topThree[0].topTrack}</span>

            <div className="mt-3 w-full bg-amber-50/80 rounded-xl p-3 border border-amber-200/60 flex items-center justify-around text-xs">
              <div>
                <div className="text-[10px] text-amber-800 font-bold uppercase">Weekly High</div>
                <div className="font-black text-amber-900 font-mono text-sm">{topThree[0].weeklyHighScore} XP</div>
              </div>
              <div className="w-px h-7 bg-amber-200" />
              <div>
                <div className="text-[10px] text-amber-800 font-bold uppercase">Accuracy</div>
                <div className="font-black text-emerald-700 font-mono text-sm">{topThree[0].accuracyRate}%</div>
              </div>
            </div>

            <button
              onClick={() => handleCheerUser(topThree[0].id, topThree[0].name)}
              className="mt-3 w-full py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 shadow-xs cursor-pointer transition-colors"
            >
              <ThumbsUp className="w-3.5 h-3.5 fill-current" />
              <span>Congratulate Champion {cheeredUsers[topThree[0].id] ? `(${cheeredUsers[topThree[0].id]})` : ''}</span>
            </button>
          </div>
        )}

        {/* Bronze - Rank 3 */}
        {topThree[2] && (
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col items-center text-center relative order-3 md:order-3 hover:border-slate-300 transition-all">
            <div className="w-8 h-8 rounded-full bg-amber-700/10 border border-amber-700/30 text-amber-900 font-bold text-xs flex items-center justify-center absolute top-4 left-4 shadow-2xs">
              🥉 3
            </div>
            <div className="relative mt-2">
              <img
                src={topThree[2].avatar}
                alt={topThree[2].name}
                className="w-16 h-16 rounded-2xl object-cover border-2 border-amber-600/40 shadow-sm"
              />
              <span className="absolute -bottom-1 -right-1 text-base">
                {topThree[2].countryFlag}
              </span>
            </div>
            <h4 className="font-bold text-slate-900 text-sm mt-3 flex items-center gap-1">
              {topThree[2].name}
            </h4>
            <span className="text-[11px] text-slate-500">{topThree[2].topTrack}</span>

            <div className="mt-3 w-full bg-slate-50 rounded-xl p-2.5 border border-slate-100 flex items-center justify-around text-xs">
              <div>
                <div className="text-[10px] text-slate-400 font-semibold uppercase">Weekly</div>
                <div className="font-black text-slate-800 font-mono">{topThree[2].weeklyHighScore} XP</div>
              </div>
              <div className="w-px h-6 bg-slate-200" />
              <div>
                <div className="text-[10px] text-slate-400 font-semibold uppercase">Accuracy</div>
                <div className="font-black text-emerald-600 font-mono">{topThree[2].accuracyRate}%</div>
              </div>
            </div>

            <button
              onClick={() => handleCheerUser(topThree[2].id, topThree[2].name)}
              className="mt-3 w-full py-1.5 rounded-lg bg-slate-50 hover:bg-slate-100 text-slate-600 text-xs font-semibold flex items-center justify-center gap-1.5 border border-slate-200 cursor-pointer transition-colors"
            >
              <ThumbsUp className="w-3.5 h-3.5 text-blue-600" />
              <span>Cheer {cheeredUsers[topThree[2].id] ? `(${cheeredUsers[topThree[2].id]})` : ''}</span>
            </button>
          </div>
        )}
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        {/* Timeframe Tabs */}
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl w-full sm:w-auto">
          <button
            onClick={() => setTimeframe('weekly')}
            className={`flex-1 sm:flex-none px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              timeframe === 'weekly'
                ? 'bg-white text-blue-600 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            🔥 Weekly High Scores
          </button>
          <button
            onClick={() => setTimeframe('monthly')}
            className={`flex-1 sm:flex-none px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              timeframe === 'monthly'
                ? 'bg-white text-blue-600 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            📅 Monthly Sprint
          </button>
          <button
            onClick={() => setTimeframe('alltime')}
            className={`flex-1 sm:flex-none px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              timeframe === 'alltime'
                ? 'bg-white text-blue-600 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            👑 All-Time Legends
          </button>
        </div>

        {/* Track Filter & Search */}
        <div className="flex items-center gap-3 w-full md:w-auto flex-wrap sm:flex-nowrap">
          <select
            value={selectedTrack}
            onChange={(e) => setSelectedTrack(e.target.value)}
            className="bg-slate-50 border border-slate-200 text-slate-800 text-xs font-semibold px-3 py-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 cursor-pointer"
          >
            {tracks.map((track) => (
              <option key={track} value={track}>
                {track === 'All' ? 'All Disciplines' : track}
              </option>
            ))}
          </select>

          <div className="relative flex-1 sm:w-60">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search rankers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 pl-8 pr-3 py-2 rounded-xl text-xs text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
            />
          </div>
        </div>
      </div>

      {/* Global Ranked Table */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/80 border-b border-slate-200 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                <th className="py-3 px-4">Rank</th>
                <th className="py-3 px-4">Student & Specialty</th>
                <th className="py-3 px-4 text-center">Country</th>
                <th className="py-3 px-4 text-center">Streak</th>
                <th className="py-3 px-4 text-center">Accuracy</th>
                <th className="py-3 px-4 text-right">Weekly High</th>
                <th className="py-3 px-4 text-right">Total XP</th>
                <th className="py-3 px-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {filteredLeaderboard.map((user) => {
                const isTop3 = user.rank <= 3;
                const isMe = Boolean(user.isCurrentUser);

                return (
                  <tr
                    key={user.id}
                    className={`transition-colors ${
                      isMe
                        ? 'bg-blue-50/70 font-semibold'
                        : 'hover:bg-slate-50/60'
                    }`}
                  >
                    {/* Rank */}
                    <td className="py-3.5 px-4 font-mono font-bold">
                      <div className="flex items-center gap-2">
                        {user.rank === 1 && <span className="text-amber-500 text-sm">🥇</span>}
                        {user.rank === 2 && <span className="text-slate-400 text-sm">🥈</span>}
                        {user.rank === 3 && <span className="text-amber-700 text-sm">🥉</span>}
                        {user.rank > 3 && (
                          <span className="text-slate-600 font-bold w-5 text-center">
                            #{user.rank}
                          </span>
                        )}

                        {/* Rank change indicator */}
                        {user.changeStatus === 'up' && (
                          <span className="text-emerald-600 flex items-center text-[10px]" title={`Up ${user.changePositions} positions`}>
                            <TrendingUp className="w-3 h-3" />
                          </span>
                        )}
                        {user.changeStatus === 'down' && (
                          <span className="text-rose-500 flex items-center text-[10px]" title={`Down ${user.changePositions} positions`}>
                            <TrendingDown className="w-3 h-3" />
                          </span>
                        )}
                        {user.changeStatus === 'same' && (
                          <span className="text-slate-300 flex items-center text-[10px]" title="No change">
                            <Minus className="w-3 h-3" />
                          </span>
                        )}
                      </div>
                    </td>

                    {/* Student Name & Specialty */}
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={user.avatar}
                          alt={user.name}
                          className="w-9 h-9 rounded-xl object-cover border border-slate-200 shrink-0"
                        />
                        <div>
                          <div className="font-bold text-slate-900 flex items-center gap-1.5">
                            <span>{user.name}</span>
                            {isMe && (
                              <span className="bg-blue-600 text-white text-[9px] font-black px-1.5 py-0.2 rounded">
                                YOU
                              </span>
                            )}
                          </div>
                          <div className="text-[11px] text-slate-500 flex items-center gap-1.5 flex-wrap mt-0.5">
                            <span>{user.topTrack}</span>
                            <span>&bull;</span>
                            <span className="text-slate-400">{user.quizzesCompleted} quizzes</span>
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* Country */}
                    <td className="py-3.5 px-4 text-center">
                      <span className="text-lg" title={user.country}>
                        {user.countryFlag}
                      </span>
                    </td>

                    {/* Streak */}
                    <td className="py-3.5 px-4 text-center">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 font-bold text-[11px] border border-amber-200">
                        <Flame className="w-3 h-3 fill-current text-amber-500" />
                        {user.streakDays}d
                      </span>
                    </td>

                    {/* Accuracy */}
                    <td className="py-3.5 px-4 text-center font-mono font-bold text-emerald-600">
                      {user.accuracyRate}%
                    </td>

                    {/* Weekly High Score */}
                    <td className="py-3.5 px-4 text-right font-mono font-bold text-blue-600">
                      {user.weeklyHighScore} XP
                    </td>

                    {/* Total XP */}
                    <td className="py-3.5 px-4 text-right font-mono font-bold text-slate-800">
                      {user.totalXP} XP
                    </td>

                    {/* Action Cheer */}
                    <td className="py-3.5 px-4 text-center">
                      <button
                        onClick={() => handleCheerUser(user.id, user.name)}
                        className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-blue-50 text-slate-600 hover:text-blue-700 text-[11px] font-semibold transition-colors cursor-pointer border border-slate-200"
                        title={`Cheer ${user.name}`}
                      >
                        👏 {cheeredUsers[user.id] || ''}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
