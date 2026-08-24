import React, { useState } from 'react';
import {
  X,
  Play,
  Pause,
  Youtube,
  BookOpen,
  Sparkles,
  Clock,
  FileCode,
  CheckCircle2,
  Share2,
  ChevronRight,
  Bot,
  ExternalLink,
  MessageSquare,
  Lock,
  ArrowRight,
  Award,
  Check,
  Trophy
} from 'lucide-react';
import { Course, Lesson, VideoChapter, CourseTier } from '../types';
import confetti from 'canvas-confetti';

interface CoursePlayerModalProps {
  course: Course;
  activeLesson: Lesson;
  onSelectLesson: (lesson: Lesson) => void;
  onClose: () => void;
  onOpenPlaygroundWithCode: (code: string, lang: string) => void;
  userTier: CourseTier;
  onOpenPricing: () => void;
  completedLessonIds?: string[];
  onToggleLessonCompleted?: (lessonId: string, courseId: string) => void;
  onClaimBadge?: (course: Course) => void;
}

export const CoursePlayerModal: React.FC<CoursePlayerModalProps> = ({
  course,
  activeLesson,
  onSelectLesson,
  onClose,
  onOpenPlaygroundWithCode,
  userTier,
  onOpenPricing,
  completedLessonIds = [],
  onToggleLessonCompleted,
  onClaimBadge,
}) => {
  const [currentChapterSeconds, setCurrentChapterSeconds] = useState<number>(0);
  const [isSummarizing, setIsSummarizing] = useState(false);
  const [aiSummary, setAiSummary] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'overview' | 'chapters' | 'ai-guide' | 'code'>('overview');
  const [studentNotes, setStudentNotes] = useState<string>(
    localStorage.getItem(`notes_${activeLesson.id}`) || ''
  );
  const [savedNotesMessage, setSavedNotesMessage] = useState(false);

  const canAccessLesson = (tier: CourseTier): boolean => {
    if (tier === 'free') return true;
    if (userTier === 'vip') return true;
    if (userTier === 'gold') return tier === 'premium' || tier === 'gold';
    if (userTier === 'premium') return tier === 'premium';
    return false;
  };

  const handleSaveNotes = () => {
    localStorage.setItem(`notes_${activeLesson.id}`, studentNotes);
    setSavedNotesMessage(true);
    setTimeout(() => setSavedNotesMessage(false), 2000);
  };

  const handleGenerateAISummary = async () => {
    setIsSummarizing(true);
    setActiveTab('ai-guide');
    try {
      const res = await fetch('/api/ai/summarize-lesson', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lessonTitle: activeLesson.title,
          courseCategory: course.category,
          description: activeLesson.description,
        }),
      });
      const data = await res.json();
      setAiSummary(data.summary || 'Summary loaded successfully.');
    } catch (err) {
      setAiSummary(`### Key Takeaways for ${activeLesson.title}\n- Deep understanding of modern syntax and execution patterns.\n- Recommended next step: Practice the starter code in the sandbox.`);
    } finally {
      setIsSummarizing(false);
    }
  };

  const isAccessible = canAccessLesson(activeLesson.tier);

  // YouTube embed URL with timestamp support
  const embedUrl = `https://www.youtube.com/embed/${activeLesson.youtubeId}?start=${currentChapterSeconds}&autoplay=1&rel=0&modestbranding=1`;

  // Calculate course completion progress
  const completedCount = course.lessons.filter((l) =>
    completedLessonIds.includes(l.id)
  ).length;
  const isAllCompleted = completedCount === course.lessons.length && course.lessons.length > 0;
  const completionPercentage = Math.round(
    (completedCount / (course.lessons.length || 1)) * 100
  );

  const handleToggleCurrentLesson = () => {
    if (onToggleLessonCompleted) {
      onToggleLessonCompleted(activeLesson.id, course.id);
      if (!completedLessonIds.includes(activeLesson.id) && completedCount + 1 === course.lessons.length) {
        try {
          confetti({
            particleCount: 100,
            spread: 80,
            origin: { y: 0.6 },
          });
        } catch (e) {}
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
      <div className="bg-white border border-slate-200 rounded-3xl w-full max-w-6xl max-h-[92vh] flex flex-col overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        {/* Modal Header */}
        <div className="px-5 py-3.5 bg-slate-900 text-white flex items-center justify-between flex-shrink-0 border-b border-slate-800">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="p-2 rounded-xl bg-red-600/20 text-red-400 border border-red-500/30">
              <Youtube className="w-5 h-5" />
            </div>
            <div className="overflow-hidden">
              <h2 className="text-sm sm:text-base font-bold text-white truncate">
                {activeLesson.title}
              </h2>
              <p className="text-xs text-slate-400 truncate">
                Gainstars Academy &bull; {course.title} &bull; {course.instructor.name}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Progress Badge */}
            <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-300">
              <CheckCircle2 className={`w-3.5 h-3.5 ${isAllCompleted ? 'text-emerald-400' : 'text-blue-400'}`} />
              <span>{completedCount}/{course.lessons.length} Completed ({completionPercentage}%)</span>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 overflow-y-auto">
          {/* Video Player Column (7 cols) */}
          <div className="lg:col-span-7 p-4 flex flex-col space-y-4 bg-slate-50/50">
            {/* Embedded Player or Lock Screen */}
            <div className="relative aspect-video rounded-2xl bg-black overflow-hidden border border-slate-200 shadow-sm">
              {isAccessible ? (
                <iframe
                  src={embedUrl}
                  title={activeLesson.title}
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-slate-900 text-white">
                  <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-3">
                    <Lock className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-1">
                    {activeLesson.tier.toUpperCase()} Tier Lesson Locked
                  </h3>
                  <p className="text-xs text-slate-300 max-w-sm mb-4">
                    This high-tier YouTube masterclass module is exclusively unlocked for Pro, Gold, and VIP members.
                  </p>
                  <button
                    onClick={onOpenPricing}
                    className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center gap-2 shadow-xs transition-colors"
                  >
                    <Sparkles className="w-4 h-4" />
                    Upgrade Plan to Unlock
                  </button>
                </div>
              )}
            </div>

            {/* Completion Banner if All Lessons Done */}
            {isAllCompleted && (
              <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 text-white shadow-md flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center text-white">
                    <Trophy className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold">
                      Course Completed! Course Badge Unlocked 🏆
                    </h4>
                    <p className="text-[11px] text-amber-100">
                      You finished all lessons! Your official Gainstars Certificate is ready.
                    </p>
                  </div>
                </div>

                {onClaimBadge && (
                  <button
                    onClick={() => onClaimBadge(course)}
                    className="px-4 py-2 rounded-xl bg-white hover:bg-amber-50 text-amber-900 font-bold text-xs shadow-xs transition-all cursor-pointer whitespace-nowrap"
                  >
                    View Certificate
                  </button>
                )}
              </div>
            )}

            {/* Lesson Completion Checkbox & Quick Action Buttons */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button
                onClick={handleToggleCurrentLesson}
                className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer shadow-xs ${
                  completedLessonIds.includes(activeLesson.id)
                    ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                    : 'bg-white hover:bg-emerald-50 text-slate-700 border border-slate-200 hover:border-emerald-300'
                }`}
              >
                <CheckCircle2
                  className={`w-4 h-4 ${
                    completedLessonIds.includes(activeLesson.id)
                      ? 'text-white'
                      : 'text-slate-400'
                  }`}
                />
                <span>
                  {completedLessonIds.includes(activeLesson.id)
                    ? 'Lesson Completed ✓'
                    : 'Mark Lesson as Complete'}
                </span>
              </button>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleGenerateAISummary}
                  disabled={isSummarizing}
                  className="px-3.5 py-2 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-blue-600 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-50 shadow-xs"
                >
                  <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                  {isSummarizing ? 'Generating AI Guide...' : 'AI Lesson Cheat Sheet'}
                </button>

                {activeLesson.starterCode && (
                  <button
                    onClick={() => {
                      onOpenPlaygroundWithCode(
                        activeLesson.starterCode || '',
                        activeLesson.language || 'javascript'
                      );
                      onClose();
                    }}
                    className="px-3.5 py-2 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
                  >
                    <FileCode className="w-3.5 h-3.5 text-blue-600" />
                    Open in Code Sandbox
                  </button>
                )}
              </div>
            </div>

            {/* Notes Section for the Student */}
            <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-800 flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-blue-600" />
                  My Personal Lesson Notes
                </span>
                <div className="flex items-center gap-2">
                  {savedNotesMessage && (
                    <span className="text-[11px] text-emerald-600 font-medium animate-pulse">
                      Saved to Browser!
                    </span>
                  )}
                  <button
                    onClick={handleSaveNotes}
                    className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs text-slate-700 font-semibold transition-colors cursor-pointer"
                  >
                    Save Notes
                  </button>
                </div>
              </div>
              <textarea
                value={studentNotes}
                onChange={(e) => setStudentNotes(e.target.value)}
                placeholder="Jot down key questions, code snippets, or ideas while watching..."
                className="w-full h-20 bg-slate-50 text-xs text-slate-800 p-2.5 rounded-xl border border-slate-200 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 resize-none font-mono"
              />
            </div>
          </div>

          {/* Right Curriculum, Chapters & AI Guide Column (5 cols) */}
          <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-slate-200 bg-white flex flex-col overflow-hidden">
            {/* Tabs */}
            <div className="flex items-center border-b border-slate-100 bg-white px-3">
              <button
                onClick={() => setActiveTab('overview')}
                className={`py-3 px-3 text-xs font-semibold border-b-2 transition-colors cursor-pointer ${
                  activeTab === 'overview'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-slate-500 hover:text-slate-900'
                }`}
              >
                Curriculum ({course.lessons.length})
              </button>
              <button
                onClick={() => setActiveTab('chapters')}
                className={`py-3 px-3 text-xs font-semibold border-b-2 transition-colors cursor-pointer ${
                  activeTab === 'chapters'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-slate-500 hover:text-slate-900'
                }`}
              >
                Timestamps ({activeLesson.chapters?.length || 0})
              </button>
              <button
                onClick={() => setActiveTab('ai-guide')}
                className={`py-3 px-3 text-xs font-semibold border-b-2 transition-colors cursor-pointer flex items-center gap-1 ${
                  activeTab === 'ai-guide'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-slate-500 hover:text-slate-900'
                }`}
              >
                <Sparkles className="w-3 h-3 text-blue-600" />
                AI Guide
              </button>
            </div>

            {/* Tab Contents */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-50/30">
              {/* 1. All Lessons in Course */}
              {activeTab === 'overview' && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                    <span>Lessons in Course:</span>
                    <span className="font-semibold text-blue-600">
                      {completedCount} of {course.lessons.length} done
                    </span>
                  </div>
                  {course.lessons.map((lesson, idx) => {
                    const isSelected = lesson.id === activeLesson.id;
                    const isUnlocked = canAccessLesson(lesson.tier);
                    const isLessonDone = completedLessonIds.includes(lesson.id);

                    return (
                      <button
                        key={lesson.id}
                        onClick={() => onSelectLesson(lesson)}
                        className={`w-full text-left p-3 rounded-xl border transition-all flex items-start justify-between gap-3 cursor-pointer ${
                          isSelected
                            ? 'bg-blue-50/70 border-blue-200 text-slate-900 shadow-xs'
                            : 'bg-white border-slate-200 hover:bg-slate-50 text-slate-700'
                        }`}
                      >
                        <div className="flex items-start gap-2.5">
                          <span
                            className={`w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                              isLessonDone
                                ? 'bg-emerald-600 text-white'
                                : isSelected
                                ? 'bg-blue-600 text-white'
                                : 'bg-slate-100 text-slate-600'
                            }`}
                          >
                            {isLessonDone ? '✓' : idx + 1}
                          </span>
                          <div>
                            <h4 className="text-xs font-bold leading-snug">{lesson.title}</h4>
                            <span className="text-[11px] text-slate-500 flex items-center gap-1 mt-1">
                              <Clock className="w-3 h-3 text-slate-400" />
                              {lesson.duration}
                            </span>
                          </div>
                        </div>

                        {/* Tier lock indicator */}
                        {!isUnlocked ? (
                          <Lock className="w-4 h-4 text-amber-500 flex-shrink-0 mt-1" />
                        ) : (
                          isSelected && <Play className="w-4 h-4 text-blue-600 fill-current flex-shrink-0 mt-1" />
                        )}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* 2. Interactive Chapter Timestamps */}
              {activeTab === 'chapters' && (
                <div className="space-y-2">
                  <div className="text-xs text-slate-500 mb-2">
                    Click any chapter to jump directly to that timestamp in the YouTube video:
                  </div>
                  {activeLesson.chapters?.map((chapter) => (
                    <button
                      key={chapter.id}
                      onClick={() => setCurrentChapterSeconds(chapter.seconds)}
                      className="w-full text-left p-3 rounded-xl bg-white hover:bg-blue-50/50 border border-slate-200 hover:border-blue-200 transition-all flex items-center justify-between gap-2 cursor-pointer group shadow-xs"
                    >
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-700 font-mono text-xs font-bold border border-blue-100">
                          {chapter.timestamp}
                        </span>
                        <span className="text-xs text-slate-800 group-hover:text-blue-700 font-semibold">
                          {chapter.title}
                        </span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  ))}
                  {(!activeLesson.chapters || activeLesson.chapters.length === 0) && (
                    <div className="text-xs text-slate-500 italic p-4 text-center">
                      Full uninterrupted lecture video.
                    </div>
                  )}
                </div>
              )}

              {/* 3. AI Lesson Study Guide */}
              {activeTab === 'ai-guide' && (
                <div className="space-y-3">
                  {aiSummary ? (
                    <div className="p-3.5 rounded-2xl bg-white border border-slate-200 shadow-xs text-xs text-slate-800 whitespace-pre-wrap leading-relaxed font-sans">
                      {aiSummary}
                    </div>
                  ) : (
                    <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs text-center space-y-3">
                      <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center mx-auto">
                        <Sparkles className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-slate-900">Generate AI Lesson Study Guide</h4>
                        <p className="text-xs text-slate-500 mt-1">
                          Gemini will analyze this lesson topic and generate a concise cheat-sheet, common bugs, and practice challenge.
                        </p>
                      </div>
                      <button
                        onClick={handleGenerateAISummary}
                        disabled={isSummarizing}
                        className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer"
                      >
                        {isSummarizing ? 'Generating Study Sheet...' : 'Generate Now'}
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
