import React, { useState } from 'react';
import {
  Search,
  Play,
  Sparkles,
  BookOpen,
  Clock,
  Star,
  Users,
  Award,
  Lock,
  Layers,
  ChevronRight,
  Youtube,
  CheckCircle2,
  Filter,
  FileCode,
  ArrowRight,
  ShieldAlert,
  ExternalLink,
  Smartphone,
  Server,
  GitBranch,
  Brain,
  Video,
} from 'lucide-react';
import { Course, CourseTier, TechCategory, Lesson } from '../types';
import { MOCK_COURSES, PEEYUSH_AVATAR_URL, PEEYUSH_YOUTUBE_CHANNEL } from '../data/mockData';
import { VideoThumbnailBadge } from './VideoThumbnailBadge';

interface CourseCatalogViewProps {
  userTier: CourseTier;
  onOpenPricing: () => void;
  onSelectCourseLesson: (course: Course, lesson: Lesson) => void;
  onOpenPlaygroundWithCode: (code: string, lang: string) => void;
  onOpenTutoring: () => void;
  onOpenAICourseAdvisor?: () => void;
  onOpenMobileAppModal?: () => void;
}

export const CourseCatalogView: React.FC<CourseCatalogViewProps> = ({
  userTier,
  onOpenPricing,
  onSelectCourseLesson,
  onOpenPlaygroundWithCode,
  onOpenTutoring,
  onOpenAICourseAdvisor,
  onOpenMobileAppModal,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedTierFilter, setSelectedTierFilter] = useState<string>('All');

  const categories = [
    'All',
    'Mobile App Dev',
    'PHP & Web',
    'Git & DevOps',
    'Data Structures & Algorithms',
  ];
  const tierFilters = ['All', 'Free', 'Premium', 'Gold', 'VIP'];

  // Check if student's tier can access a course/lesson tier
  const canAccessTier = (tier: CourseTier): boolean => {
    if (tier === 'free') return true;
    if (userTier === 'vip') return true;
    if (userTier === 'gold') return tier === 'premium' || tier === 'gold';
    if (userTier === 'premium') return tier === 'premium';
    return false;
  };

  const filteredCourses = MOCK_COURSES.filter((course) => {
    const matchesSearch =
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase())) ||
      course.instructor.name.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = selectedCategory === 'All' || course.category === selectedCategory;
    const matchesTier = selectedTierFilter === 'All' || course.tier.toLowerCase() === selectedTierFilter.toLowerCase();

    return matchesSearch && matchesCategory && matchesTier;
  });

  const getTierBadgeStyle = (tier: CourseTier) => {
    switch (tier) {
      case 'gold':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'vip':
        return 'bg-purple-50 text-purple-700 border-purple-200';
      case 'premium':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      default:
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
    }
  };

  return (
    <div className="space-y-6 pb-16">
      {/* Featured Lead Instructor YouTube Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-slate-900 via-blue-950 to-indigo-950 text-white p-6 sm:p-8 shadow-xl border border-blue-900/50 relative overflow-hidden">
        {/* Background glow accents */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-64 h-64 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-4 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-500/20 text-red-300 border border-red-500/30 text-xs font-bold">
                <Youtube className="w-3.5 h-3.5 fill-current text-red-400" />
                Official YouTube Masterclasses
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 text-[11px] font-semibold">
                <Star className="w-3 h-3 fill-current" /> Gainstars Academy
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white leading-tight">
              Master Tech with <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-amber-300">Peeyush Pareek</span>
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Curated masterclasses in <strong>Mobile Application Development</strong>, <strong>PHP Web Architecture</strong>, <strong>Git & GitHub Workflows</strong>, and <strong>Data Structures & Algorithms</strong> with live interactive sandboxes, verified certificates, and 1-on-1 scheduling.
            </p>

            {/* Instructor Quick Card */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/15">
                <img
                  src={PEEYUSH_AVATAR_URL}
                  alt="Peeyush Pareek"
                  className="w-10 h-10 rounded-full object-cover border-2 border-amber-400 shadow-md"
                />
                <div>
                  <div className="text-xs font-bold text-white flex items-center gap-1">
                    Peeyush Pareek
                    <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />
                  </div>
                  <div className="text-[11px] text-slate-300">Lead Instructor & Founder &bull; Gainstars.in</div>
                </div>
              </div>

              <a
                href={PEEYUSH_YOUTUBE_CHANNEL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold transition-all shadow-md hover:scale-102"
              >
                <Youtube className="w-4 h-4 fill-current" />
                <span>Visit YouTube Channel</span>
                <ExternalLink className="w-3 h-3 opacity-80" />
              </a>
            </div>
          </div>

          <div className="flex flex-row lg:flex-col gap-3 shrink-0 w-full sm:w-auto">
            <button
              onClick={() => {
                const firstCourse = MOCK_COURSES[0];
                if (firstCourse && firstCourse.lessons[0]) {
                  onSelectCourseLesson(firstCourse, firstCourse.lessons[0]);
                }
              }}
              className="flex-1 sm:flex-initial px-6 py-3.5 rounded-2xl bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer hover:shadow-blue-500/25"
            >
              <Play className="w-4 h-4 fill-current" />
              Start Mobile App Course
            </button>

            <button
              onClick={onOpenTutoring}
              className="flex-1 sm:flex-initial px-6 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all border border-white/20 cursor-pointer"
            >
              <Users className="w-4 h-4 text-amber-300" />
              Schedule 1-on-1 Class
            </button>
          </div>
        </div>
      </div>

      {/* VidyaMarg AI Advisor Prompt Callout */}
      {onOpenAICourseAdvisor && (
        <div className="bg-gradient-to-r from-amber-950 via-slate-900 to-blue-950 text-white rounded-2xl p-4 sm:p-5 border border-amber-500/30 shadow-md flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-400/40 flex items-center justify-center shrink-0">
              <Sparkles className="w-6 h-6 text-amber-300" />
            </div>
            <div>
              <div className="text-sm sm:text-base font-bold text-white flex items-center gap-2">
                <span>Unsure which course matches your path?</span>
                <span className="bg-amber-400 text-slate-950 font-extrabold text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wider font-serif">
                  विद्यामार्ग VidyaMarg AI
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-0.5">
                Our Sanskrit-inspired VidyaMarg Acharya AI analyzes your background, time commitment, and career aspirations to design an optimal learning trajectory.
              </p>
            </div>
          </div>
          <button
            id="catalog-open-ai-advisor-btn"
            onClick={onOpenAICourseAdvisor}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 hover:from-amber-300 hover:to-amber-500 text-slate-950 font-bold text-xs sm:text-sm shrink-0 shadow-md hover:scale-102 transition-transform cursor-pointer flex items-center justify-center gap-2"
          >
            <Brain className="w-4 h-4" />
            <span>Consult VidyaMarg AI</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Filter & Search Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row gap-3 justify-between items-stretch md:items-center">
          {/* Search Input */}
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search Mobile App, PHP, Git, DSA, or lessons..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 pl-10 pr-4 py-2.5 rounded-xl text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:outline-none transition-all"
            />
          </div>

          {/* Tier Filters */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            <span className="text-xs font-semibold text-slate-500 mr-1 flex items-center gap-1">
              <Filter className="w-3.5 h-3.5" /> Tier:
            </span>
            {tierFilters.map((tier) => (
              <button
                key={tier}
                onClick={() => setSelectedTierFilter(tier)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  selectedTierFilter === tier
                    ? 'bg-blue-50 text-blue-700 border border-blue-100 font-bold'
                    : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200/60'
                }`}
              >
                {tier}
              </button>
            ))}
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pt-1 no-scrollbar border-t border-slate-100">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-slate-900 text-white font-semibold shadow-xs'
                  : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200/60'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Course Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredCourses.map((course) => {
          const isTierAccessible = canAccessTier(course.tier);

          return (
            <div
              key={course.id}
              className="group flex flex-col bg-white rounded-3xl border border-slate-200/90 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:border-amber-300/80 relative"
            >
              {/* YouTube Video Frame Thumbnail with overlay badges */}
              <div className="relative aspect-video w-full overflow-hidden bg-slate-950 cursor-pointer" onClick={() => isTierAccessible && onSelectCourseLesson(course, course.lessons[0])}>
                <img
                  src={course.thumbnail}
                  alt={course.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />

                {/* Glowing Center Play Overlay */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-80 group-hover:opacity-100 transition-opacity">
                  <div className="w-13 h-13 rounded-2xl bg-red-600/90 text-white flex items-center justify-center shadow-lg group-hover:scale-115 transition-transform duration-300 border border-white/30 backdrop-blur-xs">
                    <Play className="w-6 h-6 fill-current translate-x-0.5" />
                  </div>
                </div>

                {/* Top Badges */}
                <div className="absolute top-3 left-3 flex items-center gap-1.5 z-10">
                  <span
                    className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border shadow-xs ${getTierBadgeStyle(
                      course.tier
                    )}`}
                  >
                    {course.tier} Tier
                  </span>

                  <span className="text-[10px] bg-red-600 text-white font-extrabold px-2 py-0.5 rounded-full flex items-center gap-1 shadow-sm">
                    <Youtube className="w-3 h-3 fill-current" /> YouTube 4K
                  </span>
                </div>

                {/* Lock overlay if locked */}
                {!isTierAccessible && (
                  <div className="absolute top-3 right-3 bg-slate-950/90 text-amber-300 border border-amber-500/40 px-2 py-0.5 rounded-lg flex items-center gap-1 text-[10px] font-bold z-10 shadow-md">
                    <Lock className="w-3 h-3" />
                    <span>{course.tier.toUpperCase()} ONLY</span>
                  </div>
                )}

                {/* Bottom Video duration & lecture stats */}
                <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-xs text-white z-10">
                  <span className="flex items-center gap-1.5 bg-slate-950/85 backdrop-blur-md px-2.5 py-1 rounded-xl text-[11px] font-semibold border border-slate-700/60 shadow-xs">
                    <Video className="w-3.5 h-3.5 text-red-400" />
                    <span>{course.lessonsCount} Masterclasses</span>
                  </span>
                  <span className="flex items-center gap-1.5 bg-slate-950/85 backdrop-blur-md px-2.5 py-1 rounded-xl text-[11px] font-semibold text-slate-200 border border-slate-700/60 shadow-xs font-mono">
                    <Clock className="w-3.5 h-3.5 text-amber-400" />
                    <span>{course.totalHours}</span>
                  </span>
                </div>
              </div>

              {/* Course Info */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className="font-bold text-amber-600 uppercase tracking-wider text-[11px]">
                      {course.category}
                    </span>
                    <span className="flex items-center gap-1 text-slate-700 font-bold text-xs">
                      <Star className="w-3.5 h-3.5 text-amber-500 fill-current" />
                      {course.rating} <span className="text-slate-400 font-normal">({course.reviewCount})</span>
                    </span>
                  </div>

                  <h3
                    onClick={() => isTierAccessible && onSelectCourseLesson(course, course.lessons[0])}
                    className="text-sm sm:text-base font-bold text-slate-900 group-hover:text-amber-600 transition-colors line-clamp-2 leading-snug cursor-pointer font-serif"
                  >
                    {course.title}
                  </h3>

                  <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                    {course.subtitle}
                  </p>
                </div>

                {/* Skills tags */}
                <div className="flex flex-wrap gap-1.5">
                  {course.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-semibold bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md"
                    >
                      {tag}
                    </span>
                  ))}
                  {course.tags.length > 3 && (
                    <span className="text-[10px] text-slate-400 px-1">+{course.tags.length - 3}</span>
                  )}
                </div>

                {/* Instructor & Actions Footer */}
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <img
                      src={course.instructor.avatar}
                      alt={course.instructor.name}
                      className="w-8 h-8 rounded-full object-cover border border-amber-400 shrink-0 shadow-xs"
                    />
                    <div className="text-left min-w-0">
                      <div className="text-xs font-bold text-slate-800 truncate">
                        {course.instructor.name}
                      </div>
                      <div className="text-[10px] text-slate-400 truncate">Gainstars.in</div>
                    </div>
                  </div>

                  {/* Primary CTA */}
                  <div className="flex items-center gap-1.5 shrink-0">
                    {course.playlistUrl && (
                      <a
                        href={course.playlistUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Watch Full Playlist on YouTube"
                        className="p-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 transition-colors"
                      >
                        <Youtube className="w-3.5 h-3.5 fill-current" />
                      </a>
                    )}

                    {isTierAccessible ? (
                      <button
                        onClick={() => onSelectCourseLesson(course, course.lessons[0])}
                        className="px-3.5 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm transition-all cursor-pointer border border-slate-800 hover:border-amber-400"
                      >
                        <Play className="w-3 h-3 fill-current text-amber-400" />
                        <span>Watch & Code</span>
                      </button>
                    ) : (
                      <button
                        onClick={onOpenPricing}
                        className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 text-xs font-bold flex items-center gap-1.5 shadow-sm transition-transform cursor-pointer"
                      >
                        <Lock className="w-3 h-3" />
                        Unlock
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Mobile App Download & QR Code Section */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col lg:flex-row items-center justify-between gap-6 relative overflow-hidden">
        <div className="absolute top-0 right-1/4 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 text-center sm:text-left z-10">
          {/* Real QR Code SVG Graphic */}
          <div className="p-3 bg-white rounded-2xl shadow-lg shrink-0 border-2 border-amber-400">
            <svg
              className="w-24 h-24 sm:w-28 sm:h-28"
              viewBox="0 0 100 100"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* QR Code Pattern Simulation */}
              <rect width="100" height="100" fill="white" />
              {/* Top-Left Corner Box */}
              <rect x="10" y="10" width="26" height="26" fill="#0f172a" rx="4" />
              <rect x="15" y="15" width="16" height="16" fill="white" rx="2" />
              <rect x="19" y="19" width="8" height="8" fill="#0f172a" rx="1" />

              {/* Top-Right Corner Box */}
              <rect x="64" y="10" width="26" height="26" fill="#0f172a" rx="4" />
              <rect x="69" y="15" width="16" height="16" fill="white" rx="2" />
              <rect x="73" y="19" width="8" height="8" fill="#0f172a" rx="1" />

              {/* Bottom-Left Corner Box */}
              <rect x="10" y="64" width="26" height="26" fill="#0f172a" rx="4" />
              <rect x="15" y="69" width="16" height="16" fill="white" rx="2" />
              <rect x="19" y="73" width="8" height="8" fill="#0f172a" rx="1" />

              {/* Data Blocks */}
              <rect x="42" y="12" width="6" height="6" fill="#2563eb" />
              <rect x="52" y="12" width="6" height="6" fill="#0f172a" />
              <rect x="42" y="24" width="6" height="6" fill="#0f172a" />
              <rect x="52" y="24" width="6" height="6" fill="#2563eb" />

              <rect x="12" y="42" width="6" height="6" fill="#0f172a" />
              <rect x="24" y="42" width="6" height="6" fill="#2563eb" />
              <rect x="12" y="52" width="6" height="6" fill="#2563eb" />
              <rect x="24" y="52" width="6" height="6" fill="#0f172a" />

              <rect x="40" y="40" width="8" height="8" fill="#d97706" />
              <rect x="52" y="40" width="6" height="6" fill="#0f172a" />
              <rect x="40" y="52" width="6" height="6" fill="#0f172a" />
              <rect x="52" y="52" width="8" height="8" fill="#2563eb" />

              <rect x="64" y="42" width="6" height="6" fill="#0f172a" />
              <rect x="76" y="42" width="6" height="6" fill="#2563eb" />
              <rect x="86" y="42" width="6" height="6" fill="#0f172a" />
              <rect x="64" y="54" width="6" height="6" fill="#2563eb" />
              <rect x="76" y="54" width="6" height="6" fill="#0f172a" />

              <rect x="42" y="66" width="6" height="6" fill="#0f172a" />
              <rect x="52" y="66" width="6" height="6" fill="#2563eb" />
              <rect x="42" y="78" width="6" height="6" fill="#2563eb" />
              <rect x="52" y="78" width="6" height="6" fill="#0f172a" />

              <rect x="66" y="66" width="8" height="8" fill="#0f172a" />
              <rect x="78" y="66" width="6" height="6" fill="#d97706" />
              <rect x="66" y="78" width="6" height="6" fill="#2563eb" />
              <rect x="78" y="78" width="8" height="8" fill="#0f172a" />
            </svg>
            <div className="text-[9px] font-bold text-slate-900 text-center mt-1 uppercase tracking-tight">
              Scan with Phone
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[11px] font-bold">
                📱 Android & iOS Available
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30 text-[11px] font-bold">
                v2.4.0 APK + PWA
              </span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-white">
              Learn On The Go with Gainstars Mobile
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
              Scan this QR code with your smartphone camera to immediately install the Gainstars Mobile App with offline video caching, code runner, and Astra AI mentor.
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 z-10 w-full sm:w-auto shrink-0">
          {onOpenMobileAppModal && (
            <button
              onClick={onOpenMobileAppModal}
              className="px-5 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs sm:text-sm shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <Smartphone className="w-4 h-4" />
              <span>Download Mobile App</span>
            </button>
          )}
          <a
            href="https://gainstars.in"
            target="_blank"
            rel="noreferrer"
            className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-slate-200 font-semibold text-xs sm:text-sm border border-white/20 flex items-center justify-center gap-2 transition-colors"
          >
            <span>Visit Gainstars.in</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
};
