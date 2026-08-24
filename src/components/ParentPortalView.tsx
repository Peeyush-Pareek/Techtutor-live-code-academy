import React, { useState } from 'react';
import {
  ShieldCheck,
  Award,
  TrendingUp,
  Clock,
  CheckCircle2,
  Calendar,
  Star,
  Printer,
  Download,
  MessageSquare,
  Sparkles,
  BookOpen,
  ArrowUpRight,
  Flame,
  AlertCircle
} from 'lucide-react';
import { ParentChildData, BookingSession } from '../types';
import { MOCK_PARENT_DATA } from '../data/mockData';

interface ParentPortalViewProps {
  onScheduleSessionForChild: () => void;
}

export const ParentPortalView: React.FC<ParentPortalViewProps> = ({
  onScheduleSessionForChild,
}) => {
  const [data] = useState<ParentChildData>(MOCK_PARENT_DATA);
  const [isReportExported, setIsReportExported] = useState(false);

  const handlePrintReport = () => {
    window.print();
  };

  const handleDownloadPDF = () => {
    setIsReportExported(true);
    setTimeout(() => setIsReportExported(false), 3000);
  };

  return (
    <div className="space-y-6 pb-16">
      {/* Top Banner */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 text-slate-900 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="flex items-center gap-4">
          <img
            src={data.childAvatar}
            alt={data.childName}
            className="w-16 h-16 rounded-2xl object-cover border-2 border-slate-200 shadow-xs"
          />
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-purple-50 text-purple-700 border border-purple-100 text-[11px] font-bold">
              <ShieldCheck className="w-3.5 h-3.5" />
              Parent Oversight & Performance Hub
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              {data.childName}'s Learning Performance
            </h1>
            <p className="text-xs text-slate-600">
              {data.grade} &bull; Active Study Streak: <strong className="text-slate-900 font-bold">{data.currentStreak} Days</strong> 🔥
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handlePrintReport}
            className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            Print Report
          </button>

          <button
            onClick={handleDownloadPDF}
            className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-semibold text-xs flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4" />
            {isReportExported ? 'Exported PDF!' : 'Export Weekly PDF'}
          </button>
        </div>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Weekly Study Hours</span>
            <Clock className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-2xl font-bold text-slate-900">
            {data.weeklyHours} hrs
          </div>
          <span className="text-[11px] text-emerald-600 font-semibold">
            +3.5 hrs vs last week (Goal: 10 hrs)
          </span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Average Quiz Score</span>
            <Award className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl font-bold text-slate-900">
            94.3%
          </div>
          <span className="text-[11px] text-emerald-600 font-semibold">
            Top 5% in Academy
          </span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Active Courses</span>
            <BookOpen className="w-4 h-4 text-purple-600" />
          </div>
          <div className="text-2xl font-bold text-slate-900">
            {data.coursesInProgress} Modules
          </div>
          <span className="text-[11px] text-slate-500">
            React 19, Python AI, DSA Patterns
          </span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Certificates Earned</span>
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-bold text-slate-900">
            {data.certificatesEarned} Verified
          </div>
          <span className="text-[11px] text-emerald-600 font-semibold">
            Ready for portfolio showcase
          </span>
        </div>
      </div>

      {/* Two-Column Section: Weekly Activity Chart & Official Tutor Feedback */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Weekly Activity & Quizzes (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Weekly Learning Hours Bar Representation */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-blue-600" />
                Weekly Study Time Breakdown (Mon - Sun)
              </h3>
              <span className="text-xs text-slate-400 font-medium">Daily Target: 1.5 hrs</span>
            </div>

            <div className="grid grid-cols-7 gap-2 pt-2 items-end h-40">
              {data.weeklyActivity.map((day) => {
                const maxHour = 3.0;
                const heightPct = Math.min(100, (day.hours / maxHour) * 100);

                return (
                  <div key={day.day} className="flex flex-col items-center gap-1.5 h-full justify-end">
                    <span className="text-[10px] font-bold text-slate-800">
                      {day.hours}h
                    </span>
                    <div className="w-full bg-slate-100 rounded-t-xl h-full flex items-end overflow-hidden">
                      <div
                        className="w-full bg-blue-600 rounded-t-xl transition-all duration-500"
                        style={{ height: `${heightPct}%` }}
                      />
                    </div>
                    <span className="text-[11px] font-semibold text-slate-500">{day.day}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Recent Quiz Scores */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Award className="w-4 h-4 text-amber-500" />
              Recent Quiz & Assessment Grades
            </h3>

            <div className="space-y-3">
              {data.recentQuizzes.map((quiz, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 border border-slate-100"
                >
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">
                      {quiz.topic}
                    </h4>
                    <span className="text-[10px] text-slate-400">{quiz.date}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100">
                      {quiz.score} / {quiz.maxScore}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Tutor Official Reviews, Strengths & Next Actions (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Tutor Written Feedback */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Star className="w-4 h-4 text-amber-500" />
                Tutor Feedback & Notes
              </h3>
              <button
                onClick={onScheduleSessionForChild}
                className="text-xs text-blue-600 font-semibold hover:underline"
              >
                + Book 1-on-1
              </button>
            </div>

            <div className="space-y-3">
              {data.tutorFeedback.map((feedback, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-2"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-900">
                      {feedback.tutorName}
                    </span>
                    <span className="text-[10px] text-slate-400">{feedback.date}</span>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed italic">
                    "{feedback.comment}"
                  </p>

                  <div className="flex items-center gap-1 text-xs text-amber-600 font-bold">
                    <Star className="w-3 h-3 fill-current" />
                    <span>Rating: {feedback.rating} / 5.0</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Strengths & Growth Areas */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-purple-600" />
              Skill Strengths & Recommendation
            </h3>

            <div className="space-y-3 text-xs">
              <div>
                <span className="font-bold text-emerald-700 block mb-1">
                  🌟 Key Strengths:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {data.strengths.map((str) => (
                    <span
                      key={str}
                      className="bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-md border border-emerald-100 font-medium"
                    >
                      {str}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100">
                <span className="font-bold text-amber-700 block mb-1">
                  🎯 Focus For Next Week:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {data.areasToImprove.map((area) => (
                    <span
                      key={area}
                      className="bg-amber-50 text-amber-700 px-2 py-0.5 rounded-md border border-amber-100 font-medium"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
