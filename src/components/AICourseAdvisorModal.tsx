import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sparkles,
  Bot,
  Compass,
  ArrowRight,
  CheckCircle2,
  Clock,
  Calendar,
  Target,
  Layers,
  GraduationCap,
  ChevronRight,
  Lightbulb,
  BookOpen,
  Send,
  Zap,
  Check,
  Award,
  HelpCircle,
  X,
  TrendingUp,
  Code,
  DollarSign,
  PlayCircle,
  Flame,
  Bookmark,
  Share2,
} from 'lucide-react';
import { Course, CourseAdvisorQuizInput, CourseAdvisorRecommendation } from '../types';
import { api } from '../services/api';

interface AICourseAdvisorModalProps {
  isOpen: boolean;
  onClose: () => void;
  courses: Course[];
  onSelectCourse: (course: Course) => void;
  onEnrollCourse: (course: Course) => void;
}

export const AICourseAdvisorModal: React.FC<AICourseAdvisorModalProps> = ({
  isOpen,
  onClose,
  courses,
  onSelectCourse,
  onEnrollCourse,
}) => {
  const [step, setStep] = useState<'quiz' | 'analyzing' | 'result' | 'chat'>('quiz');
  const [resultSubTab, setResultSubTab] = useState<'overview' | 'roadmap' | 'capstone' | 'career'>('overview');
  const [experienceLevel, setExperienceLevel] = useState<CourseAdvisorQuizInput['experienceLevel']>('beginner');
  const [careerGoal, setCareerGoal] = useState<CourseAdvisorQuizInput['careerGoal']>('mobile_apps');
  const [weeklyHours, setWeeklyHours] = useState<number>(6);
  const [learningPace, setLearningPace] = useState<CourseAdvisorQuizInput['learningPace']>('steady');
  const [budgetPreference, setBudgetPreference] = useState<CourseAdvisorQuizInput['budgetPreference']>('all');

  const [recommendation, setRecommendation] = useState<CourseAdvisorRecommendation | null>(null);
  const [chatMessages, setChatMessages] = useState<Array<{ sender: 'ai' | 'user'; text: string; time: string }>>([
    {
      sender: 'ai',
      text: "🙏 **नमस्ते (Namaste)! I am VidyaMarg AI (विद्यामार्ग)** — your Sanskrit-inspired Academic & Career Guide for Gainstars TechStudio, created under the pedagogical mentorship of Lead Instructor **Peeyush Pareek**.\n\nTell me your background, career aspirations, or specific queries regarding our curriculum (Mobile App Development, PHP Full-Stack, Git/DevOps, DSA Mastery, React 19, or Python AI), and I will chart your optimal learning pathway!",
      time: 'Just now',
    },
  ]);
  const [inputQuery, setInputQuery] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  if (!isOpen) return null;

  const handleRunAdvisor = async () => {
    setStep('analyzing');
    try {
      const rec = await api.ai.getCourseRecommendation({
        experienceLevel,
        careerGoal,
        weeklyHours,
        learningPace,
        budgetPreference,
      });
      setTimeout(() => {
        setRecommendation(rec);
        setStep('result');
      }, 700);
    } catch (err) {
      console.error('VidyaMarg AI error:', err);
      setStep('result');
    }
  };

  const handleSendMessage = async () => {
    if (!inputQuery.trim()) return;
    const userText = inputQuery.trim();
    setInputQuery('');
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    setChatMessages((prev) => [...prev, { sender: 'user', text: userText, time: now }]);
    setIsTyping(true);

    try {
      const response = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: `[VidyaMarg AI Course Advisor Query] ${userText}`,
          context: {
            role: 'VidyaMarg AI Sanskrit Career Advisor',
            studentCareerGoal: careerGoal,
            experienceLevel,
            instructor: 'Peeyush Pareek',
            platform: 'Gainstars.in TechStudio',
          },
        }),
      });

      if (response.ok) {
        const data = await response.json();
        if (data.reply) {
          setChatMessages((prev) => [
            ...prev,
            {
              sender: 'ai',
              text: data.reply,
              time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            },
          ]);
          setIsTyping(false);
          return;
        }
      }
    } catch (e) {
      // Fallback below
    }

    // High-fidelity fallback response engine
    setTimeout(() => {
      let reply = '';
      const lower = userText.toLowerCase();

      if (lower.includes('mobile') || lower.includes('android') || lower.includes('ios') || lower.includes('app')) {
        reply =
          "📱 **चलदूरवाणी शिल्प (Mobile Application Mastery)**:\nI strongly recommend **Peeyush Pareek's Mobile Application Development Masterclass**. It systematically teaches you cross-platform architecture, native iOS/Android lifecycle states, offline SQLite caching, touch gestures, and release builds for Google Play & Apple App Store. Access duration: 90 days with certificate validation!";
      } else if (lower.includes('php') || lower.includes('backend') || lower.includes('mysql') || lower.includes('database')) {
        reply =
          "🐘 **पृष्ठभाग वास्तुविद्या (PHP Full-Stack & Web Architecture)**:\nEnroll in the **PHP Full-Stack & Web Architecture Masterclass**. You will master modern PHP 8.3 OOP, prepared PDO database queries to prevent SQL injections, RESTful microservices, and containerized Docker deployments.";
      } else if (lower.includes('dsa') || lower.includes('algorithm') || lower.includes('interview') || lower.includes('leetcode')) {
        reply =
          "⚡ **तर्कशास्त्र व कलनविधि (DSA Mastery & Interview Prep)**:\nFor cracking FAANG and Tier-1 engineering interviews, **Programming & Data Structures (DSA Mastery)** provides 75+ pattern-matched problems, Big-O asymptotic proofs, graph traversals, and dynamic programming mastery.";
      } else if (lower.includes('git') || lower.includes('github') || lower.includes('devops')) {
        reply =
          "🐙 **प्रसंस्करण संकलन (Git & GitHub Engineering)**:\nMaster essential collaborative version control, branch protection rules, interactive rebasing, merge conflict resolution, and automated GitHub Actions CI/CD workflows.";
      } else if (lower.includes('cost') || lower.includes('price') || lower.includes('fee') || lower.includes('validity') || lower.includes('duration')) {
        reply =
          "⏳ **Access Duration & Allocation Policy**:\nAll enrolled masterclasses at Gainstars come with **Limited Period Access** (typically 90 to 180 days) with continuous video annotations, code playground sandboxes, and 24/7 AI tutor access. You can also apply promo coupons like **GAIN20** or **STARS50** at checkout!";
      } else {
        reply =
          `🎯 **VidyaMarg Recommendation for "${userText}"**:\nBased on your query, I recommend completing the 1-minute **VidyaMarg Match Quiz** to generate your customized 12-week semester roadmap and capstone project blueprint, tailored directly to Peeyush Pareek's masterclasses.`;
      }

      setChatMessages((prev) => [
        ...prev,
        {
          sender: 'ai',
          text: reply,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
      setIsTyping(false);
    }, 600);
  };

  const matchedCourse = recommendation?.courseId
    ? courses.find((c) => c.id === recommendation.courseId) || courses[0]
    : courses[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/85 backdrop-blur-md overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
        className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-4xl shadow-2xl overflow-hidden my-6 flex flex-col max-h-[92vh]"
      >
        {/* Sanskrit Branding Header */}
        <div className="px-6 py-4 bg-gradient-to-r from-amber-950/40 via-blue-950/60 to-slate-900 border-b border-slate-800 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-amber-500/20 to-blue-600/30 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0 shadow-inner">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center flex-wrap gap-2">
                <h2 className="text-lg font-bold text-white tracking-tight flex items-center gap-2">
                  <span>VidyaMarg AI</span>
                  <span className="text-amber-400 font-serif text-base">(विद्यामार्ग)</span>
                </h2>
                <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-300 font-semibold border border-amber-500/30 flex items-center gap-1">
                  <span>ज्ञानं परमं बलम्</span>
                  <span className="text-slate-400">•</span>
                  <span>AI Career Advisor</span>
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                The Sacred Pathway to Tech Mastery • Powered by Acharya AI &amp; Peeyush Pareek's Curriculum
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* View Switcher Tabs */}
            <div className="flex bg-slate-800/80 p-1 rounded-lg border border-slate-700/60 text-xs">
              <button
                id="vidyamarg-tab-quiz"
                onClick={() => setStep('quiz')}
                className={`px-3 py-1.5 rounded-md font-medium transition-all flex items-center gap-1.5 ${
                  step === 'quiz' || step === 'analyzing' || step === 'result'
                    ? 'bg-blue-600 text-white shadow-sm font-semibold'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Compass className="w-3.5 h-3.5" />
                <span>Match Quiz</span>
              </button>
              <button
                id="vidyamarg-tab-chat"
                onClick={() => setStep('chat')}
                className={`px-3 py-1.5 rounded-md font-medium transition-all flex items-center gap-1.5 ${
                  step === 'chat'
                    ? 'bg-blue-600 text-white shadow-sm font-semibold'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Bot className="w-3.5 h-3.5 text-amber-400" />
                <span>VidyaMarg Guru</span>
              </button>
            </div>

            <button
              id="close-vidyamarg-btn"
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto flex-1">
          <AnimatePresence mode="wait">
            {step === 'quiz' && (
              <motion.div
                key="quiz"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="space-y-6"
              >
                {/* Sanskrit Blessing Card */}
                <div className="px-4 py-3 rounded-xl bg-gradient-to-r from-amber-500/10 via-slate-800/60 to-blue-500/10 border border-amber-500/25 flex items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-2.5 text-amber-300 font-medium">
                    <span className="text-base">🕉️</span>
                    <span className="italic font-serif">"विद्या ददाति विनयं विनयाद्याति पात्रताम्"</span>
                    <span className="hidden sm:inline text-slate-400">— True wisdom bestows discipline, skill, and career readiness.</span>
                  </div>
                  <span className="text-[11px] text-amber-400 font-bold tracking-wider uppercase bg-amber-500/20 px-2 py-0.5 rounded border border-amber-500/30 shrink-0">
                    Vidya Marg Diagnostic
                  </span>
                </div>

                {/* Question 1: Experience */}
                <div>
                  <label className="block text-sm font-semibold text-slate-200 mb-2.5 flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-blue-600/30 text-blue-400 text-xs flex items-center justify-center font-bold">1</span>
                    What is your current programming background?
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {[
                      { id: 'beginner', label: 'Complete Beginner', sub: 'Starting from ground zero', icon: '🌱' },
                      { id: 'career_switcher', label: 'Career Switcher', sub: 'Non-tech to software role', icon: '🔄' },
                      { id: 'intermediate', label: 'College / Student', sub: 'Know syntax & basics', icon: '🎓' },
                      { id: 'advanced', label: 'Working Developer', sub: 'Upskilling & architecture', icon: '🚀' },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setExperienceLevel(opt.id as any)}
                        className={`p-3.5 rounded-xl text-left border transition-all ${
                          experienceLevel === opt.id
                            ? 'bg-blue-600/20 border-blue-500 text-white ring-1 ring-blue-500 shadow-md shadow-blue-500/10'
                            : 'bg-slate-800/60 border-slate-700/80 text-slate-300 hover:bg-slate-800'
                        }`}
                      >
                        <div className="text-lg mb-1">{opt.icon}</div>
                        <div className="font-semibold text-sm">{opt.label}</div>
                        <div className="text-xs text-slate-400 mt-1">{opt.sub}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Question 2: Career Goal */}
                <div>
                  <label className="block text-sm font-semibold text-slate-200 mb-2.5 flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-blue-600/30 text-blue-400 text-xs flex items-center justify-center font-bold">2</span>
                    What is your primary engineering destination?
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {[
                      {
                        id: 'mobile_apps',
                        sanskrit: 'चलदूरवाणी शिल्प',
                        title: 'Mobile App Engineer',
                        desc: 'Cross-platform Android & iOS masterclass',
                        icon: '📱',
                      },
                      {
                        id: 'backend_cloud',
                        sanskrit: 'पृष्ठभाग वास्तुविद्या',
                        title: 'PHP & Backend Architect',
                        desc: 'APIs, MySQL PDO, scalable databases',
                        icon: '🐘',
                      },
                      {
                        id: 'dsa_interview',
                        sanskrit: 'तर्कशास्त्र व कलनविधि',
                        title: 'DSA & FAANG Problem Solving',
                        desc: 'Big-O, Trees, Graphs, DP, Interview prep',
                        icon: '⚡',
                      },
                      {
                        id: 'web_fullstack',
                        sanskrit: 'दृश्यपटल रचना',
                        title: 'React 19 & Next.js Full Stack',
                        desc: 'Modern web UI + Server Actions + Tailwind',
                        icon: '🌐',
                      },
                      {
                        id: 'cybersecurity',
                        sanskrit: 'प्रसंस्करण संकलन',
                        title: 'Git, DevOps & CI/CD Pipelines',
                        desc: 'Branching strategies, PRs, merge conflicts',
                        icon: '🐙',
                      },
                      {
                        id: 'ai_python',
                        sanskrit: 'कृत्रिम बुद्धिमत्ता',
                        title: 'Python & AI Foundations',
                        desc: 'PyTorch, Gemini API agents, ML workflows',
                        icon: '🤖',
                      },
                    ].map((goal) => (
                      <button
                        key={goal.id}
                        type="button"
                        onClick={() => setCareerGoal(goal.id as any)}
                        className={`p-3.5 rounded-xl text-left border transition-all flex items-start gap-3 ${
                          careerGoal === goal.id
                            ? 'bg-blue-600/20 border-blue-500 text-white ring-1 ring-blue-500 shadow-md shadow-blue-500/10'
                            : 'bg-slate-800/60 border-slate-700/80 text-slate-300 hover:bg-slate-800'
                        }`}
                      >
                        <span className="text-2xl mt-0.5">{goal.icon}</span>
                        <div>
                          <div className="text-[10px] font-serif text-amber-400 font-semibold">{goal.sanskrit}</div>
                          <div className="font-bold text-sm text-slate-100">{goal.title}</div>
                          <div className="text-xs text-slate-400 mt-0.5 leading-snug">{goal.desc}</div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Question 3 & 4: Commitment & Pace */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-slate-800/40 border border-slate-700/60">
                    <div className="flex justify-between items-center mb-2">
                      <label className="text-xs font-semibold text-slate-200 flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-blue-400" />
                        Weekly Time Commitment
                      </label>
                      <span className="text-xs font-bold text-blue-400 px-2 py-0.5 rounded bg-blue-500/10 border border-blue-500/20">
                        {weeklyHours} Hours / Week
                      </span>
                    </div>
                    <input
                      type="range"
                      min={2}
                      max={25}
                      value={weeklyHours}
                      onChange={(e) => setWeeklyHours(Number(e.target.value))}
                      className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
                    />
                    <div className="flex justify-between text-[11px] text-slate-400 mt-1.5">
                      <span>Casual (2 hrs)</span>
                      <span>Moderate (8 hrs)</span>
                      <span>Intensive (25 hrs)</span>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-800/40 border border-slate-700/60">
                    <label className="block text-xs font-semibold text-slate-200 mb-2 flex items-center gap-1.5">
                      <Zap className="w-3.5 h-3.5 text-amber-400" />
                      Desired Learning Pace (गति)
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { id: 'fast_track', label: 'द्रुतगति (Fast)', badge: '6-8 Wks' },
                        { id: 'steady', label: 'स्थिरगति (Steady)', badge: '10-12 Wks' },
                        { id: 'weekend_only', label: 'सप्ताहान्त (Weekend)', badge: '14 Wks' },
                      ].map((pace) => (
                        <button
                          key={pace.id}
                          type="button"
                          onClick={() => setLearningPace(pace.id as any)}
                          className={`p-2 rounded-lg text-center border text-xs font-semibold transition-all ${
                            learningPace === pace.id
                              ? 'bg-blue-600/20 border-blue-500 text-white shadow-sm'
                              : 'bg-slate-800/60 border-slate-700 text-slate-300'
                          }`}
                        >
                          <div className="text-xs font-bold">{pace.label}</div>
                          <div className="text-[10px] text-slate-400 font-normal mt-0.5">{pace.badge}</div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Action CTA */}
                <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
                  <div className="text-xs text-slate-400 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>Includes 12-week roadmap, capstone blueprint, and allocated validity duration</span>
                  </div>
                  <button
                    id="find-perfect-course-btn"
                    onClick={handleRunAdvisor}
                    className="px-6 py-3 bg-gradient-to-r from-blue-600 via-indigo-600 to-amber-600 hover:from-blue-500 hover:to-amber-500 text-white font-bold text-sm rounded-xl shadow-lg shadow-blue-500/20 flex items-center gap-2 transition-all"
                  >
                    <Sparkles className="w-4 h-4 text-amber-300" />
                    <span>Generate VidyaMarg Roadmap</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {step === 'analyzing' && (
              <motion.div
                key="analyzing"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="py-16 text-center space-y-4"
              >
                <div className="relative w-16 h-16 mx-auto">
                  <div className="w-16 h-16 rounded-full border-4 border-amber-500/20 border-t-amber-400 animate-spin" />
                  <Sparkles className="w-7 h-7 text-amber-400 absolute inset-0 m-auto animate-pulse" />
                </div>
                <h3 className="text-lg font-bold text-white">Synthesizing VidyaMarg Pathway...</h3>
                <p className="text-xs text-slate-400 max-w-md mx-auto">
                  Acharya AI is calibrating your weekly hours, skill level, and career trajectory against Peeyush Pareek's certified syllabus.
                </p>
              </motion.div>
            )}

            {step === 'result' && (
              <motion.div
                key="result"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="space-y-5"
              >
                {/* Result Hero Banner */}
                <div className="p-5 rounded-2xl bg-gradient-to-br from-amber-950/30 via-slate-900 to-blue-950/40 border border-amber-500/30 relative overflow-hidden">
                  <div className="absolute top-4 right-4 flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 font-bold text-xs flex items-center gap-1 shadow-sm">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      {recommendation?.matchScore || 98}% Alignment Score
                    </span>
                  </div>

                  <div className="flex flex-col md:flex-row gap-5 items-start">
                    <img
                      src={matchedCourse.thumbnail}
                      alt={matchedCourse.title}
                      className="w-full md:w-56 h-36 object-cover rounded-xl border border-slate-700 shadow-lg"
                    />
                    <div className="space-y-2 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-serif uppercase tracking-wider text-amber-400 font-bold bg-amber-500/15 px-2.5 py-0.5 rounded border border-amber-500/30">
                          {recommendation?.sanskritName || 'सर्वोत्तम मार्ग (Optimal Path)'}
                        </span>
                        <span className="text-xs text-slate-400 font-mono">
                          Instructor: Peeyush Pareek
                        </span>
                      </div>

                      <h3 className="text-xl font-bold text-white leading-tight">
                        {matchedCourse.title}
                      </h3>

                      {recommendation?.sanskritMotto && (
                        <div className="text-xs text-amber-300/90 italic font-serif flex items-center gap-1.5">
                          <span>" {recommendation.sanskritMotto} "</span>
                          <span className="text-[11px] text-slate-400 font-sans not-italic">
                            — {recommendation.sanskritMeaning}
                          </span>
                        </div>
                      )}

                      <p className="text-xs text-slate-300 leading-relaxed pt-1">
                        {recommendation?.fitReason || matchedCourse.description}
                      </p>

                      <div className="flex flex-wrap gap-2 pt-2">
                        <span className="px-2.5 py-1 rounded-md bg-slate-800 text-xs text-slate-200 border border-slate-700 flex items-center gap-1">
                          <Clock className="w-3 h-3 text-amber-400" />
                          {matchedCourse.totalHours}
                        </span>
                        <span className="px-2.5 py-1 rounded-md bg-slate-800 text-xs text-slate-200 border border-slate-700 flex items-center gap-1">
                          <Calendar className="w-3 h-3 text-blue-400" />
                          {matchedCourse.validityDays || 90} Days Access Allocated
                        </span>
                        <span className="px-2.5 py-1 rounded-md bg-slate-800 text-xs text-slate-200 border border-slate-700 flex items-center gap-1">
                          <Award className="w-3 h-3 text-emerald-400" />
                          Verified Certificate
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Secondary Breakdown Sub-Tabs */}
                <div className="flex border-b border-slate-800 text-xs font-semibold gap-2">
                  {[
                    { id: 'overview', label: 'Path Overview & Outcomes', icon: Target },
                    { id: 'roadmap', label: '12-Week Semester Roadmap', icon: Calendar },
                    { id: 'capstone', label: 'Capstone Project Blueprint', icon: Code },
                    { id: 'career', label: 'Career Trajectory & Salary', icon: TrendingUp },
                  ].map((sub) => {
                    const Icon = sub.icon;
                    return (
                      <button
                        key={sub.id}
                        type="button"
                        onClick={() => setResultSubTab(sub.id as any)}
                        className={`pb-2.5 px-2 flex items-center gap-1.5 border-b-2 transition-all ${
                          resultSubTab === sub.id
                            ? 'border-blue-500 text-blue-400 font-bold'
                            : 'border-transparent text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        <span>{sub.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Sub-Tab Contents */}
                {resultSubTab === 'overview' && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-slate-800/50 border border-slate-700/60">
                      <div className="text-xs font-bold uppercase tracking-wider text-slate-200 mb-2 flex items-center gap-1.5">
                        <Target className="w-4 h-4 text-emerald-400" />
                        Key Competencies You Will Master
                      </div>
                      <ul className="space-y-1.5 text-xs text-slate-300">
                        {(recommendation?.keyOutcomes || matchedCourse.skillsGained).map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <Check className="w-3.5 h-3.5 text-emerald-400 mt-0.5 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-4 rounded-xl bg-slate-800/50 border border-slate-700/60 space-y-3">
                      <div className="text-xs font-bold uppercase tracking-wider text-slate-200 mb-1 flex items-center gap-1.5">
                        <Layers className="w-4 h-4 text-blue-400" />
                        Allocated Routine &amp; Prerequisites
                      </div>
                      <div className="space-y-2 text-xs text-slate-300">
                        <div className="flex justify-between py-1 border-b border-slate-700/50">
                          <span className="text-slate-400">Recommended Pace:</span>
                          <span className="font-semibold text-white">{recommendation?.suggestedPace || `${weeklyHours} hrs/week`}</span>
                        </div>
                        <div className="flex justify-between py-1 border-b border-slate-700/50">
                          <span className="text-slate-400">Prerequisites:</span>
                          <span className="font-semibold text-slate-200">
                            {recommendation?.prerequisites?.join(', ') || 'Basic computer logic'}
                          </span>
                        </div>
                        <div className="flex justify-between py-1">
                          <span className="text-slate-400">Academic Support:</span>
                          <span className="font-semibold text-emerald-400">24/7 Acharya AI &amp; Peeyush Pareek Video Q&amp;A</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {resultSubTab === 'roadmap' && (
                  <div className="p-4 rounded-xl bg-slate-800/50 border border-slate-700/60">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-200 mb-3 flex items-center gap-1.5">
                      <Calendar className="w-4 h-4 text-blue-400" />
                      12-Week Structured Semester Roadmap (सत्र योजना)
                    </div>
                    <div className="space-y-3">
                      {(recommendation?.semesterMilestones || [
                        { week: 'Weeks 1-3', milestone: 'Core Architecture & Syntax Fundamentals', deliverable: 'Environment setup & foundational builds' },
                        { week: 'Weeks 4-6', milestone: 'Advanced Patterns & State/Data Plumbing', deliverable: 'Asynchronous workflows & database integration' },
                        { week: 'Weeks 7-9', milestone: 'Production Security & API Integration', deliverable: 'Authentication, token validation & caching' },
                        { week: 'Weeks 10-12', milestone: 'Capstone Development & Release CI/CD', deliverable: 'Production deployment bundle and portfolio piece' },
                      ]).map((m, idx) => (
                        <div key={idx} className="p-3 rounded-lg bg-slate-900/60 border border-slate-800 flex items-start gap-3">
                          <span className="px-2 py-1 rounded bg-blue-500/15 border border-blue-500/30 text-blue-300 font-mono text-[11px] font-bold shrink-0">
                            {m.week}
                          </span>
                          <div className="text-xs flex-1">
                            <div className="font-bold text-white">{m.milestone}</div>
                            <div className="text-slate-400 text-[11px] mt-0.5">
                              Deliverable: <span className="text-slate-300 font-medium">{m.deliverable}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {resultSubTab === 'capstone' && (
                  <div className="p-4 rounded-xl bg-slate-800/50 border border-slate-700/60 space-y-3">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-200 flex items-center gap-1.5">
                      <Code className="w-4 h-4 text-amber-400" />
                      Course Capstone Project (मुख्य प्रकल्प)
                    </div>
                    <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
                      <div className="font-bold text-base text-amber-400">
                        {recommendation?.capstoneProject?.title || 'Enterprise Software Solution'}
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        {recommendation?.capstoneProject?.description ||
                          'A complete production-ready project built throughout the course and ready to highlight on your resume and GitHub.'}
                      </p>
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {(recommendation?.capstoneProject?.techStack || ['TypeScript', 'REST APIs', 'Cloud Docker']).map((tech, i) => (
                          <span key={i} className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700 text-[10px] font-mono">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {resultSubTab === 'career' && (
                  <div className="p-4 rounded-xl bg-slate-800/50 border border-slate-700/60 space-y-3">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-200 flex items-center gap-1.5">
                      <TrendingUp className="w-4 h-4 text-emerald-400" />
                      Target Role &amp; Salary Benchmark (वृत्ति एवं पारितोषिक)
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      <div className="p-3 rounded-lg bg-slate-900/60 border border-slate-800">
                        <div className="text-slate-400 text-[11px]">Target Engineering Role</div>
                        <div className="font-bold text-white text-sm mt-0.5">
                          {recommendation?.careerTrajectory?.role || 'Senior Software Engineer'}
                        </div>
                      </div>
                      <div className="p-3 rounded-lg bg-slate-900/60 border border-slate-800">
                        <div className="text-slate-400 text-[11px]">Expected Compensation Band</div>
                        <div className="font-bold text-emerald-400 text-sm mt-0.5">
                          {recommendation?.careerTrajectory?.salaryBand || '$95,000 - $160,000 / ₹14 - ₹35 LPA'}
                        </div>
                      </div>
                      <div className="p-3 rounded-lg bg-slate-900/60 border border-slate-800 sm:col-span-2">
                        <div className="text-slate-400 text-[11px]">Industry Market Demand</div>
                        <div className="font-semibold text-slate-200 text-xs mt-0.5">
                          {recommendation?.careerTrajectory?.industryDemand || 'High demand across global product firms, startups and enterprise SaaS.'}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Footer Buttons */}
                <div className="pt-3 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
                  <button
                    onClick={() => setStep('quiz')}
                    className="px-3.5 py-2 text-xs font-medium text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
                  >
                    ← Recalibrate Diagnostic
                  </button>

                  <div className="flex items-center gap-3">
                    <button
                      id="view-curriculum-btn"
                      onClick={() => {
                        onSelectCourse(matchedCourse);
                        onClose();
                      }}
                      className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl border border-slate-700 transition-colors flex items-center gap-1.5"
                    >
                      <BookOpen className="w-3.5 h-3.5 text-blue-400" />
                      <span>View Full Syllabus</span>
                    </button>
                    <button
                      id="enroll-matched-course-btn"
                      onClick={() => {
                        onEnrollCourse(matchedCourse);
                        onClose();
                      }}
                      className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-blue-500/25 flex items-center gap-1.5 transition-all"
                    >
                      <Sparkles className="w-4 h-4 text-amber-300" />
                      <span>Enroll ({matchedCourse.validityDays || 90}-Day Access)</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {step === 'chat' && (
              <motion.div
                key="chat"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-4"
              >
                {/* Chat Message Stream */}
                <div className="h-72 overflow-y-auto space-y-3 p-4 bg-slate-950/60 rounded-xl border border-slate-800/80 text-xs">
                  {chatMessages.map((msg, idx) => (
                    <div
                      key={idx}
                      className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      {msg.sender === 'ai' && (
                        <div className="w-7 h-7 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 shrink-0 mt-0.5 shadow-sm">
                          <Bot className="w-4 h-4" />
                        </div>
                      )}
                      <div
                        className={`p-3 rounded-2xl max-w-[85%] leading-relaxed ${
                          msg.sender === 'user'
                            ? 'bg-blue-600 text-white rounded-br-none shadow-md'
                            : 'bg-slate-800/90 text-slate-200 border border-slate-700/60 rounded-bl-none shadow-sm'
                        }`}
                      >
                        <p className="whitespace-pre-line">{msg.text}</p>
                        <div
                          className={`text-[10px] mt-1.5 ${
                            msg.sender === 'user' ? 'text-blue-200 text-right' : 'text-slate-400'
                          }`}
                        >
                          {msg.time}
                        </div>
                      </div>
                    </div>
                  ))}
                  {isTyping && (
                    <div className="flex gap-2 items-center text-amber-300 text-xs bg-slate-800/40 px-3 py-2 rounded-lg w-fit border border-slate-800">
                      <div className="w-2 h-2 rounded-full bg-amber-400 animate-bounce" />
                      <div className="w-2 h-2 rounded-full bg-amber-400 animate-bounce [animation-delay:0.2s]" />
                      <div className="w-2 h-2 rounded-full bg-amber-400 animate-bounce [animation-delay:0.4s]" />
                      <span className="font-serif">VidyaMarg Acharya is analyzing your question...</span>
                    </div>
                  )}
                </div>

                {/* Quick Suggestion Chips */}
                <div className="flex flex-wrap gap-2 text-xs">
                  {[
                    '📱 Which course is best for Android & iOS mobile apps?',
                    '🐘 Tell me about PHP 8.3 OOP & MySQL backend masterclass',
                    '⚡ How to prepare for Tier-1 FAANG DSA interviews?',
                    '⏳ How does limited period validity access work?',
                  ].map((chip, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setInputQuery(chip);
                      }}
                      className="px-2.5 py-1 rounded-full bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 text-[11px] transition-colors"
                    >
                      {chip}
                    </button>
                  ))}
                </div>

                {/* Input Bar */}
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={inputQuery}
                    onChange={(e) => setInputQuery(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                    placeholder="Ask VidyaMarg AI about curriculum, syllabus, or career pathways..."
                    className="flex-1 px-4 py-2.5 bg-slate-800/80 border border-slate-700 rounded-xl text-xs text-white placeholder-slate-400 focus:outline-none focus:border-amber-500"
                  />
                  <button
                    id="send-vidyamarg-msg-btn"
                    onClick={handleSendMessage}
                    disabled={!inputQuery.trim()}
                    className="px-4 py-2.5 bg-gradient-to-r from-amber-600 to-blue-600 hover:from-amber-500 hover:to-blue-500 disabled:opacity-50 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all shadow-md shadow-amber-500/20"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Ask Acharya</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};

