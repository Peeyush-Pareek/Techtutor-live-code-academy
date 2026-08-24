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
  const [experienceLevel, setExperienceLevel] = useState<CourseAdvisorQuizInput['experienceLevel']>('beginner');
  const [careerGoal, setCareerGoal] = useState<CourseAdvisorQuizInput['careerGoal']>('mobile_apps');
  const [weeklyHours, setWeeklyHours] = useState<number>(6);
  const [learningPace, setLearningPace] = useState<CourseAdvisorQuizInput['learningPace']>('steady');
  const [budgetPreference, setBudgetPreference] = useState<CourseAdvisorQuizInput['budgetPreference']>('all');

  const [recommendation, setRecommendation] = useState<CourseAdvisorRecommendation | null>(null);
  const [chatMessages, setChatMessages] = useState<Array<{ sender: 'ai' | 'user'; text: string; time: string }>>([
    {
      sender: 'ai',
      text: "👋 Hi! I'm the Gainstars AI Course & Career Advisor. Tell me your background, career dreams, or specific questions about Peeyush Pareek's curriculum, and I will recommend the ideal course and roadmap for you!",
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
      }, 750);
    } catch (err) {
      console.error('Advisor error:', err);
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

    setTimeout(() => {
      let reply = '';
      const lower = userText.toLowerCase();

      if (lower.includes('mobile') || lower.includes('android') || lower.includes('ios') || lower.includes('app')) {
        reply =
          "📱 For mobile application development, I strongly recommend **Peeyush Pareek's Mobile Application Development Masterclass**. It covers native Android/iOS lifecycles, touchscreen design, cross-platform architecture, and complete App Store publishing. You receive 90 days of structured access plus verified certificate support!";
      } else if (lower.includes('php') || lower.includes('backend') || lower.includes('mysql') || lower.includes('database')) {
        reply =
          "🐘 For backend mastery, enroll in **PHP Full-Stack & Web Architecture Masterclass**. It dives deep into PHP 8 OOP, secure PDO database architecture, RESTful API design, and authentication patterns built for production scale.";
      } else if (lower.includes('dsa') || lower.includes('algorithm') || lower.includes('interview') || lower.includes('leetcode')) {
        reply =
          "⚡ To crack technical interviews and master coding foundations, **Programming & Data Structures (DSA Mastery)** is your best match. It focuses on Big-O optimization, Tree/Graph traversals, Dynamic Programming, and FAANG problem patterns.";
      } else if (lower.includes('git') || lower.includes('github') || lower.includes('devops')) {
        reply =
          "🐙 For engineering collaboration and version control, start with **Git and GitHub Engineering Masterclass**. It will teach you branch protection, interactive rebasing, merge conflict handling, and automated CI/CD workflows.";
      } else if (lower.includes('cost') || lower.includes('price') || lower.includes('fee') || lower.includes('validity') || lower.includes('duration')) {
        reply =
          "⏳ All courses at Gainstars are allocated with **Limited Period Access** (typically 90 to 180 days) upon enrollment. We offer 100% Free YouTube community courses as well as Pro/Gold subscription tiers with 1-on-1 mentorship with Peeyush Pareek!";
      } else {
        reply =
          `🎯 Based on your inquiry "${userText}", I suggest taking our quick 1-minute Course Matcher Quiz or exploring Peeyush Pareek's foundational Mobile App and PHP Masterclasses. They provide complete hands-on sandboxes and real-world projects.`;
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
    }, 800);
  };

  const matchedCourse = recommendation?.courseId
    ? courses.find((c) => c.id === recommendation.courseId) || courses[0]
    : courses[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
        className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-4xl shadow-2xl overflow-hidden my-8"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 bg-gradient-to-r from-blue-900/40 via-indigo-900/40 to-slate-900 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
              <Bot className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-white">AI Course & Career Advisor</h2>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-300 font-semibold border border-blue-500/30 flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-amber-400" />
                  Intelligent Guidance
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Let our AI analyze your goals, background, and schedule to match you with the highest ROI course.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* View Switcher Tabs */}
            <div className="flex bg-slate-800/80 p-1 rounded-lg border border-slate-700/60 text-xs">
              <button
                id="advisor-tab-quiz"
                onClick={() => setStep('quiz')}
                className={`px-3 py-1.5 rounded-md font-medium transition-all ${
                  step === 'quiz' || step === 'analyzing' || step === 'result'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Match Quiz
              </button>
              <button
                id="advisor-tab-chat"
                onClick={() => setStep('chat')}
                className={`px-3 py-1.5 rounded-md font-medium transition-all ${
                  step === 'chat' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                AI Mentor Chat
              </button>
            </div>

            <button
              id="close-advisor-btn"
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6">
          <AnimatePresence mode="wait">
            {step === 'quiz' && (
              <motion.div
                key="quiz"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                {/* Question 1: Experience */}
                <div>
                  <label className="block text-sm font-semibold text-slate-200 mb-2">
                    1. What is your current programming experience?
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {[
                      { id: 'beginner', label: 'Complete Beginner', sub: 'No coding background' },
                      { id: 'career_switcher', label: 'Career Switcher', sub: 'Transitioning to Tech' },
                      { id: 'intermediate', label: 'College / CS Student', sub: 'Know syntax & basics' },
                      { id: 'advanced', label: 'Working Developer', sub: 'Leveling up skills' },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setExperienceLevel(opt.id as any)}
                        className={`p-3.5 rounded-xl text-left border transition-all ${
                          experienceLevel === opt.id
                            ? 'bg-blue-600/20 border-blue-500 text-white ring-1 ring-blue-500'
                            : 'bg-slate-800/60 border-slate-700/80 text-slate-300 hover:bg-slate-800'
                        }`}
                      >
                        <div className="font-semibold text-sm">{opt.label}</div>
                        <div className="text-xs text-slate-400 mt-1">{opt.sub}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Question 2: Career Goal */}
                <div>
                  <label className="block text-sm font-semibold text-slate-200 mb-2">
                    2. What is your primary learning or career target?
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {[
                      {
                        id: 'mobile_apps',
                        title: 'Mobile App Engineer',
                        desc: 'Cross-platform Android & iOS development',
                        icon: '📱',
                      },
                      {
                        id: 'backend_cloud',
                        title: 'PHP & Backend Architect',
                        desc: 'APIs, MySQL PDO, scalable databases',
                        icon: '🐘',
                      },
                      {
                        id: 'dsa_interview',
                        title: 'DSA & FAANG Interviews',
                        desc: 'LeetCode, algorithmic logic, problem solving',
                        icon: '⚡',
                      },
                      {
                        id: 'web_fullstack',
                        title: 'Full-Stack Web Dev',
                        desc: 'Frontend UI + Backend integrations',
                        icon: '🌐',
                      },
                      {
                        id: 'cybersecurity',
                        title: 'Git, DevOps & Architecture',
                        desc: 'Version control, branching, release pipelines',
                        icon: '🐙',
                      },
                      {
                        id: 'ai_python',
                        title: 'Python & AI Foundations',
                        desc: 'Machine learning & algorithmic scripting',
                        icon: '🤖',
                      },
                    ].map((goal) => (
                      <button
                        key={goal.id}
                        type="button"
                        onClick={() => setCareerGoal(goal.id as any)}
                        className={`p-3.5 rounded-xl text-left border transition-all flex items-start gap-3 ${
                          careerGoal === goal.id
                            ? 'bg-blue-600/20 border-blue-500 text-white ring-1 ring-blue-500'
                            : 'bg-slate-800/60 border-slate-700/80 text-slate-300 hover:bg-slate-800'
                        }`}
                      >
                        <span className="text-2xl">{goal.icon}</span>
                        <div>
                          <div className="font-semibold text-sm">{goal.title}</div>
                          <div className="text-xs text-slate-400 mt-0.5">{goal.desc}</div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Question 3: Schedule & Commitment */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-200 mb-2">
                      3. Weekly Time Commitment ({weeklyHours} hours/week)
                    </label>
                    <input
                      type="range"
                      min={2}
                      max={25}
                      value={weeklyHours}
                      onChange={(e) => setWeeklyHours(Number(e.target.value))}
                      className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
                    />
                    <div className="flex justify-between text-xs text-slate-400 mt-1">
                      <span>Casual (2 hrs)</span>
                      <span>Part-time (10 hrs)</span>
                      <span>Intensive (25 hrs)</span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-200 mb-2">
                      4. Desired Learning Pace
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { id: 'fast_track', label: 'Fast-Track', badge: '6 Weeks' },
                        { id: 'steady', label: 'Steady Pace', badge: '12 Weeks' },
                        { id: 'weekend_only', label: 'Weekends', badge: 'Flex' },
                      ].map((pace) => (
                        <button
                          key={pace.id}
                          type="button"
                          onClick={() => setLearningPace(pace.id as any)}
                          className={`p-2.5 rounded-lg text-center border text-xs font-semibold transition-all ${
                            learningPace === pace.id
                              ? 'bg-blue-600/20 border-blue-500 text-white'
                              : 'bg-slate-800/60 border-slate-700 text-slate-300'
                          }`}
                        >
                          <div>{pace.label}</div>
                          <div className="text-[10px] text-slate-400 font-normal">{pace.badge}</div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Action CTA */}
                <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
                  <div className="text-xs text-slate-400 flex items-center gap-1.5">
                    <Check className="w-4 h-4 text-emerald-400" />
                    Generates tailored path, course selection & access validity duration
                  </div>
                  <button
                    id="find-perfect-course-btn"
                    onClick={handleRunAdvisor}
                    className="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold text-sm rounded-xl shadow-lg shadow-blue-500/20 flex items-center gap-2 transition-all"
                  >
                    <Sparkles className="w-4 h-4 text-amber-300" />
                    Match My Perfect Course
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
                  <div className="w-16 h-16 rounded-full border-4 border-blue-500/20 border-t-blue-500 animate-spin" />
                  <Bot className="w-8 h-8 text-blue-400 absolute inset-0 m-auto" />
                </div>
                <h3 className="text-lg font-bold text-white">Synthesizing Your Optimal Curriculum...</h3>
                <p className="text-sm text-slate-400 max-w-md mx-auto">
                  Matching your weekly hours, career trajectory, and current skill set against Peeyush Pareek's masterclasses.
                </p>
              </motion.div>
            )}

            {step === 'result' && (
              <motion.div
                key="result"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                {/* Result Card */}
                <div className="p-5 rounded-2xl bg-gradient-to-br from-blue-950/60 via-slate-900 to-slate-900 border border-blue-500/30 relative overflow-hidden">
                  <div className="absolute top-4 right-4 flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 font-bold text-xs flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {recommendation?.matchScore || 98}% Match Score
                    </span>
                  </div>

                  <div className="flex flex-col md:flex-row gap-5">
                    <img
                      src={matchedCourse.thumbnail}
                      alt={matchedCourse.title}
                      className="w-full md:w-56 h-36 object-cover rounded-xl border border-slate-700 shadow-md"
                    />
                    <div className="space-y-2.5 flex-1">
                      <div className="text-xs uppercase tracking-wider text-blue-400 font-bold flex items-center gap-2">
                        <GraduationCap className="w-4 h-4" />
                        Top Recommended Masterclass
                      </div>
                      <h3 className="text-xl font-bold text-white leading-tight">
                        {matchedCourse.title}
                      </h3>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        {recommendation?.fitReason || matchedCourse.description}
                      </p>

                      <div className="flex flex-wrap gap-2 pt-1">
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

                {/* Key Outcomes & Prerequisites */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-slate-800/50 border border-slate-700/60">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-2 flex items-center gap-1.5">
                      <Target className="w-4 h-4 text-blue-400" />
                      Key Milestones You Will Achieve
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

                  <div className="p-4 rounded-xl bg-slate-800/50 border border-slate-700/60">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-2 flex items-center gap-1.5">
                      <Layers className="w-4 h-4 text-indigo-400" />
                      Recommended Study Routine
                    </div>
                    <div className="space-y-2 text-xs text-slate-300">
                      <div className="flex justify-between py-1 border-b border-slate-700/50">
                        <span className="text-slate-400">Weekly Target:</span>
                        <span className="font-semibold text-white">{weeklyHours} Hours / Week</span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-slate-700/50">
                        <span className="text-slate-400">Roadmap Duration:</span>
                        <span className="font-semibold text-white">
                          {learningPace === 'fast_track' ? '6-8 Weeks' : '12 Weeks'}
                        </span>
                      </div>
                      <div className="flex justify-between py-1">
                        <span className="text-slate-400">Platform Support:</span>
                        <span className="font-semibold text-emerald-400">24/7 AI Code Tutoring Included</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer Buttons */}
                <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
                  <button
                    onClick={() => setStep('quiz')}
                    className="px-4 py-2 text-xs font-medium text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
                  >
                    ← Retake Match Quiz
                  </button>

                  <div className="flex items-center gap-3">
                    <button
                      id="view-curriculum-btn"
                      onClick={() => {
                        onSelectCourse(matchedCourse);
                        onClose();
                      }}
                      className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl border border-slate-700 transition-colors"
                    >
                      View Full Syllabus
                    </button>
                    <button
                      id="enroll-matched-course-btn"
                      onClick={() => {
                        onEnrollCourse(matchedCourse);
                        onClose();
                      }}
                      className="px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-blue-500/25 flex items-center gap-1.5 transition-all"
                    >
                      <Sparkles className="w-4 h-4 text-amber-300" />
                      Enroll with {matchedCourse.validityDays || 90}-Day Access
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
                        <div className="w-7 h-7 rounded-lg bg-blue-600/30 border border-blue-500/40 flex items-center justify-center text-blue-400 shrink-0 mt-0.5">
                          <Bot className="w-4 h-4" />
                        </div>
                      )}
                      <div
                        className={`p-3 rounded-2xl max-w-[80%] leading-relaxed ${
                          msg.sender === 'user'
                            ? 'bg-blue-600 text-white rounded-br-none'
                            : 'bg-slate-800/90 text-slate-200 border border-slate-700/60 rounded-bl-none'
                        }`}
                      >
                        <p className="whitespace-pre-line">{msg.text}</p>
                        <div
                          className={`text-[10px] mt-1 ${
                            msg.sender === 'user' ? 'text-blue-200' : 'text-slate-400'
                          }`}
                        >
                          {msg.time}
                        </div>
                      </div>
                    </div>
                  ))}
                  {isTyping && (
                    <div className="flex gap-2 items-center text-slate-400 text-xs">
                      <div className="w-2 h-2 rounded-full bg-blue-400 animate-bounce" />
                      <div className="w-2 h-2 rounded-full bg-blue-400 animate-bounce [animation-delay:0.2s]" />
                      <div className="w-2 h-2 rounded-full bg-blue-400 animate-bounce [animation-delay:0.4s]" />
                      <span>Gainstars AI is thinking...</span>
                    </div>
                  )}
                </div>

                {/* Quick Suggestion Chips */}
                <div className="flex flex-wrap gap-2 text-xs">
                  {[
                    'Which course is best for Android & iOS?',
                    'I want to learn PHP & MySQL backend',
                    'How do course access validity and durations work?',
                    'Prepare me for FAANG DSA coding rounds',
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
                    placeholder="Ask any question about courses, roadmaps, or career guidance..."
                    className="flex-1 px-4 py-2.5 bg-slate-800/80 border border-slate-700 rounded-xl text-xs text-white placeholder-slate-400 focus:outline-none focus:border-blue-500"
                  />
                  <button
                    id="send-advisor-msg-btn"
                    onClick={handleSendMessage}
                    disabled={!inputQuery.trim()}
                    className="px-4 py-2.5 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all shadow-md shadow-blue-500/20"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Ask AI</span>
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
