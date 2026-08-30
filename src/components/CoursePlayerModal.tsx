import React, { useState, useEffect } from 'react';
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
  ChevronLeft,
  Bot,
  ExternalLink,
  MessageSquare,
  Lock,
  ArrowRight,
  Award,
  Check,
  Trophy,
  Tag,
  Plus,
  Bookmark,
  Lightbulb,
  HelpCircle,
  Code2,
  Copy,
  Maximize2,
  Minimize2,
  RotateCcw,
  RotateCw,
  Gauge,
  Sliders,
  Volume2,
  Sun,
  Moon,
  Tv,
  ListVideo,
  Send,
  Zap,
  Heart,
  Download,
  Globe,
} from 'lucide-react';
import { Course, Lesson, VideoChapter, CourseTier, VideoAnnotation } from '../types';
import { OnVideoAnnotationOverlay } from './OnVideoAnnotationOverlay';
import { VideoMonetizationModal } from './VideoMonetizationModal';
import { DigitalPresenceHubModal } from './DigitalPresenceHubModal';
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
  studentId?: string;
  studentName?: string;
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
  studentId = 'stud-1',
  studentName = 'Alex Rivera',
}) => {
  const [currentChapterSeconds, setCurrentChapterSeconds] = useState<number>(0);
  const [isSummarizing, setIsSummarizing] = useState(false);
  const [aiSummary, setAiSummary] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'annotations' | 'chapters' | 'overview' | 'ai-copilot' | 'notes'>('annotations');
  const [studentNotes, setStudentNotes] = useState<string>(
    localStorage.getItem(`notes_${activeLesson.id}`) || ''
  );
  const [savedNotesMessage, setSavedNotesMessage] = useState(false);
  const [annotationsList, setAnnotationsList] = useState<VideoAnnotation[]>(activeLesson.annotations || []);
  const [showAddAnnotationModal, setShowAddAnnotationModal] = useState(false);
  const [newAnnTimestamp, setNewAnnTimestamp] = useState('02:00');
  const [newAnnTitle, setNewAnnTitle] = useState('');
  const [newAnnDesc, setNewAnnDesc] = useState('');
  const [newAnnCategory, setNewAnnCategory] = useState<VideoAnnotation['category']>('concept');
  const [newAnnCode, setNewAnnCode] = useState('');
  const [copiedAnnotationId, setCopiedAnnotationId] = useState<string | null>(null);

  // Advanced YouTube Video UI Controls
  const [theaterMode, setTheaterMode] = useState<boolean>(false);
  const [ambientGlow, setAmbientGlow] = useState<boolean>(true);
  const [showOnVideoOverlay, setShowOnVideoOverlay] = useState<boolean>(true);
  const [showMonetizationModal, setShowMonetizationModal] = useState<boolean>(false);
  const [showDigitalPresenceModal, setShowDigitalPresenceModal] = useState<boolean>(false);
  const [playbackSpeed, setPlaybackSpeed] = useState<string>('1x');
  const [videoTimestampKey, setVideoTimestampKey] = useState<number>(Date.now());
  const [videoCopilotQuery, setVideoCopilotQuery] = useState('');
  const [videoCopilotLoading, setVideoCopilotLoading] = useState(false);
  const [videoCopilotMessages, setVideoCopilotMessages] = useState<Array<{ role: 'user' | 'assistant'; text: string }>>([
    {
      role: 'assistant',
      text: `👋 **VidyaMarg Video Companion**: I am analyzing **"${activeLesson.title}"**. Ask me anything about this lecture's code, concepts, or timestamped moments!`,
    },
  ]);

  // Sync annotations when active lesson changes
  useEffect(() => {
    // 1. Initial from lesson
    const baseAnnotations = activeLesson.annotations || [];
    setAnnotationsList(baseAnnotations);
    setCurrentChapterSeconds(0);
    setVideoTimestampKey(Date.now());

    // 2. Fetch server merged annotations
    fetch(`/api/video-annotations/${activeLesson.id}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.data && data.data.length > 0) {
          setAnnotationsList(data.data);
        }
      })
      .catch(() => {});

    // 3. Load saved note
    fetch(`/api/notes/${studentId}/${activeLesson.id}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.note) {
          setStudentNotes(data.note);
        }
      })
      .catch(() => {});
  }, [activeLesson.id, studentId]);

  const canAccessLesson = (tier: CourseTier): boolean => {
    if (tier === 'free') return true;
    if (userTier === 'vip') return true;
    if (userTier === 'gold') return tier === 'premium' || tier === 'gold';
    if (userTier === 'premium') return tier === 'premium';
    return false;
  };

  const handleSaveNotes = async () => {
    localStorage.setItem(`notes_${activeLesson.id}`, studentNotes);
    setSavedNotesMessage(true);
    setTimeout(() => setSavedNotesMessage(false), 2500);

    // Persist to backend database
    try {
      await fetch('/api/notes/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentId,
          lessonId: activeLesson.id,
          noteText: studentNotes,
        }),
      });
    } catch (e) {
      console.warn('Note save API error:', e);
    }
  };

  const handleCreateAnnotation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAnnTitle.trim()) return;

    // parse timestamp to seconds
    const timeParts = newAnnTimestamp.split(':');
    let totalSec = 0;
    if (timeParts.length === 2) {
      totalSec = parseInt(timeParts[0], 10) * 60 + parseInt(timeParts[1], 10);
    } else if (timeParts.length === 3) {
      totalSec = parseInt(timeParts[0], 10) * 3600 + parseInt(timeParts[1], 10) * 60 + parseInt(timeParts[2], 10);
    }

    const payload = {
      lessonId: activeLesson.id,
      courseId: course.id,
      timestamp: newAnnTimestamp || '00:00',
      seconds: totalSec || 0,
      title: newAnnTitle.trim(),
      description: newAnnDesc.trim(),
      category: newAnnCategory,
      codeSnippet: newAnnCode.trim() || undefined,
      authorName: studentName,
    };

    try {
      const res = await fetch('/api/video-annotations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (data.success && data.data) {
        setAnnotationsList((prev) => [data.data, ...prev]);
      } else {
        const localAnn: VideoAnnotation = {
          id: `ann-${Date.now()}`,
          ...payload,
          isUserCreated: true,
        };
        setAnnotationsList((prev) => [localAnn, ...prev]);
      }
    } catch {
      const localAnn: VideoAnnotation = {
        id: `ann-${Date.now()}`,
        ...payload,
        isUserCreated: true,
      };
      setAnnotationsList((prev) => [localAnn, ...prev]);
    }

    // Reset form
    setNewAnnTitle('');
    setNewAnnDesc('');
    setNewAnnCode('');
    setShowAddAnnotationModal(false);
  };

  const handleCopyCode = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedAnnotationId(id);
    setTimeout(() => setCopiedAnnotationId(null), 2000);
  };

  const handleJumpToSeconds = (sec: number) => {
    setCurrentChapterSeconds(sec);
    setVideoTimestampKey(Date.now());
  };

  const handleSeekRelative = (deltaSec: number) => {
    const nextSec = Math.max(0, currentChapterSeconds + deltaSec);
    setCurrentChapterSeconds(nextSec);
    setVideoTimestampKey(Date.now());
  };

  const handleGenerateAISummary = async () => {
    setIsSummarizing(true);
    setActiveTab('ai-copilot');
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
      const summaryText = data.summary || 'Summary loaded successfully.';
      setAiSummary(summaryText);
      setVideoCopilotMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: `### 📋 Comprehensive Video Study Guide\n\n${summaryText}`,
        },
      ]);
    } catch (err) {
      const summaryText = `### Key Takeaways for ${activeLesson.title}\n- Deep understanding of modern syntax and execution patterns.\n- Recommended next step: Practice the starter code in the sandbox.`;
      setAiSummary(summaryText);
    } finally {
      setIsSummarizing(false);
    }
  };

  const handleSendCopilotQuery = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!videoCopilotQuery.trim() || videoCopilotLoading) return;

    const query = videoCopilotQuery.trim();
    setVideoCopilotQuery('');
    setVideoCopilotMessages((prev) => [...prev, { role: 'user', text: query }]);
    setVideoCopilotLoading(true);

    try {
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: `In the video lecture "${activeLesson.title}" (Course: "${course.title}"), the student asks: "${query}". Provide a clear, precise explanation with actionable code examples or timestamp references if applicable.`,
          context: {
            lessonTitle: activeLesson.title,
            courseTitle: course.title,
            instructor: course.instructor.name,
          },
        }),
      });
      const data = await res.json();
      setVideoCopilotMessages((prev) => [
        ...prev,
        { role: 'assistant', text: data.reply || 'Here is the focused breakdown for your question.' },
      ]);
    } catch {
      setVideoCopilotMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: `### 💡 Guidance for "${query}"\n\nIn this section of **${activeLesson.title}**, make sure to structure your functions into modular components, test edge cases, and inspect output using our interactive **Code Sandbox**!`,
        },
      ]);
    } finally {
      setVideoCopilotLoading(false);
    }
  };

  const isAccessible = canAccessLesson(activeLesson.tier);

  // YouTube embed URL with timestamp and custom controls
  const embedUrl = `https://www.youtube.com/embed/${activeLesson.youtubeId}?start=${currentChapterSeconds}&autoplay=1&rel=0&modestbranding=1&enablejsapi=1`;

  // Calculate course completion progress
  const currentIndex = course.lessons.findIndex((l) => l.id === activeLesson.id);
  const prevLesson = currentIndex > 0 ? course.lessons[currentIndex - 1] : null;
  const nextLesson = currentIndex < course.lessons.length - 1 ? course.lessons[currentIndex + 1] : null;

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

  const getCategoryBadge = (category?: VideoAnnotation['category']) => {
    switch (category) {
      case 'pro_tip':
        return { label: 'Pro Tip', bg: 'bg-emerald-50 text-emerald-700 border-emerald-200', icon: Lightbulb };
      case 'code_snippet':
        return { label: 'Code Snippet', bg: 'bg-indigo-50 text-indigo-700 border-indigo-200', icon: Code2 };
      case 'quiz_checkpoint':
        return { label: 'Quiz Checkpoint', bg: 'bg-amber-50 text-amber-700 border-amber-200', icon: HelpCircle };
      case 'key_takeaway':
        return { label: 'Key Takeaway', bg: 'bg-purple-50 text-purple-700 border-purple-200', icon: Bookmark };
      case 'user_note':
        return { label: 'My Note', bg: 'bg-pink-50 text-pink-700 border-pink-200', icon: Tag };
      default:
        return { label: 'Concept', bg: 'bg-blue-50 text-blue-700 border-blue-200', icon: Sparkles };
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
      <div
        className={`bg-slate-900 border border-slate-800 rounded-3xl w-full ${
          theaterMode ? 'max-w-7xl' : 'max-w-6xl'
        } max-h-[94vh] flex flex-col overflow-hidden shadow-2xl transition-all duration-300 animate-in fade-in zoom-in-95`}
      >
        {/* Modern YouTube Masterclass Header */}
        <div className="px-4 sm:px-6 py-3.5 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 text-white flex items-center justify-between flex-shrink-0 border-b border-slate-800/80 shadow-md">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="p-2 rounded-xl bg-red-600/20 text-red-400 border border-red-500/30 flex items-center justify-center shrink-0">
              <Youtube className="w-5 h-5 fill-current text-red-500" />
            </div>
            <div className="overflow-hidden">
              <div className="flex items-center gap-2">
                <span className="text-[10px] bg-red-600/90 text-white font-extrabold px-2 py-0.2 rounded uppercase tracking-wider">
                  YouTube 4K HD
                </span>
                <span className="text-xs text-amber-400 font-semibold truncate hidden sm:inline">
                  {course.title}
                </span>
              </div>
              <h2 className="text-sm sm:text-base font-bold text-white truncate font-serif mt-0.5">
                {activeLesson.title}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Ambient Glow Switcher */}
            <button
              onClick={() => setAmbientGlow(!ambientGlow)}
              title={ambientGlow ? 'Disable Ambient Glow' : 'Enable Ambient Glow'}
              className={`p-2 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                ambientGlow
                  ? 'bg-amber-500/20 border-amber-500/40 text-amber-300'
                  : 'bg-slate-800/80 border-slate-700 text-slate-400 hover:text-slate-200'
              }`}
            >
              <Sun className="w-4 h-4" />
              <span className="hidden md:inline text-[11px]">Glow</span>
            </button>

            {/* Theater Mode Toggle */}
            <button
              onClick={() => setTheaterMode(!theaterMode)}
              title={theaterMode ? 'Exit Theater Mode' : 'Theater Mode'}
              className={`p-2 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                theaterMode
                  ? 'bg-blue-600 text-white border-blue-500'
                  : 'bg-slate-800/80 border-slate-700 text-slate-400 hover:text-slate-200'
              }`}
            >
              <Tv className="w-4 h-4" />
              <span className="hidden md:inline text-[11px]">
                {theaterMode ? 'Split View' : 'Theater'}
              </span>
            </button>

            {/* YouTube Direct Link */}
            <a
              href={`https://www.youtube.com/watch?v=${activeLesson.youtubeId}${
                currentChapterSeconds ? `&t=${currentChapterSeconds}s` : ''
              }`}
              target="_blank"
              rel="noopener noreferrer"
              title="Open directly on YouTube"
              className="p-2 rounded-xl bg-slate-800/80 border border-slate-700 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors flex items-center gap-1.5 text-xs"
            >
              <ExternalLink className="w-4 h-4 text-red-400" />
              <span className="hidden lg:inline text-[11px]">YouTube</span>
            </a>

            {/* Progress Badge */}
            <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-xl bg-slate-800/90 border border-slate-700 text-xs font-semibold text-slate-300">
              <CheckCircle2 className={`w-3.5 h-3.5 ${isAllCompleted ? 'text-emerald-400' : 'text-amber-400'}`} />
              <span>{completedCount}/{course.lessons.length} ({completionPercentage}%)</span>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer border border-transparent hover:border-slate-700"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className={`flex-1 ${theaterMode ? 'flex flex-col' : 'grid grid-cols-1 lg:grid-cols-12'} overflow-y-auto`}>
          {/* Video Player Column */}
          <div className={`${theaterMode ? 'w-full' : 'lg:col-span-7'} p-4 sm:p-5 flex flex-col space-y-4 bg-slate-950/60`}>
            {/* Cinematic Video Stage with Ambient Glow */}
            <div className="relative group">
              {ambientGlow && (
                <div className="absolute -inset-2 bg-gradient-to-r from-red-600/20 via-amber-500/20 to-blue-600/20 rounded-3xl blur-xl opacity-75 group-hover:opacity-100 transition duration-1000 -z-10 pointer-events-none" />
              )}

              {/* Video Frame */}
              <div className="relative aspect-video rounded-2xl bg-black overflow-hidden border border-slate-800 shadow-2xl">
                {isAccessible ? (
                  <iframe
                    key={`${activeLesson.id}-${videoTimestampKey}`}
                    src={embedUrl}
                    title={activeLesson.title}
                    className="w-full h-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-slate-950 text-white">
                    <div className="w-14 h-14 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 mb-3 shadow-lg">
                      <Lock className="w-7 h-7" />
                    </div>
                    <h3 className="text-lg font-bold text-white mb-1 font-serif">
                      {activeLesson.tier.toUpperCase()} Masterclass Locked
                    </h3>
                    <p className="text-xs text-slate-400 max-w-sm mb-4 leading-relaxed">
                      This premium YouTube module and its associated source code annotations are unlocked for Pro, Gold, and VIP scholars.
                    </p>
                    <button
                      onClick={onOpenPricing}
                      className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-bold text-xs flex items-center gap-2 shadow-md transition-all cursor-pointer"
                    >
                      <Sparkles className="w-4 h-4" />
                      Upgrade Plan to Access
                    </button>
                  </div>
                )}

                {/* Floating Chapter Time Stamp Indicator */}
                {currentChapterSeconds > 0 && (
                  <div className="absolute top-3 right-3 bg-slate-950/85 backdrop-blur-sm border border-slate-700/80 px-3 py-1 rounded-lg text-xs font-mono text-amber-300 shadow-lg flex items-center gap-1.5 pointer-events-none animate-in fade-in">
                    <Clock className="w-3.5 h-3.5 text-amber-400" />
                    <span>Seek: {Math.floor(currentChapterSeconds / 60)}:{(currentChapterSeconds % 60).toString().padStart(2, '0')}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Video HUD Control Bar */}
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-3 sm:p-3.5 shadow-md flex flex-wrap items-center justify-between gap-3 text-white">
              {/* Seek Quick Controls */}
              <div className="flex items-center gap-1.5 sm:gap-2">
                <button
                  onClick={() => handleSeekRelative(-10)}
                  title="Rewind 10 seconds"
                  className="px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700/80 text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-amber-400" />
                  <span>-10s</span>
                </button>
                <button
                  onClick={() => handleSeekRelative(10)}
                  title="Forward 10 seconds"
                  className="px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700/80 text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer"
                >
                  <RotateCw className="w-3.5 h-3.5 text-amber-400" />
                  <span>+10s</span>
                </button>

                {/* Lesson Navigation Buttons */}
                {prevLesson && (
                  <button
                    onClick={() => onSelectLesson(prevLesson)}
                    title={`Previous: ${prevLesson.title}`}
                    className="p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700/80 text-xs transition-colors cursor-pointer flex items-center gap-1"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span className="hidden sm:inline text-[11px]">Prev</span>
                  </button>
                )}
                {nextLesson && (
                  <button
                    onClick={() => onSelectLesson(nextLesson)}
                    title={`Next: ${nextLesson.title}`}
                    className="p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700/80 text-xs transition-colors cursor-pointer flex items-center gap-1"
                  >
                    <span className="hidden sm:inline text-[11px]">Next</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Center / Right Action Controls & Monetization */}
              <div className="flex items-center flex-wrap gap-2">
                {/* On-Video Annotations HUD Switcher */}
                <button
                  onClick={() => setShowOnVideoOverlay(!showOnVideoOverlay)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer border ${
                    showOnVideoOverlay
                      ? 'bg-amber-500/20 text-amber-300 border-amber-500/50 shadow-xs'
                      : 'bg-slate-800 hover:bg-slate-700 text-slate-400 border-slate-700'
                  }`}
                  title="Toggle visible on-video smart annotation cards"
                >
                  <Tag className="w-3.5 h-3.5 text-amber-400" />
                  <span>Annotations HUD</span>
                </button>

                {/* Creator Super Tip & Support */}
                <button
                  onClick={() => setShowMonetizationModal(true)}
                  className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-red-600/90 to-amber-500/90 hover:from-red-500 hover:to-amber-400 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm transition-all cursor-pointer border border-white/20"
                >
                  <Heart className="w-3.5 h-3.5 fill-current text-white" />
                  <span>Super Tip & Pro Pack</span>
                </button>

                {/* Digital Presence & Social Share */}
                <button
                  onClick={() => setShowDigitalPresenceModal(true)}
                  className="p-1.5 sm:px-2.5 sm:py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer"
                  title="Share on LinkedIn, Twitter, or embed this video"
                >
                  <Globe className="w-3.5 h-3.5 text-blue-400" />
                  <span className="hidden sm:inline">Share & Embed</span>
                </button>

                <button
                  onClick={handleToggleCurrentLesson}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow-sm ${
                    completedLessonIds.includes(activeLesson.id)
                      ? 'bg-emerald-600 text-white hover:bg-emerald-500'
                      : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'
                  }`}
                >
                  <CheckCircle2
                    className={`w-3.5 h-3.5 ${
                      completedLessonIds.includes(activeLesson.id)
                        ? 'text-white'
                        : 'text-slate-400'
                    }`}
                  />
                  <span>
                    {completedLessonIds.includes(activeLesson.id)
                      ? 'Done ✓'
                      : 'Mark Done'}
                  </span>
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
                    className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer shadow-sm"
                  >
                    <FileCode className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Sandbox</span>
                  </button>
                )}
              </div>
            </div>

            {/* Prominent On-Video Smart Annotation HUD Overlay */}
            {showOnVideoOverlay && annotationsList.length > 0 && (
              <OnVideoAnnotationOverlay
                annotations={annotationsList}
                currentSeconds={currentChapterSeconds}
                onSeek={handleJumpToSeconds}
                onOpenPlaygroundWithCode={onOpenPlaygroundWithCode}
                onAddAnnotationPrompt={() => setShowAddAnnotationModal(true)}
              />
            )}

            {/* Interactive Chapter Timeline Track */}
            {activeLesson.chapters && activeLesson.chapters.length > 0 && (
              <div className="p-3 bg-slate-900/70 border border-slate-800/80 rounded-2xl space-y-2">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span className="font-semibold text-slate-300 flex items-center gap-1.5">
                    <ListVideo className="w-3.5 h-3.5 text-amber-400" />
                    Interactive Video Chapters ({activeLesson.chapters.length})
                  </span>
                  <span className="text-[11px] text-slate-400 font-mono">
                    Total Duration: {activeLesson.duration}
                  </span>
                </div>

                {/* Scrub Segments */}
                <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pt-1">
                  {activeLesson.chapters.map((ch, idx) => {
                    const isCurrent = currentChapterSeconds === ch.seconds;
                    return (
                      <button
                        key={ch.id}
                        onClick={() => handleJumpToSeconds(ch.seconds)}
                        title={`${ch.timestamp} - ${ch.title}`}
                        className={`flex-1 min-w-[110px] p-2 rounded-xl text-left transition-all border cursor-pointer ${
                          isCurrent
                            ? 'bg-amber-500/20 border-amber-500/50 text-amber-200 shadow-xs'
                            : 'bg-slate-800/60 hover:bg-slate-800 border-slate-700/60 text-slate-300'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-mono font-bold text-amber-400">
                            {ch.timestamp}
                          </span>
                          <span className="text-[9px] text-slate-400">#{idx + 1}</span>
                        </div>
                        <p className="text-[11px] font-medium truncate mt-0.5">
                          {ch.title}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Course Completion Milestone Banner */}
            {isAllCompleted && (
              <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 text-white shadow-lg flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center text-white shrink-0">
                    <Trophy className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold font-serif">
                      All Masterclasses Completed! 🏆
                    </h4>
                    <p className="text-[11px] text-amber-100">
                      You finished all lessons in this playlist. Claim your official Gainstars Certificate.
                    </p>
                  </div>
                </div>

                {onClaimBadge && (
                  <button
                    onClick={() => onClaimBadge(course)}
                    className="px-4 py-2 rounded-xl bg-white hover:bg-amber-50 text-amber-950 font-bold text-xs shadow-sm transition-transform hover:scale-102 cursor-pointer whitespace-nowrap"
                  >
                    View Certificate
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Right Column: Annotations, AI Copilot, Curriculum & Notes */}
          <div className={`${theaterMode ? 'w-full' : 'lg:col-span-5'} border-t ${theaterMode ? '' : 'lg:border-t-0 lg:border-l'} border-slate-800 bg-slate-900/95 flex flex-col overflow-hidden`}>
            {/* Tabs Header */}
            <div className="flex items-center border-b border-slate-800 bg-slate-950/80 px-2 overflow-x-auto no-scrollbar">
              <button
                onClick={() => setActiveTab('annotations')}
                className={`py-3 px-3 text-xs font-semibold border-b-2 transition-colors cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
                  activeTab === 'annotations'
                    ? 'border-amber-400 text-amber-300'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                <Tag className="w-3.5 h-3.5 text-amber-400" />
                <span>Annotations ({annotationsList.length})</span>
              </button>

              <button
                onClick={() => setActiveTab('ai-copilot')}
                className={`py-3 px-3 text-xs font-semibold border-b-2 transition-colors cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
                  activeTab === 'ai-copilot'
                    ? 'border-amber-400 text-amber-300'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>VidyaMarg AI</span>
              </button>

              <button
                onClick={() => setActiveTab('overview')}
                className={`py-3 px-3 text-xs font-semibold border-b-2 transition-colors cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
                  activeTab === 'overview'
                    ? 'border-amber-400 text-amber-300'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                <ListVideo className="w-3.5 h-3.5" />
                <span>Playlist ({course.lessons.length})</span>
              </button>

              <button
                onClick={() => setActiveTab('notes')}
                className={`py-3 px-3 text-xs font-semibold border-b-2 transition-colors cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
                  activeTab === 'notes'
                    ? 'border-amber-400 text-amber-300'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>My Notes</span>
              </button>
            </div>

            {/* Tab Body */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3.5 bg-slate-900/40">
              {/* 1. Video Annotations */}
              {activeTab === 'annotations' && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-xs font-bold text-white font-serif">Timestamped Video Annotations</h4>
                      <p className="text-[11px] text-slate-400">
                        Click any timestamp to seek to that exact moment.
                      </p>
                    </div>
                    <button
                      onClick={() => setShowAddAnnotationModal(true)}
                      className="px-2.5 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 text-xs font-bold flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Note</span>
                    </button>
                  </div>

                  {/* Add Annotation Form */}
                  {showAddAnnotationModal && (
                    <form
                      onSubmit={handleCreateAnnotation}
                      className="p-3.5 rounded-2xl bg-slate-800 border border-amber-500/40 shadow-lg space-y-2.5 animate-in fade-in"
                    >
                      <div className="flex items-center justify-between border-b border-slate-700 pb-2">
                        <span className="text-xs font-bold text-amber-300">Pin Timestamped Annotation</span>
                        <button
                          type="button"
                          onClick={() => setShowAddAnnotationModal(false)}
                          className="text-slate-400 hover:text-white"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="text-[10px] font-semibold text-slate-300">Timestamp (MM:SS)</label>
                          <input
                            type="text"
                            value={newAnnTimestamp}
                            onChange={(e) => setNewAnnTimestamp(e.target.value)}
                            placeholder="04:30"
                            className="w-full text-xs p-1.5 rounded-lg bg-slate-900 border border-slate-700 text-white font-mono"
                            required
                          />
                        </div>
                        <div>
                          <label className="text-[10px] font-semibold text-slate-300">Category</label>
                          <select
                            value={newAnnCategory}
                            onChange={(e) => setNewAnnCategory(e.target.value as any)}
                            className="w-full text-xs p-1.5 rounded-lg bg-slate-900 border border-slate-700 text-white"
                          >
                            <option value="concept">Concept</option>
                            <option value="pro_tip">Pro Tip</option>
                            <option value="code_snippet">Code Snippet</option>
                            <option value="quiz_checkpoint">Quiz Question</option>
                            <option value="key_takeaway">Key Takeaway</option>
                            <option value="user_note">Personal Note</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="text-[10px] font-semibold text-slate-300">Title</label>
                        <input
                          type="text"
                          value={newAnnTitle}
                          onChange={(e) => setNewAnnTitle(e.target.value)}
                          placeholder="e.g. Preventing memory leaks in event listeners"
                          className="w-full text-xs p-1.5 rounded-lg bg-slate-900 border border-slate-700 text-white"
                          required
                        />
                      </div>

                      <div>
                        <label className="text-[10px] font-semibold text-slate-300">Explanation / Note</label>
                        <textarea
                          value={newAnnDesc}
                          onChange={(e) => setNewAnnDesc(e.target.value)}
                          placeholder="Explain key concepts or write takeaways..."
                          className="w-full h-14 text-xs p-1.5 rounded-lg bg-slate-900 border border-slate-700 text-white resize-none"
                        />
                      </div>

                      <div>
                        <label className="text-[10px] font-semibold text-slate-300">Code Snippet (Optional)</label>
                        <textarea
                          value={newAnnCode}
                          onChange={(e) => setNewAnnCode(e.target.value)}
                          placeholder="Optional source code..."
                          className="w-full h-12 text-[11px] font-mono p-1.5 rounded-lg bg-slate-950 border border-slate-800 text-emerald-300 resize-none"
                        />
                      </div>

                      <div className="flex justify-end gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => setShowAddAnnotationModal(false)}
                          className="px-2.5 py-1 text-xs text-slate-400 hover:text-white"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="px-3 py-1 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-lg shadow-sm"
                        >
                          Save Annotation
                        </button>
                      </div>
                    </form>
                  )}

                  {/* List of Annotations */}
                  <div className="space-y-2.5">
                    {annotationsList.map((ann) => {
                      const badge = getCategoryBadge(ann.category);
                      const BadgeIcon = badge.icon;

                      return (
                        <div
                          key={ann.id}
                          className="p-3.5 rounded-2xl bg-slate-800/80 border border-slate-700 hover:border-amber-500/50 transition-all shadow-sm space-y-2 group"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex items-center gap-2 flex-wrap">
                              {/* Clickable timestamp pill */}
                              <button
                                onClick={() => handleJumpToSeconds(ann.seconds)}
                                title="Jump to timestamp in YouTube video"
                                className="px-2 py-0.5 rounded-md bg-amber-500/20 hover:bg-amber-500 text-amber-300 hover:text-slate-950 font-mono text-xs font-bold border border-amber-500/40 flex items-center gap-1 transition-all cursor-pointer shadow-xs"
                              >
                                <Play className="w-2.5 h-2.5 fill-current" />
                                <span>{ann.timestamp}</span>
                              </button>

                              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md border flex items-center gap-1 ${badge.bg}`}>
                                <BadgeIcon className="w-2.5 h-2.5" />
                                <span>{badge.label}</span>
                              </span>
                            </div>

                            <span className="text-[10px] text-slate-400 font-medium">
                              {ann.authorName || 'Instructor'}
                            </span>
                          </div>

                          <div>
                            <h5
                              onClick={() => handleJumpToSeconds(ann.seconds)}
                              className="text-xs font-bold text-white group-hover:text-amber-300 cursor-pointer transition-colors"
                            >
                              {ann.title}
                            </h5>
                            {ann.description && (
                              <p className="text-[11px] text-slate-300 mt-1 leading-relaxed">
                                {ann.description}
                              </p>
                            )}
                          </div>

                          {/* Code Snippet if present */}
                          {ann.codeSnippet && (
                            <div className="rounded-xl overflow-hidden bg-slate-950 border border-slate-800 text-white text-[11px] font-mono">
                              <div className="flex items-center justify-between px-2.5 py-1 bg-slate-900 text-[10px] text-slate-400 border-b border-slate-800">
                                <span>{ann.codeLanguage || 'code'}</span>
                                <div className="flex items-center gap-2">
                                  <button
                                    onClick={() => handleCopyCode(ann.codeSnippet || '', ann.id)}
                                    className="flex items-center gap-1 text-slate-400 hover:text-white cursor-pointer"
                                  >
                                    {copiedAnnotationId === ann.id ? (
                                      <>
                                        <Check className="w-3 h-3 text-emerald-400" />
                                        <span className="text-emerald-400">Copied</span>
                                      </>
                                    ) : (
                                      <>
                                        <Copy className="w-3 h-3" />
                                        <span>Copy</span>
                                      </>
                                    )}
                                  </button>
                                  <button
                                    onClick={() => {
                                      onOpenPlaygroundWithCode(
                                        ann.codeSnippet || '',
                                        ann.codeLanguage || 'javascript'
                                      );
                                      onClose();
                                    }}
                                    className="text-blue-400 hover:text-blue-300 text-[10px] flex items-center gap-0.5"
                                  >
                                    <FileCode className="w-3 h-3" />
                                    <span>Run</span>
                                  </button>
                                </div>
                              </div>
                              <pre className="p-2.5 text-emerald-300 overflow-x-auto text-[10px] leading-relaxed">
                                <code>{ann.codeSnippet}</code>
                              </pre>
                            </div>
                          )}
                        </div>
                      );
                    })}

                    {annotationsList.length === 0 && (
                      <div className="text-center p-6 bg-slate-800/40 rounded-2xl border border-slate-700/60 text-slate-400 text-xs">
                        <Tag className="w-6 h-6 text-slate-500 mx-auto mb-2" />
                        <p className="font-semibold text-slate-300">No annotations yet</p>
                        <p className="text-[11px] mt-1 text-slate-500">
                          Pin key concepts or notes at specific video timestamps!
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* 2. VidyaMarg AI Video Copilot */}
              {activeTab === 'ai-copilot' && (
                <div className="flex flex-col h-[380px]">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-white flex items-center gap-1.5 font-serif">
                      <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                      VidyaMarg Video Companion
                    </span>
                    <button
                      onClick={handleGenerateAISummary}
                      disabled={isSummarizing}
                      className="text-[11px] text-amber-400 hover:text-amber-300 font-semibold cursor-pointer disabled:opacity-50"
                    >
                      {isSummarizing ? 'Analyzing...' : 'Generate Study Cheat Sheet'}
                    </button>
                  </div>

                  <div className="flex-1 overflow-y-auto space-y-2.5 p-2.5 rounded-2xl bg-slate-950/80 border border-slate-800 text-xs mb-2.5">
                    {videoCopilotMessages.map((msg, idx) => (
                      <div
                        key={idx}
                        className={`p-3 rounded-xl leading-relaxed ${
                          msg.role === 'assistant'
                            ? 'bg-slate-900 border border-slate-800 text-slate-200'
                            : 'bg-amber-500/20 border border-amber-500/30 text-amber-100 ml-4'
                        }`}
                      >
                        <div className="text-[10px] font-bold uppercase tracking-wider mb-1 text-slate-400">
                          {msg.role === 'assistant' ? 'VidyaMarg Acharya' : 'You'}
                        </div>
                        <div className="whitespace-pre-wrap">{msg.text}</div>
                      </div>
                    ))}
                    {videoCopilotLoading && (
                      <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs text-amber-300 flex items-center gap-2">
                        <Sparkles className="w-3.5 h-3.5 animate-spin text-amber-400" />
                        <span>Analyzing lecture timestamp...</span>
                      </div>
                    )}
                  </div>

                  <form onSubmit={handleSendCopilotQuery} className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Ask about this video's logic or code..."
                      value={videoCopilotQuery}
                      onChange={(e) => setVideoCopilotQuery(e.target.value)}
                      className="flex-1 bg-slate-900 border border-slate-700 text-xs text-white px-3 py-2 rounded-xl focus:outline-none focus:border-amber-400"
                    />
                    <button
                      type="submit"
                      disabled={!videoCopilotQuery.trim() || videoCopilotLoading}
                      className="px-3 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs cursor-pointer disabled:opacity-40"
                    >
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </form>
                </div>
              )}

              {/* 3. Playlist / Curriculum */}
              {activeTab === 'overview' && (
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                    <span className="font-semibold text-slate-300">Course Masterclass Playlist:</span>
                    <span className="font-semibold text-amber-400 bg-amber-500/10 px-2.5 py-0.5 rounded-full border border-amber-500/20">
                      {completedCount} of {course.lessons.length} finished
                    </span>
                  </div>

                  {course.lessons.map((lesson, idx) => {
                    const isSelected = lesson.id === activeLesson.id;
                    const isUnlocked = canAccessLesson(lesson.tier);
                    const isLessonDone = completedLessonIds.includes(lesson.id);
                    const lessonThumb =
                      lesson.thumbnail ||
                      (lesson.youtubeId
                        ? `https://img.youtube.com/vi/${lesson.youtubeId}/hqdefault.jpg`
                        : course.thumbnail);

                    return (
                      <button
                        key={lesson.id}
                        onClick={() => onSelectLesson(lesson)}
                        className={`w-full text-left p-2.5 sm:p-3 rounded-2xl border transition-all flex items-center justify-between gap-3 cursor-pointer group/item ${
                          isSelected
                            ? 'bg-amber-500/15 border-amber-500/60 text-white shadow-md ring-1 ring-amber-400/30'
                            : 'bg-slate-800/60 border-slate-700/60 hover:bg-slate-800 text-slate-300'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0 flex-1">
                          {/* Mini Thumbnail */}
                          <div className="relative w-16 h-10 sm:w-20 sm:h-12 rounded-xl overflow-hidden bg-slate-950 shrink-0 border border-slate-700 group-hover/item:border-amber-400/50 transition-colors">
                            <img
                              src={lessonThumb}
                              alt={lesson.title}
                              className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-black/30 group-hover/item:bg-black/10 transition-colors flex items-center justify-center">
                              {isSelected ? (
                                <span className="w-5 h-5 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center font-bold text-[10px]">
                                  ▶
                                </span>
                              ) : (
                                <Play className="w-3.5 h-3.5 text-white/80 fill-current opacity-70 group-hover/item:opacity-100" />
                              )}
                            </div>
                            {isLessonDone && (
                              <div className="absolute top-1 right-1 bg-emerald-500 rounded-full p-0.5">
                                <Check className="w-2.5 h-2.5 text-white stroke-[3]" />
                              </div>
                            )}
                          </div>

                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-1.5 mb-0.5">
                              <span className="text-[10px] font-bold text-amber-400/90 font-mono">
                                #{idx + 1}
                              </span>
                              {lesson.tier && lesson.tier !== 'free' && (
                                <span className="text-[9px] font-extrabold uppercase px-1.5 py-0.2 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30">
                                  {lesson.tier}
                                </span>
                              )}
                            </div>
                            <h4 className="text-xs font-bold leading-snug truncate group-hover/item:text-amber-300 transition-colors">
                              {lesson.title}
                            </h4>
                            <span className="text-[11px] text-slate-400 flex items-center gap-1 mt-0.5 font-mono">
                              <Clock className="w-3 h-3 text-slate-500" />
                              {lesson.duration}
                            </span>
                          </div>
                        </div>

                        {!isUnlocked ? (
                          <div className="flex items-center gap-1 bg-slate-900/90 border border-amber-500/30 text-amber-300 px-2 py-0.5 rounded-lg text-[10px] font-bold shrink-0">
                            <Lock className="w-3 h-3" />
                            <span>LOCKED</span>
                          </div>
                        ) : (
                          isSelected && (
                            <span className="px-2 py-0.5 rounded-full bg-amber-400 text-slate-950 font-bold text-[10px] shrink-0 uppercase tracking-wide">
                              Playing
                            </span>
                          )
                        )}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* 4. Student Notes Tab */}
              {activeTab === 'notes' && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-white flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5 text-amber-400" />
                      Personal Cloud Notes
                    </span>
                    <div className="flex items-center gap-2">
                      {savedNotesMessage && (
                        <span className="text-[11px] text-emerald-400 font-medium animate-pulse">
                          Saved ✓
                        </span>
                      )}
                      <button
                        onClick={handleSaveNotes}
                        className="px-3 py-1 rounded-lg bg-amber-500 hover:bg-amber-400 text-xs text-slate-950 font-bold transition-colors cursor-pointer shadow-xs"
                      >
                        Save Notes
                      </button>
                    </div>
                  </div>

                  <textarea
                    value={studentNotes}
                    onChange={(e) => setStudentNotes(e.target.value)}
                    placeholder="Jot down questions, code snippets, or ideas while watching this lecture..."
                    className="w-full h-64 bg-slate-950 text-xs text-slate-200 p-3 rounded-2xl border border-slate-800 focus:outline-none focus:border-amber-400 resize-none font-mono leading-relaxed"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Video Monetization & Creator Support Modal */}
      {showMonetizationModal && (
        <VideoMonetizationModal
          course={course}
          activeLesson={activeLesson}
          onClose={() => setShowMonetizationModal(false)}
          onOpenPricing={onOpenPricing}
          userTier={userTier}
        />
      )}

      {/* Digital Presence, Community & Embed Modal */}
      {showDigitalPresenceModal && (
        <DigitalPresenceHubModal
          course={course}
          activeLesson={activeLesson}
          onClose={() => setShowDigitalPresenceModal(false)}
          studentName={studentName}
        />
      )}
    </div>
  );
};

