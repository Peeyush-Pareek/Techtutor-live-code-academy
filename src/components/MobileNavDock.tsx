import React from 'react';
import {
  GraduationCap,
  Radio,
  CalendarCheck,
  Code2,
  Award,
  User,
  Sparkles,
  Bot,
  DollarSign,
  ShieldCheck
} from 'lucide-react';
import { UserRole } from '../types';

interface MobileNavDockProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  userRole: UserRole;
  onOpenProfile: () => void;
  onOpenAIBot: () => void;
}

export const MobileNavDock: React.FC<MobileNavDockProps> = ({
  activeTab,
  setActiveTab,
  userRole,
  onOpenProfile,
  onOpenAIBot,
}) => {
  return (
    <nav
      aria-label="Mobile Navigation"
      className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 lg:hidden shadow-lg px-2 py-1.5 pb-safe"
    >
      <div className="flex items-center justify-around max-w-lg mx-auto">
        {userRole === 'student' && (
          <>
            <button
              onClick={() => setActiveTab('courses')}
              className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl transition-all cursor-pointer min-w-[54px] min-h-[44px] ${
                activeTab === 'courses'
                  ? 'text-blue-600 font-bold scale-105'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <GraduationCap className="w-5 h-5" />
              <span className="text-[10px] mt-0.5">Courses</span>
            </button>

            <button
              onClick={() => setActiveTab('live-class')}
              className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl transition-all cursor-pointer min-w-[54px] min-h-[44px] relative ${
                activeTab === 'live-class'
                  ? 'text-red-600 font-bold scale-105'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <span className="absolute top-1 right-3 w-2 h-2 rounded-full bg-red-500 animate-ping"></span>
              <Radio className="w-5 h-5" />
              <span className="text-[10px] mt-0.5">Live</span>
            </button>

            <button
              onClick={() => setActiveTab('scheduler')}
              className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl transition-all cursor-pointer min-w-[54px] min-h-[44px] ${
                activeTab === 'scheduler' || activeTab === 'tutoring'
                  ? 'text-blue-600 font-bold scale-105'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <CalendarCheck className="w-5 h-5" />
              <span className="text-[10px] mt-0.5">Schedule</span>
            </button>

            <button
              onClick={() => setActiveTab('sandbox')}
              className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl transition-all cursor-pointer min-w-[54px] min-h-[44px] ${
                activeTab === 'sandbox'
                  ? 'text-blue-600 font-bold scale-105'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <Code2 className="w-5 h-5" />
              <span className="text-[10px] mt-0.5">Code</span>
            </button>

            <button
              onClick={() => setActiveTab('analytics')}
              className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl transition-all cursor-pointer min-w-[54px] min-h-[44px] ${
                activeTab === 'analytics'
                  ? 'text-amber-600 font-bold scale-105'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <Award className="w-5 h-5" />
              <span className="text-[10px] mt-0.5">Badges</span>
            </button>
          </>
        )}

        {userRole === 'tutor' && (
          <>
            <button
              onClick={() => setActiveTab('scheduler')}
              className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl transition-all cursor-pointer min-w-[54px] min-h-[44px] ${
                activeTab === 'scheduler'
                  ? 'text-blue-600 font-bold scale-105'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <CalendarCheck className="w-5 h-5" />
              <span className="text-[10px] mt-0.5">Schedule</span>
            </button>

            <button
              onClick={() => setActiveTab('live-class')}
              className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl transition-all cursor-pointer min-w-[54px] min-h-[44px] ${
                activeTab === 'live-class'
                  ? 'text-red-600 font-bold scale-105'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <Radio className="w-5 h-5" />
              <span className="text-[10px] mt-0.5">Broadcast</span>
            </button>

            <button
              onClick={() => setActiveTab('tutor-portal')}
              className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl transition-all cursor-pointer min-w-[54px] min-h-[44px] ${
                activeTab === 'tutor-portal'
                  ? 'text-emerald-600 font-bold scale-105'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <DollarSign className="w-5 h-5" />
              <span className="text-[10px] mt-0.5">Earnings</span>
            </button>
          </>
        )}

        {userRole === 'parent' && (
          <>
            <button
              onClick={() => setActiveTab('parent-portal')}
              className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl transition-all cursor-pointer min-w-[54px] min-h-[44px] ${
                activeTab === 'parent-portal'
                  ? 'text-purple-600 font-bold scale-105'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <ShieldCheck className="w-5 h-5" />
              <span className="text-[10px] mt-0.5">Progress</span>
            </button>

            <button
              onClick={() => setActiveTab('scheduler')}
              className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl transition-all cursor-pointer min-w-[54px] min-h-[44px] ${
                activeTab === 'scheduler'
                  ? 'text-blue-600 font-bold scale-105'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <CalendarCheck className="w-5 h-5" />
              <span className="text-[10px] mt-0.5">Schedule</span>
            </button>
          </>
        )}

        {/* Universal Profile Button */}
        <button
          onClick={onOpenProfile}
          className="flex flex-col items-center justify-center py-1 px-2 rounded-xl text-slate-500 hover:text-slate-800 transition-all cursor-pointer min-w-[54px] min-h-[44px]"
        >
          <User className="w-5 h-5" />
          <span className="text-[10px] mt-0.5">Profile</span>
        </button>
      </div>
    </nav>
  );
};
