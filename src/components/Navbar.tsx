import React from 'react';
import {
  Code2,
  Video,
  GraduationCap,
  Award,
  DollarSign,
  ShieldCheck,
  Bot,
  Sparkles,
  Layers,
  HeartHandshake,
  User,
  Calendar,
  Zap,
  Star,
  UserPlus,
  Radio,
  ShieldAlert,
  BookOpen,
  Smartphone,
  Compass,
  Clock,
  Globe,
} from 'lucide-react';
import { UserRole, CourseTier, UserProfile } from '../types';
import { GainstarsLogo } from './GainstarsLogo';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  userRole: UserRole;
  setUserRole: (role: UserRole) => void;
  userTier: CourseTier;
  currentUser?: UserProfile;
  onOpenPricing: () => void;
  onOpenAIBot: () => void;
  onOpenProfile: () => void;
  onOpenAuthModal?: () => void;
  onOpenExportPublish?: () => void;
  onOpenMobileAppModal?: () => void;
  onOpenAICourseAdvisor?: () => void;
  onOpenMyEnrollments?: () => void;
  onOpenDigitalPresence?: () => void;
  upcomingSessionsCount?: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  userRole,
  setUserRole,
  userTier,
  currentUser,
  onOpenPricing,
  onOpenAIBot,
  onOpenProfile,
  onOpenAuthModal,
  onOpenExportPublish,
  onOpenMobileAppModal,
  onOpenAICourseAdvisor,
  onOpenMyEnrollments,
  onOpenDigitalPresence,
  upcomingSessionsCount = 1,
}) => {
  const getTierLabel = () => {
    switch (userTier) {
      case 'gold':
        return 'Gold Star';
      case 'vip':
        return 'VIP Star';
      case 'premium':
        return 'Pro Star';
      default:
        return 'Community Free';
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shrink-0 transition-colors shadow-xs">
      {/* Top Banner Notice */}
      <div className="w-full bg-slate-950 text-white px-4 py-1.5 text-xs flex items-center justify-between border-b border-slate-800">
        <div className="flex items-center gap-2 mx-auto sm:mx-0">
          <span className="bg-blue-600 text-white font-bold px-2 py-0.5 rounded text-[10px] uppercase tracking-wider flex items-center gap-1">
            <Star className="w-3 h-3 text-amber-400 fill-current" />
            GAINSTARS ACADEMY
          </span>
          <span className="text-slate-300 text-[11px] sm:text-xs">
            Live Stream Masterclasses &bull; Interactive Q&A Discussions &bull; Verified Certificates &bull; <a href="https://gainstars.in" target="_blank" rel="noreferrer" className="text-amber-400 hover:underline font-semibold">gainstars.in</a>
          </span>
        </div>

        <div className="hidden sm:flex items-center gap-3 text-[11px]">
          {onOpenMobileAppModal && (
            <button
              id="nav-top-mobile-app-btn"
              onClick={onOpenMobileAppModal}
              className="flex items-center gap-1 text-slate-300 hover:text-white transition-colors cursor-pointer font-medium"
            >
              <Smartphone className="w-3 h-3 text-amber-400" />
              <span>Mobile App</span>
            </button>
          )}
          {onOpenDigitalPresence && (
            <button
              onClick={onOpenDigitalPresence}
              className="flex items-center gap-1 text-slate-300 hover:text-white transition-colors cursor-pointer font-medium"
            >
              <Globe className="w-3 h-3 text-blue-400" />
              <span>Digital Presence & Embed</span>
            </button>
          )}
          {onOpenAICourseAdvisor && (
            <button
              id="nav-top-ai-advisor-btn"
              onClick={onOpenAICourseAdvisor}
              className="flex items-center gap-1 text-amber-300 hover:text-white font-medium transition-colors cursor-pointer"
            >
              <Sparkles className="w-3 h-3 text-amber-400" />
              <span>VidyaMarg AI (विद्यामार्ग)</span>
            </button>
          )}
          {onOpenAuthModal && (
            <button
              onClick={onOpenAuthModal}
              className="flex items-center gap-1 text-slate-300 hover:text-white font-medium transition-colors cursor-pointer"
            >
              <UserPlus className="w-3.5 h-3.5 text-slate-400" />
              <span>Student Registration</span>
            </button>
          )}
          <span className="text-slate-700">|</span>
          <button
            onClick={onOpenPricing}
            className="flex items-center gap-1 text-amber-400 hover:text-amber-300 font-semibold transition-colors cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Membership Plans</span>
          </button>
        </div>
      </div>

      {/* Main Header Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Logo & Brand */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setActiveTab('courses')}
              className="text-left cursor-pointer group hover:opacity-95 transition-opacity"
            >
              <GainstarsLogo size="md" />
            </button>

            {/* Tier Pill */}
            <button
              onClick={onOpenPricing}
              className="hidden xl:inline-flex items-center gap-1 text-xs font-semibold text-blue-700 px-2.5 py-1 bg-blue-50 hover:bg-blue-100 rounded-full border border-blue-100 transition-colors cursor-pointer ml-1"
            >
              <Sparkles className="w-3 h-3 text-amber-500" />
              {getTierLabel()}
            </button>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-1.5">
            {userRole === 'student' && (
              <>
                <button
                  onClick={() => setActiveTab('courses')}
                  className={`text-xs xl:text-sm px-2.5 xl:px-3 py-1.5 rounded-lg transition-colors cursor-pointer font-medium ${
                    activeTab === 'courses'
                      ? 'bg-blue-50 text-blue-700 font-semibold border border-blue-100'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  Courses & Video
                </button>

                {/* Mobile App & Simulator Dedicated Tab */}
                <button
                  id="nav-mobile-simulator-tab-btn"
                  onClick={() => setActiveTab('mobile-simulator')}
                  className={`text-xs xl:text-sm px-2.5 xl:px-3 py-1.5 rounded-lg transition-all cursor-pointer font-bold flex items-center gap-1.5 ${
                    activeTab === 'mobile-simulator'
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-500/25 ring-1 ring-blue-400'
                      : 'text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-200/80 shadow-2xs'
                  }`}
                >
                  <Smartphone className="w-3.5 h-3.5" />
                  <span>Mobile App Lab</span>
                  <span className="text-[9px] uppercase px-1.5 py-0.2 rounded-full bg-amber-400 text-slate-950 font-black">
                    Live
                  </span>
                </button>

                {onOpenAICourseAdvisor && (
                  <button
                    id="nav-ai-advisor-btn"
                    onClick={onOpenAICourseAdvisor}
                    className="text-xs xl:text-sm px-2.5 xl:px-3 py-1.5 rounded-lg transition-colors cursor-pointer font-medium flex items-center gap-1.5 bg-amber-50 text-amber-900 border border-amber-200 hover:bg-amber-100 shadow-2xs"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                    <span>VidyaMarg AI</span>
                  </button>
                )}

                {onOpenMyEnrollments && (
                  <button
                    id="nav-my-access-btn"
                    onClick={onOpenMyEnrollments}
                    className="text-xs xl:text-sm px-2.5 xl:px-3 py-1.5 rounded-lg transition-colors cursor-pointer font-medium flex items-center gap-1.5 text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                  >
                    <Clock className="w-3.5 h-3.5 text-blue-600" />
                    <span>My Access</span>
                  </button>
                )}

                {/* NEW: Live Class Broadcast Tab */}
                <button
                  onClick={() => setActiveTab('live-class')}
                  className={`text-xs xl:text-sm px-2.5 xl:px-3 py-1.5 rounded-lg transition-colors cursor-pointer font-medium flex items-center gap-1.5 ${
                    activeTab === 'live-class'
                      ? 'bg-red-50 text-red-700 font-semibold border border-red-200'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
                  <Radio className="w-3.5 h-3.5 text-red-600" />
                  <span>Live Class</span>
                </button>

                <button
                  onClick={() => setActiveTab('scheduler')}
                  className={`text-xs xl:text-sm px-2.5 xl:px-3 py-1.5 rounded-lg transition-colors cursor-pointer font-medium flex items-center gap-1.5 ${
                    activeTab === 'scheduler' || activeTab === 'tutoring'
                      ? 'bg-blue-50 text-blue-700 font-semibold border border-blue-100'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  <Calendar className="w-3.5 h-3.5" />
                  Class Scheduler
                </button>

                <button
                  onClick={() => setActiveTab('sandbox')}
                  className={`text-xs xl:text-sm px-2.5 xl:px-3 py-1.5 rounded-lg transition-colors cursor-pointer font-medium flex items-center gap-1.5 ${
                    activeTab === 'sandbox'
                      ? 'bg-blue-50 text-blue-700 font-semibold border border-blue-100'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  <Code2 className="w-3.5 h-3.5" />
                  Sandbox
                </button>

                <button
                  onClick={() => setActiveTab('quizzes')}
                  className={`text-xs xl:text-sm px-2.5 xl:px-3 py-1.5 rounded-lg transition-colors cursor-pointer font-medium flex items-center gap-1.5 ${
                    activeTab === 'quizzes'
                      ? 'bg-blue-50 text-blue-700 font-semibold border border-blue-100'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  <Award className="w-3.5 h-3.5" />
                  Quizzes
                </button>

                <button
                  onClick={() => setActiveTab('competitions')}
                  className={`text-xs xl:text-sm px-2.5 xl:px-3 py-1.5 rounded-lg transition-colors cursor-pointer font-medium flex items-center gap-1.5 ${
                    activeTab === 'competitions'
                      ? 'bg-blue-50 text-blue-700 font-semibold border border-blue-100'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  <Layers className="w-3.5 h-3.5" />
                  Arena
                </button>

                <button
                  onClick={() => setActiveTab('analytics')}
                  className={`text-xs xl:text-sm px-2.5 xl:px-3 py-1.5 rounded-lg transition-colors cursor-pointer font-medium flex items-center gap-1.5 ${
                    activeTab === 'analytics'
                      ? 'bg-blue-50 text-blue-700 font-semibold border border-blue-100'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  <Award className="w-3.5 h-3.5 text-amber-500" />
                  Analytics & Badges
                </button>
              </>
            )}

            {userRole === 'tutor' && (
              <>
                <button
                  onClick={() => setActiveTab('live-class')}
                  className={`text-sm px-3 py-1.5 rounded-lg transition-colors cursor-pointer font-medium flex items-center gap-1.5 ${
                    activeTab === 'live-class'
                      ? 'bg-red-50 text-red-700 font-semibold border border-red-200'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  <Radio className="w-3.5 h-3.5 text-red-600" />
                  Live Broadcast Room
                </button>
                <button
                  onClick={() => setActiveTab('scheduler')}
                  className={`text-sm px-3 py-1.5 rounded-lg transition-colors cursor-pointer font-medium flex items-center gap-1.5 ${
                    activeTab === 'scheduler' || activeTab === 'tutoring'
                      ? 'bg-blue-50 text-blue-700 font-semibold border border-blue-100'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  <Calendar className="w-3.5 h-3.5" />
                  Teaching Schedule & Slots
                </button>
                <button
                  onClick={() => setActiveTab('tutor-portal')}
                  className={`text-sm px-3 py-1.5 rounded-lg transition-colors cursor-pointer font-medium flex items-center gap-1.5 ${
                    activeTab === 'tutor-portal'
                      ? 'bg-emerald-50 text-emerald-700 font-semibold border border-emerald-100'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  <DollarSign className="w-3.5 h-3.5" />
                  Tutor Earnings & Payout
                </button>
              </>
            )}

            {userRole === 'parent' && (
              <>
                <button
                  onClick={() => setActiveTab('parent-portal')}
                  className={`text-sm px-3 py-1.5 rounded-lg transition-colors cursor-pointer font-medium flex items-center gap-1.5 ${
                    activeTab === 'parent-portal'
                      ? 'bg-purple-50 text-purple-700 font-semibold border border-purple-100'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Student Progress & Badges
                </button>
                <button
                  onClick={() => setActiveTab('scheduler')}
                  className={`text-sm px-3 py-1.5 rounded-lg font-medium transition-colors cursor-pointer flex items-center gap-1.5 ${
                    activeTab === 'scheduler' || activeTab === 'tutoring'
                      ? 'bg-blue-50 text-blue-700 font-semibold border border-blue-100'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  <HeartHandshake className="w-3.5 h-3.5" />
                  Schedule Mentoring
                </button>
              </>
            )}

            {userRole === 'admin' && (
              <>
                <button
                  onClick={() => setActiveTab('admin-portal')}
                  className={`text-sm px-3 py-1.5 rounded-lg font-bold transition-colors cursor-pointer flex items-center gap-1.5 ${
                    activeTab === 'admin-portal'
                      ? 'bg-amber-500 text-slate-950 font-black shadow-xs'
                      : 'text-slate-900 hover:bg-amber-100 font-bold'
                  }`}
                >
                  <ShieldAlert className="w-4 h-4 text-amber-900" />
                  Admin Operations Hub
                </button>
                <button
                  onClick={() => setActiveTab('courses')}
                  className={`text-sm px-3 py-1.5 rounded-lg font-medium transition-colors cursor-pointer flex items-center gap-1.5 ${
                    activeTab === 'courses'
                      ? 'bg-blue-50 text-blue-700 font-semibold border border-blue-100'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  View Catalog
                </button>
              </>
            )}
          </nav>

          {/* Right Area: Star XP + Role Switcher + AI + Profile */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Mobile App Button */}
            {onOpenMobileAppModal && (
              <button
                id="nav-mobile-app-btn"
                onClick={onOpenMobileAppModal}
                className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold shadow-2xs transition-colors cursor-pointer border border-slate-200"
                title="Get Gainstars Mobile App (Android APK / iOS / PWA)"
              >
                <Smartphone className="w-3.5 h-3.5 text-blue-600" />
                <span>Mobile App</span>
              </button>
            )}

            {/* Star Points Pill */}
            <div className="hidden md:flex items-center gap-1.5 px-2.5 py-1.5 bg-amber-50 rounded-xl border border-amber-200">
              <Star className="w-3.5 h-3.5 text-amber-500 fill-current" />
              <span className="text-xs font-bold text-amber-900">
                {currentUser?.starPoints || 2450} XP
              </span>
            </div>

            {/* AI Assistant Quick Pill */}
            <button
              onClick={onOpenAIBot}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer"
              title="Ask AI Tutor"
            >
              <Bot className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">AI Tutor</span>
            </button>

            {/* Role Dropdown */}
            <div className="flex items-center bg-slate-100 rounded-xl p-0.5 border border-slate-200">
              <select
                aria-label="Select User Role"
                value={userRole}
                onChange={(e) => setUserRole(e.target.value as UserRole)}
                className="text-xs font-semibold bg-white text-slate-800 py-1 px-2 rounded-lg border-0 shadow-2xs focus:ring-2 focus:ring-blue-500 cursor-pointer"
              >
                <option value="student">🎓 Student</option>
                <option value="tutor">👨‍🏫 Tutor</option>
                <option value="parent">🛡️ Parent</option>
                <option value="admin">⚡ Admin</option>
              </select>
            </div>

            {/* User Profile Card / Register Button */}
            <button
              onClick={onOpenProfile}
              className="flex items-center gap-2.5 border-l pl-3 border-slate-200 hover:opacity-90 transition-opacity text-left cursor-pointer"
            >
              <div className="text-right hidden xl:block">
                <div className="text-xs font-bold text-slate-900 leading-tight">
                  {currentUser?.name || 'Alex Rivera'}
                </div>
                <div className="text-[10px] text-slate-500 font-mono">
                  {currentUser?.studentId || 'GS-STU-88204'}
                </div>
              </div>
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-slate-200 border-2 border-white shadow-xs overflow-hidden">
                <img
                  src={currentUser?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"}
                  alt="Avatar"
                  className="w-full h-full object-cover"
                />
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Tabs */}
        <div className="lg:hidden flex items-center gap-1.5 overflow-x-auto py-2.5 border-t border-slate-100 no-scrollbar">
          {userRole === 'student' && (
            <>
              <button
                onClick={() => setActiveTab('courses')}
                className={`text-xs px-3 py-1.5 rounded-lg whitespace-nowrap font-semibold ${
                  activeTab === 'courses' ? 'bg-blue-50 text-blue-700 border border-blue-100' : 'text-slate-600 bg-slate-50'
                }`}
              >
                Courses
              </button>
              <button
                onClick={() => setActiveTab('mobile-simulator')}
                className={`text-xs px-3 py-1.5 rounded-lg whitespace-nowrap font-semibold flex items-center gap-1 ${
                  activeTab === 'mobile-simulator' ? 'bg-blue-600 text-white shadow-xs' : 'text-blue-700 bg-blue-50'
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" />
                <span>Mobile Lab</span>
              </button>
              <button
                onClick={() => setActiveTab('live-class')}
                className={`text-xs px-3 py-1.5 rounded-lg whitespace-nowrap font-semibold flex items-center gap-1 ${
                  activeTab === 'live-class' ? 'bg-red-50 text-red-700 border border-red-200' : 'text-slate-600 bg-slate-50'
                }`}
              >
                <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse"></span>
                Live Class
              </button>
              <button
                onClick={() => setActiveTab('scheduler')}
                className={`text-xs px-3 py-1.5 rounded-lg whitespace-nowrap font-semibold flex items-center gap-1 ${
                  activeTab === 'scheduler' || activeTab === 'tutoring' ? 'bg-blue-50 text-blue-700 border border-blue-100' : 'text-slate-600 bg-slate-50'
                }`}
              >
                <Calendar className="w-3.5 h-3.5" />
                Schedule
              </button>
              <button
                onClick={() => setActiveTab('sandbox')}
                className={`text-xs px-3 py-1.5 rounded-lg whitespace-nowrap font-semibold ${
                  activeTab === 'sandbox' ? 'bg-blue-50 text-blue-700 border border-blue-100' : 'text-slate-600 bg-slate-50'
                }`}
              >
                Sandbox
              </button>
              <button
                onClick={() => setActiveTab('quizzes')}
                className={`text-xs px-3 py-1.5 rounded-lg whitespace-nowrap font-semibold ${
                  activeTab === 'quizzes' ? 'bg-blue-50 text-blue-700 border border-blue-100' : 'text-slate-600 bg-slate-50'
                }`}
              >
                Quizzes
              </button>
              <button
                onClick={() => setActiveTab('competitions')}
                className={`text-xs px-3 py-1.5 rounded-lg whitespace-nowrap font-semibold ${
                  activeTab === 'competitions' ? 'bg-blue-50 text-blue-700 border border-blue-100' : 'text-slate-600 bg-slate-50'
                }`}
              >
                Arena
              </button>
              <button
                onClick={() => setActiveTab('analytics')}
                className={`text-xs px-3 py-1.5 rounded-lg whitespace-nowrap font-semibold ${
                  activeTab === 'analytics' ? 'bg-blue-50 text-blue-700 border border-blue-100' : 'text-slate-600 bg-slate-50'
                }`}
              >
                Badges & Stats
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
};
