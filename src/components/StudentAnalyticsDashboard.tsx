import React, { useState } from 'react';
import {
  TrendingUp,
  Clock,
  Award,
  BookOpen,
  Flame,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Play,
  Calendar,
  Zap,
  Target,
  FileCode,
  ShieldCheck,
  Trophy,
  ExternalLink,
  Star,
  Download,
  Share2,
  Check,
  Code2
} from 'lucide-react';
import { Course, CourseTier, CourseCompletionBadge, UserProfile } from '../types';
import { MOCK_COURSES, MOCK_COMPLETION_BADGES } from '../data/mockData';

interface StudentAnalyticsDashboardProps {
  userTier: CourseTier;
  currentUser?: UserProfile;
  earnedBadges?: CourseCompletionBadge[];
  onOpenPlayground: () => void;
  onOpenTutoring: () => void;
  onOpenPricing: () => void;
  onSelectCourse: (course: Course) => void;
  onViewBadgeCertificate?: (badge: CourseCompletionBadge) => void;
}

export const StudentAnalyticsDashboard: React.FC<StudentAnalyticsDashboardProps> = ({
  userTier,
  currentUser,
  earnedBadges = MOCK_COMPLETION_BADGES,
  onOpenPlayground,
  onOpenTutoring,
  onOpenPricing,
  onSelectCourse,
  onViewBadgeCertificate,
}) => {
  const [selectedBadge, setSelectedBadge] = useState<CourseCompletionBadge | null>(null);

  const skillsBreakdown = [
    { skill: 'React 19 & Full Stack Architecture', mastery: 98, level: 'Master' },
    { skill: 'Python & Generative AI Pipelines', mastery: 96, level: 'Master' },
    { skill: 'Data Structures & Algorithms', mastery: 94, level: 'Advanced' },
    { skill: 'Docker & Cloud Micro-VMs', mastery: 78, level: 'Intermediate' },
    { skill: 'SQL & Database Indexing', mastery: 92, level: 'Master' },
  ];

  return (
    <div className="space-y-6 pb-16">
      {/* Welcome & Gamified Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 text-slate-900 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-100 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            Gainstars Student Performance & Badge Hub &bull; Gainstars.in
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Welcome back, {currentUser?.name || 'Alex Rivera'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600">
            You have earned <strong className="text-slate-900 font-bold">{earnedBadges.length} Course Completion Badges</strong> and accumulated{' '}
            <strong className="text-amber-600 font-bold">{currentUser?.starPoints || 2450} Star XP</strong> on a 14-day study streak.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            onClick={onOpenPlayground}
            className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
          >
            <FileCode className="w-4 h-4" />
            Launch Sandbox
          </button>

          <button
            onClick={onOpenTutoring}
            className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Calendar className="w-4 h-4 text-slate-600" />
            Book Mentor
          </button>
        </div>
      </div>

      {/* Primary Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Metric 1: Verified Badges Earned */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <div className="text-xs font-bold text-slate-400 uppercase mb-2 flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5 text-amber-500" />
              Verified Badges
            </div>
            <div className="text-3xl font-bold text-slate-900">
              {earnedBadges.length}{' '}
              <span className="text-sm text-slate-400 font-normal">Earned</span>
            </div>
            <div className="text-[11px] text-emerald-600 font-bold mt-1">
              All Official Certificates Unlocked
            </div>
          </div>
          <span className="text-[11px] text-slate-500 mt-2 font-medium">
            Gainstars Verified Credential
          </span>
        </div>

        {/* Metric 2: Star XP & Gamification */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <div className="text-xs font-bold text-slate-400 uppercase mb-2 flex items-center gap-1.5">
              <Star className="w-3.5 h-3.5 text-amber-500 fill-current" />
              Gainstars XP
            </div>
            <div className="text-3xl font-bold text-amber-600">
              {currentUser?.starPoints || 2450}{' '}
              <span className="text-sm text-slate-400 font-normal">XP</span>
            </div>
            <div className="text-[10px] text-blue-600 font-bold mt-1">
              Top 3% Cohort Rank &bull; Star Level 8
            </div>
          </div>
          <span className="text-[11px] text-slate-500 mt-2 font-medium">
            Next Milestone at 3,000 XP
          </span>
        </div>

        {/* Metric 3: Quiz & Problem Accuracy */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <div className="text-xs font-bold text-slate-400 uppercase mb-2">
              Quiz & Code Accuracy
            </div>
            <div className="text-3xl font-bold text-slate-800">96.8%</div>
            <div className="text-[10px] text-emerald-600 font-bold mt-1">
              +4.2% from last week
            </div>
          </div>
          <span className="text-[11px] text-slate-500 mt-2 font-medium">
            Top 5% among cohort
          </span>
        </div>

        {/* Metric 4: Total Hours & Plan */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <div className="text-xs font-bold text-slate-400 uppercase mb-2">
              Active Plan & Track
            </div>
            <div className="text-2xl font-bold text-slate-900">54.2 hrs</div>
            <div className="text-[10px] text-blue-600 font-bold mt-1 uppercase tracking-wider">
              {currentUser?.targetTrack || 'Full Stack & AI Star'}
            </div>
          </div>
          <button
            onClick={onOpenPricing}
            className="text-[11px] text-blue-600 font-semibold hover:underline text-left mt-2"
          >
            Manage Membership Tier &rarr;
          </button>
        </div>
      </div>

      {/* FEATURE: EARNED COURSE COMPLETION BADGES SHOWCASE */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-600">
              <Trophy className="w-4 h-4 text-amber-500" />
              Gainstars Verified Course Completion Badges & Certificates
            </div>
            <h2 className="text-xl font-bold text-slate-900">
              Your Professional Credentials Ledger
            </h2>
            <p className="text-xs text-slate-500">
              Badges are automatically awarded upon finishing all video modules, practical quizzes, and coding challenges in a course.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              {earnedBadges.length} Courses Completed (100%)
            </span>
          </div>
        </div>

        {/* Badges Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {earnedBadges.map((badge) => (
            <div
              key={badge.id}
              className="p-5 rounded-2xl bg-gradient-to-b from-slate-50 to-white border border-slate-200 hover:border-blue-300 hover:shadow-md transition-all flex flex-col justify-between space-y-4 group relative overflow-hidden"
            >
              {/* Top Accent Strip */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 via-amber-500 to-indigo-600" />

              <div className="space-y-3">
                {/* Badge Header & Icon */}
                <div className="flex items-start justify-between gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 text-white flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
                    {badge.badgeIcon === 'Sparkles' ? (
                      <Sparkles className="w-6 h-6 text-amber-300" />
                    ) : badge.badgeIcon === 'Trophy' ? (
                      <Trophy className="w-6 h-6 text-amber-300" />
                    ) : (
                      <Code2 className="w-6 h-6 text-blue-200" />
                    )}
                  </div>

                  <span className="px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-700 text-[10px] font-bold border border-amber-200 uppercase tracking-wider flex items-center gap-1">
                    <Star className="w-3 h-3 fill-current text-amber-500" />
                    {badge.grade}
                  </span>
                </div>

                <div>
                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                    {badge.badgeName}
                  </h3>
                  <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-1">
                    {badge.courseTitle}
                  </p>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                  {badge.description}
                </p>

                {/* Skills Chips */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {badge.skills.slice(0, 3).map((sk) => (
                    <span
                      key={sk}
                      className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-[10px] font-medium"
                    >
                      {sk}
                    </span>
                  ))}
                  {badge.skills.length > 3 && (
                    <span className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-500 text-[10px] font-medium">
                      +{badge.skills.length - 3} more
                    </span>
                  )}
                </div>
              </div>

              {/* Action Button: View & Print Certificate */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <div className="text-[10px] text-slate-400 font-mono">
                  Issued: {badge.issuedAt}
                </div>

                <button
                  onClick={() => onViewBadgeCertificate && onViewBadgeCertificate(badge)}
                  className="px-3 py-1.5 rounded-xl bg-blue-50 hover:bg-blue-600 text-blue-700 hover:text-white font-bold text-xs flex items-center gap-1.5 transition-all shadow-2xs cursor-pointer"
                >
                  <Award className="w-3.5 h-3.5" />
                  <span>View Certificate</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Two Column Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Skill Mastery (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Target className="w-4 h-4 text-blue-600" />
                Technology Skill Mastery Index
              </h3>
              <span className="text-xs text-slate-400 font-medium">
                Evaluated across 32 tasks & assignments
              </span>
            </div>

            <div className="space-y-4">
              {skillsBreakdown.map((item) => (
                <div key={item.skill} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-800">
                      {item.skill}
                    </span>
                    <span className="text-slate-500 font-mono text-[11px]">
                      {item.mastery}% &bull; {item.level}
                    </span>
                  </div>

                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-blue-600 h-full rounded-full transition-all duration-500"
                      style={{ width: `${item.mastery}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* AI Recommendation Card */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-purple-700 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-purple-600" />
                AI Learning Roadmap & Milestone
              </span>
              <span className="text-[10px] bg-purple-50 text-purple-700 px-2 py-0.5 rounded-full font-bold border border-purple-100">
                Next Badge: Cloud Architect
              </span>
            </div>

            <h4 className="text-sm font-bold text-slate-900">
              Final Milestone: Containerize & Deploy with Docker on Google Cloud Run
            </h4>

            <p className="text-xs text-slate-600 leading-relaxed">
              You are only 1 module away from earning the <strong className="text-slate-800">Cloud & DevOps Certified Star</strong> badge. Finish the remaining 2 lessons to claim your certificate!
            </p>

            <button
              onClick={() => {
                const cloudCourse = MOCK_COURSES.find((c) => c.category === 'Cloud & DevOps');
                if (cloudCourse) onSelectCourse(cloudCourse);
              }}
              className="px-3.5 py-1.5 rounded-xl bg-purple-50 hover:bg-purple-100 text-purple-700 border border-purple-200 font-semibold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Play className="w-3 h-3 fill-current" />
              Resume Cloud Course & Claim Badge
            </button>
          </div>
        </div>

        {/* Right Column: In-Progress Modules (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-blue-600" />
              All Enrolled Courses & Progress
            </h3>

            <div className="space-y-3">
              {MOCK_COURSES.slice(0, 3).map((course, idx) => (
                <div
                  key={course.id}
                  className="p-4 rounded-xl bg-slate-50 border border-slate-100 flex flex-col justify-between space-y-3 hover:border-slate-200 transition-colors"
                >
                  <div className="flex items-start gap-3">
                    <img
                      src={course.thumbnail}
                      alt={course.title}
                      className="w-14 h-10 rounded-lg object-cover flex-shrink-0"
                    />
                    <div className="overflow-hidden">
                      <div className="flex items-center gap-1.5">
                        <h4 className="text-xs font-bold text-slate-900 truncate">
                          {course.title}
                        </h4>
                      </div>
                      <p className="text-[11px] text-slate-500">
                        {idx === 0
                          ? '100% Completed • Badge Earned 🏅'
                          : idx === 1
                          ? '100% Completed • Badge Earned 🏅'
                          : 'Progress: 80% • 1 Lesson Remaining'}
                      </p>
                    </div>
                  </div>

                  <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        idx < 2 ? 'bg-emerald-600' : 'bg-blue-600'
                      }`}
                      style={{ width: `${idx < 2 ? 100 : 80}%` }}
                    />
                  </div>

                  <button
                    onClick={() => onSelectCourse(course)}
                    className="w-full py-1.5 rounded-lg bg-white hover:bg-slate-100 text-blue-600 border border-slate-200 font-semibold text-xs flex items-center justify-center gap-1 transition-colors cursor-pointer shadow-xs"
                  >
                    <Play className="w-3 h-3 fill-current" />
                    Open Course Player
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
