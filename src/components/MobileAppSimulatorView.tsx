import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Smartphone,
  Tablet,
  RotateCw,
  Wifi,
  WifiOff,
  Battery,
  BatteryCharging,
  BatteryLow,
  Sun,
  Moon,
  Bell,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize2,
  CheckCircle2,
  Search,
  BookOpen,
  Radio,
  Sparkles,
  Code2,
  User,
  Download,
  Share2,
  Flame,
  Award,
  Send,
  CornerDownRight,
  Terminal,
  Zap,
  RefreshCw,
  Camera,
  MapPin,
  Mic,
  HardDrive,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  ThumbsUp,
  MessageSquare,
  HelpCircle,
  QrCode,
  Layers,
  ArrowRight,
  ShieldCheck,
  Star,
  Globe,
  Sliders,
  ExternalLink,
  X,
} from 'lucide-react';
import { Course, Lesson, CourseTier, UserProfile } from '../types';
import {
  MOCK_COURSES,
  MOCK_LIVE_CLASSES,
  INITIAL_STUDENT_PROFILE,
  PEEYUSH_AVATAR_URL,
} from '../data/mockData';
import confetti from 'canvas-confetti';

type DeviceType = 'iphone15' | 'galaxyS24' | 'pixel8' | 'ipadMini';
type MobileTab = 'courses' | 'live' | 'vidyamarg' | 'code' | 'profile';
type NetworkSpeed = '5g' | '4g' | '3g' | 'offline';

interface PushNotificationItem {
  id: string;
  title: string;
  body: string;
  time: string;
  category: 'live' | 'badge' | 'course' | 'system';
  actionTab?: MobileTab;
}

interface MobileAppSimulatorViewProps {
  initialCourse?: Course | null;
  onOpenPricing?: () => void;
}

export const MobileAppSimulatorView: React.FC<MobileAppSimulatorViewProps> = ({
  initialCourse,
  onOpenPricing,
}) => {
  // Simulator Environment Settings
  const [device, setDevice] = useState<DeviceType>('iphone15');
  const [orientation, setOrientation] = useState<'portrait' | 'landscape'>('portrait');
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true);
  const [networkSpeed, setNetworkSpeed] = useState<NetworkSpeed>('5g');
  const [batteryLevel, setBatteryLevel] = useState<number>(92);
  const [isCharging, setIsCharging] = useState<boolean>(false);
  const [scale, setScale] = useState<number>(100); // Zoom 75%, 90%, 100%, 110%
  const [showDevTools, setShowDevTools] = useState<boolean>(true);
  const [touchPoint, setTouchPoint] = useState<{ x: number; y: number } | null>(null);

  // In-App Mobile State
  const [mobileTab, setMobileTab] = useState<MobileTab>('courses');
  const [selectedCourse, setSelectedCourse] = useState<Course>(initialCourse || MOCK_COURSES[0]);
  const [selectedLesson, setSelectedLesson] = useState<Lesson>(
    (initialCourse || MOCK_COURSES[0]).lessons[0]
  );
  const [isPlayingVideo, setIsPlayingVideo] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [videoProgress, setVideoProgress] = useState<number>(34); // %
  const [downloadedLessonIds, setDownloadedLessonIds] = useState<string[]>(['mob-1', 'php-1']);
  const [downloadingLessonId, setDownloadingLessonId] = useState<string | null>(null);
  const [downloadProgress, setDownloadProgress] = useState<number>(0);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [expandedDynamicIsland, setExpandedDynamicIsland] = useState<boolean>(false);

  // Live Class State inside Mobile App
  const [selectedLiveClass, setSelectedLiveClass] = useState(MOCK_LIVE_CLASSES[0]);
  const [liveChatMessages, setLiveChatMessages] = useState<
    { id: string; user: string; text: string; time: string; isInstructor?: boolean }[]
  >([
    { id: '1', user: 'Rohan Sharma', text: 'Namaste Peeyush sir! Excited for this session.', time: '11:02' },
    { id: '2', user: 'Peeyush Pareek', text: 'Welcome everyone! Today we build real native push handlers.', time: '11:03', isInstructor: true },
    { id: '3', user: 'Priya Verma', text: 'Is the code available on GitHub repo?', time: '11:04' },
    { id: '4', user: 'Aman Patel', text: 'Yes, check the resources tab below!', time: '11:05' },
  ]);
  const [newChatMessage, setNewChatMessage] = useState<string>('');
  const [isHandRaised, setIsHandRaised] = useState<boolean>(false);
  const [pollVoted, setPollVoted] = useState<number | null>(null);

  // VidyaMarg AI Chat State on Mobile
  const [aiChatMessages, setAiChatMessages] = useState<
    { id: string; sender: 'user' | 'bot'; text: string; time: string; code?: string }[]
  >([
    {
      id: 'ai-1',
      sender: 'bot',
      text: 'नमस्ते (Namaste)! I am VidyaMarg Acharya AI (विद्यामार्ग). How can I guide your tech journey today on mobile?',
      time: 'Just now',
    },
  ]);
  const [newAiPrompt, setNewAiPrompt] = useState<string>('');
  const [isAiTyping, setIsAiTyping] = useState<boolean>(false);

  // Mobile Code Studio State
  const [mobileCodeLang, setMobileCodeLang] = useState<'typescript' | 'python' | 'php' | 'sql'>('typescript');
  const [mobileCode, setMobileCode] = useState<string>(
    `// Gainstars Mobile Playground\nfunction calculateStarXP(lessonsCompleted: number) {\n  const baseXP = 50;\n  return lessonsCompleted * baseXP;\n}\n\nconst totalXP = calculateStarXP(14);\nconsole.log(\`✨ Total Student Star XP: \${totalXP} XP\`);\n`
  );
  const [mobileConsoleOutput, setMobileConsoleOutput] = useState<string>(
    '✨ Total Student Star XP: 700 XP\n[Runtime: Hermes v0.12.0 - 0 errors]'
  );
  const [isRunningCode, setIsRunningCode] = useState<boolean>(false);

  // Active Push Notification Drops
  const [activeBannerNotification, setActiveBannerNotification] = useState<PushNotificationItem | null>(null);
  const [notificationsQueue, setNotificationsQueue] = useState<PushNotificationItem[]>([
    {
      id: 'notif-1',
      title: '🔴 Masterclass Live Now',
      body: 'Peeyush Pareek is live streaming "Mobile App Native APIs & Sensors"!',
      time: '1m ago',
      category: 'live',
      actionTab: 'live',
    },
  ]);

  // DevTools / Telemetry Logs
  const [telemetryLogs, setTelemetryLogs] = useState<
    { time: string; tag: string; message: string; level: 'info' | 'warn' | 'success' | 'net' }[]
  >([
    { time: '09:41:00', tag: 'BOOT', message: 'Gainstars Mobile Runtime Initialized (Target SDK 34 / iOS 18)', level: 'info' },
    { time: '09:41:01', tag: 'NETWORK', message: 'Connected to AWS CloudFront CDN (Latency: 18ms)', level: 'net' },
    { time: '09:41:02', tag: 'CACHE', message: 'Loaded 4 offline courses from SQLite store', level: 'success' },
  ]);

  const addLog = (tag: string, message: string, level: 'info' | 'warn' | 'success' | 'net' = 'info') => {
    const now = new Date();
    const timeStr = now.toTimeString().split(' ')[0];
    setTelemetryLogs((prev) => [{ time: timeStr, tag, message, level }, ...prev.slice(0, 30)]);
  };

  // Push Notification Dispatcher
  const dispatchPushNotification = (preset: 'live' | 'badge' | 'quiz' | 'reminder') => {
    let notif: PushNotificationItem;
    if (preset === 'live') {
      notif = {
        id: `notif-${Date.now()}`,
        title: '🔴 Live Class Broadcast Started',
        body: 'Peeyush Pareek is broadcasting "LeetCode Hard Graph Optimization". Join now!',
        time: 'Just now',
        category: 'live',
        actionTab: 'live',
      };
    } else if (preset === 'badge') {
      notif = {
        id: `notif-${Date.now()}`,
        title: '🏆 Star Graduate Badge Earned!',
        body: 'Congratulations Alex! You finished TypeScript Architecture (+500 XP).',
        time: 'Just now',
        category: 'badge',
        actionTab: 'profile',
      };
    } else if (preset === 'quiz') {
      notif = {
        id: `notif-${Date.now()}`,
        title: '⚡ Daily Tech Quiz Challenge',
        body: '5 new React & Python interview questions are ready for you today.',
        time: 'Just now',
        category: 'course',
        actionTab: 'courses',
      };
    } else {
      notif = {
        id: `notif-${Date.now()}`,
        title: '⏰ Study Streak Reminder',
        body: "Don't break your 14-day learning streak! Watch 1 lesson today to keep your fire lit.",
        time: 'Just now',
        category: 'system',
        actionTab: 'courses',
      };
    }

    setActiveBannerNotification(notif);
    setNotificationsQueue((prev) => [notif, ...prev]);
    addLog('PUSH_FCM', `Dispatched notification: "${notif.title}"`, 'success');

    // Auto dismiss top banner after 5 seconds
    setTimeout(() => {
      setActiveBannerNotification((curr) => (curr?.id === notif.id ? null : curr));
    }, 5500);
  };

  // Handle Touch Ripples for Realistic Feel
  const handleScreenClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setTouchPoint({ x, y });
    setTimeout(() => setTouchPoint(null), 400);
  };

  // Trigger Offline Download simulation
  const handleDownloadLesson = (lessonId: string) => {
    if (downloadedLessonIds.includes(lessonId)) {
      setDownloadedLessonIds((prev) => prev.filter((id) => id !== lessonId));
      addLog('CACHE', `Removed lesson ${lessonId} from offline storage`, 'warn');
      return;
    }

    if (networkSpeed === 'offline') {
      addLog('NETWORK', 'Cannot download while in simulated Offline mode!', 'warn');
      return;
    }

    setDownloadingLessonId(lessonId);
    setDownloadProgress(10);
    addLog('DOWNLOAD', `Starting background download for lesson: ${lessonId}`, 'info');

    const interval = setInterval(() => {
      setDownloadProgress((prev) => {
        if (prev >= 90) {
          clearInterval(interval);
          setDownloadingLessonId(null);
          setDownloadedLessonIds((old) => [...old, lessonId]);
          addLog('CACHE', `Successfully saved video ${lessonId} to device storage (28.4 MB)`, 'success');
          return 100;
        }
        return prev + 25;
      });
    }, 400);
  };

  // Handle Code Execution in Mobile Code Tab
  const handleRunMobileCode = () => {
    setIsRunningCode(true);
    addLog('HERMES', `Compiling ${mobileCodeLang} code on device JS thread...`, 'info');

    setTimeout(() => {
      setIsRunningCode(false);
      try {
        if (mobileCodeLang === 'typescript' || mobileCodeLang === 'javascript') {
          // Safe evaluation simulation
          let logs: string[] = [];
          const customConsole = {
            log: (...args: any[]) => logs.push(args.map(String).join(' ')),
            warn: (...args: any[]) => logs.push(`[WARN] ` + args.map(String).join(' ')),
            error: (...args: any[]) => logs.push(`[ERROR] ` + args.map(String).join(' ')),
          };
          const fn = new Function('console', mobileCode);
          fn(customConsole);
          setMobileConsoleOutput(logs.join('\n') || 'Program finished successfully with no output.');
          addLog('HERMES', 'Code execution completed in 12ms', 'success');
        } else if (mobileCodeLang === 'python') {
          setMobileConsoleOutput(
            `>>> Python 3.12 (Pyodide Mobile Wasm)\nOutput: Calculated 100% accuracy\n[Process completed with exit code 0]`
          );
          addLog('PYODIDE', 'Python bytecode executed via WebAssembly', 'success');
        } else {
          setMobileConsoleOutput(`Query OK, 4 rows affected (0.01 sec)\n+----+-------------------+----------+\n| id | course_name       | stars    |\n+----+-------------------+----------+\n| 1  | Mobile App Dev    | 5.0      |\n| 2  | PHP & MySQL       | 4.9      |\n+----+-------------------+----------+`);
          addLog('SQLITE', 'SQL query executed on device SQLite store', 'success');
        }
      } catch (err: any) {
        setMobileConsoleOutput(`Runtime Error: ${err?.message || 'Syntax Error'}`);
        addLog('HERMES', `Runtime Exception: ${err?.message}`, 'warn');
      }
    }, 600);
  };

  // Handle AI Chat in VidyaMarg Tab
  const handleSendAiPrompt = () => {
    if (!newAiPrompt.trim()) return;
    const userMsg = {
      id: `ai-${Date.now()}`,
      sender: 'user' as const,
      text: newAiPrompt,
      time: 'Just now',
    };
    setAiChatMessages((prev) => [...prev, userMsg]);
    setNewAiPrompt('');
    setIsAiTyping(true);
    addLog('AI_ACHARYA', `Prompt sent to VidyaMarg Gemini API`, 'info');

    setTimeout(() => {
      setIsAiTyping(false);
      let replyText = '';
      let codeSnippet: string | undefined = undefined;

      const lower = userMsg.text.toLowerCase();
      if (lower.includes('roadmap') || lower.includes('plan')) {
        replyText = `Here is your customized VidyaMarg 30-Day Mobile Mastery Roadmap:\n1. Week 1: TypeScript OOP & State Primitives\n2. Week 2: Native Navigation, Gesture Handlers & Reanimated\n3. Week 3: Background Push Notifications & SQLite Cache\n4. Week 4: Google Play & App Store CI/CD Release!`;
      } else if (lower.includes('dsa') || lower.includes('algorithm')) {
        replyText = `Mastering DSA is the key to FAANG engineering. Focus on:\n• Sliding Window & Two Pointers\n• Tree Traversals (BFS/DFS)\n• Dynamic Programming state relations.`;
        codeSnippet = `// Quick Binary Search in TypeScript\nfunction binarySearch(arr: number[], target: number): number {\n  let left = 0, right = arr.length - 1;\n  while (left <= right) {\n    const mid = Math.floor((left + right) / 2);\n    if (arr[mid] === target) return mid;\n    if (arr[mid] < target) left = mid + 1;\n    else right = mid - 1;\n  }\n  return -1;\n}`;
      } else {
        replyText = `Excellent question! In modern cross-platform development, always prioritize offline caching with SQLite, asynchronous background push workers, and 60fps gesture-driven animations.`;
      }

      setAiChatMessages((prev) => [
        ...prev,
        {
          id: `ai-reply-${Date.now()}`,
          sender: 'bot',
          text: replyText,
          time: 'Just now',
          code: codeSnippet,
        },
      ]);
      addLog('AI_ACHARYA', 'Received synthesized response from VidyaMarg AI', 'success');
    }, 1000);
  };

  // Filter courses on mobile
  const filteredCourses = MOCK_COURSES.filter((c) => {
    const matchesCat = categoryFilter === 'All' || c.category === categoryFilter;
    const matchesSearch =
      c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  // Calculate Device Dimensions
  const getDeviceDimensions = () => {
    if (device === 'ipadMini') {
      return orientation === 'portrait'
        ? { width: '480px', height: '640px', rounded: 'rounded-[32px]' }
        : { width: '640px', height: '480px', rounded: 'rounded-[32px]' };
    }
    // Mobile phones
    return orientation === 'portrait'
      ? { width: '380px', height: '720px', rounded: 'rounded-[48px]' }
      : { width: '720px', height: '380px', rounded: 'rounded-[48px]' };
  };

  const dims = getDeviceDimensions();

  return (
    <div className="w-full space-y-6">
      {/* Top Header & Simulation Controls Toolbar */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-4 sm:p-6 shadow-xl space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/25">
              <Smartphone className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg sm:text-xl font-black text-white tracking-tight">
                  Gainstars Mobile App Simulator &amp; Testing Lab
                </h2>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold text-[11px] border border-emerald-500/30 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Live Testing Environment
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Interact with the full mobile build: watch video masterclasses, join live broadcast rooms, ask VidyaMarg AI, run code, and test push notifications.
              </p>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={() => dispatchPushNotification('live')}
              className="px-3 py-1.5 bg-red-600/90 hover:bg-red-600 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
            >
              <Bell className="w-3.5 h-3.5" />
              <span>Simulate Live Push</span>
            </button>
            <button
              onClick={() => dispatchPushNotification('badge')}
              className="px-3 py-1.5 bg-amber-600/90 hover:bg-amber-600 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
            >
              <Award className="w-3.5 h-3.5" />
              <span>Simulate Badge Push</span>
            </button>
            <button
              onClick={() => {
                confetti({ particleCount: 70, spread: 80, origin: { y: 0.6 } });
                addLog('TEST_SUITE', 'Passed 14 automated mobile smoke tests (100% Green)', 'success');
              }}
              className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Run Automated Tests</span>
            </button>
          </div>
        </div>

        {/* Simulator Configuration Hardware Controls */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 text-xs">
          {/* Device Model */}
          <div className="space-y-1">
            <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Device</label>
            <select
              value={device}
              onChange={(e) => {
                setDevice(e.target.value as DeviceType);
                addLog('HARDWARE', `Switched viewport frame to ${e.target.value}`, 'info');
              }}
              className="w-full bg-slate-800 border border-slate-700 text-white rounded-xl px-2.5 py-2 text-xs focus:ring-2 focus:ring-blue-500 font-medium"
            >
              <option value="iphone15">iPhone 15 Pro (iOS 18)</option>
              <option value="galaxyS24">Galaxy S24 Ultra (One UI)</option>
              <option value="pixel8">Google Pixel 8 Pro</option>
              <option value="ipadMini">iPad Mini Tablet</option>
            </select>
          </div>

          {/* Orientation */}
          <div className="space-y-1">
            <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Orientation</label>
            <button
              onClick={() => {
                const next = orientation === 'portrait' ? 'landscape' : 'portrait';
                setOrientation(next);
                addLog('SENSOR', `Device gyro rotated to ${next}`, 'info');
              }}
              className="w-full bg-slate-800 hover:bg-slate-750 border border-slate-700 text-white rounded-xl px-2.5 py-2 text-xs flex items-center justify-between font-medium cursor-pointer"
            >
              <span className="capitalize">{orientation}</span>
              <RotateCw className="w-3.5 h-3.5 text-blue-400" />
            </button>
          </div>

          {/* Network Condition */}
          <div className="space-y-1">
            <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Network Speed</label>
            <select
              value={networkSpeed}
              onChange={(e) => {
                const val = e.target.value as NetworkSpeed;
                setNetworkSpeed(val);
                addLog('NETWORK', `Throttling set to: ${val.toUpperCase()}`, val === 'offline' ? 'warn' : 'net');
              }}
              className="w-full bg-slate-800 border border-slate-700 text-white rounded-xl px-2.5 py-2 text-xs focus:ring-2 focus:ring-blue-500 font-medium"
            >
              <option value="5g">Ultra 5G (High-Res Video)</option>
              <option value="4g">4G LTE (1080p)</option>
              <option value="3g">3G (Throttled 720p)</option>
              <option value="offline">Offline Mode (Cached Only)</option>
            </select>
          </div>

          {/* Battery State */}
          <div className="space-y-1">
            <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Battery ({batteryLevel}%)</label>
            <div className="flex items-center gap-2 bg-slate-800 border border-slate-700 rounded-xl px-2.5 py-1.5">
              <input
                type="range"
                min={10}
                max={100}
                value={batteryLevel}
                onChange={(e) => setBatteryLevel(Number(e.target.value))}
                className="w-full accent-blue-500 cursor-pointer h-1.5"
              />
              <button
                onClick={() => {
                  setIsCharging(!isCharging);
                  addLog('POWER', isCharging ? 'Charger disconnected' : 'Charger plugged in (Fast Charging)', 'info');
                }}
                className="text-slate-400 hover:text-amber-400 cursor-pointer"
                title="Toggle Charger"
              >
                <Zap className={`w-3.5 h-3.5 ${isCharging ? 'text-amber-400 fill-current' : ''}`} />
              </button>
            </div>
          </div>

          {/* Color Mode */}
          <div className="space-y-1">
            <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">OS Theme</label>
            <button
              onClick={() => {
                setIsDarkMode(!isDarkMode);
                addLog('THEME', `Switched app theme to ${!isDarkMode ? 'Dark' : 'Light'} Mode`, 'info');
              }}
              className="w-full bg-slate-800 hover:bg-slate-750 border border-slate-700 text-white rounded-xl px-2.5 py-2 text-xs flex items-center justify-between font-medium cursor-pointer"
            >
              <span>{isDarkMode ? 'Dark Mode' : 'Light Mode'}</span>
              {isDarkMode ? <Moon className="w-3.5 h-3.5 text-blue-400" /> : <Sun className="w-3.5 h-3.5 text-amber-400" />}
            </button>
          </div>

          {/* DevTools Drawer Toggle */}
          <div className="space-y-1">
            <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Telemetry HUD</label>
            <button
              onClick={() => setShowDevTools(!showDevTools)}
              className={`w-full border rounded-xl px-2.5 py-2 text-xs flex items-center justify-between font-medium cursor-pointer transition-colors ${
                showDevTools
                  ? 'bg-blue-600/20 border-blue-500/40 text-blue-300'
                  : 'bg-slate-800 border-slate-700 text-slate-300'
              }`}
            >
              <span>{showDevTools ? 'DevTools Active' : 'DevTools Hidden'}</span>
              <Terminal className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Testing Studio (Phone on Left, Testing Controls / Inspections on Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Mobile Device Viewport Area */}
        <div className="lg:col-span-7 flex flex-col items-center justify-center p-4 sm:p-8 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 rounded-3xl border border-slate-800 shadow-2xl relative overflow-hidden min-h-[760px]">
          {/* Subtle Background Glow */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.08),transparent_70%)] pointer-events-none" />

          {/* Physical Phone Shell */}
          <div
            style={{
              width: dims.width,
              height: dims.height,
              maxWidth: '100%',
            }}
            onClick={handleScreenClick}
            className={`relative bg-slate-950 ${dims.rounded} border-[8px] sm:border-[10px] ${
              device === 'iphone15'
                ? 'border-slate-700 shadow-[0_0_50px_rgba(0,0,0,0.8),inset_0_0_12px_rgba(255,255,255,0.1)]'
                : 'border-slate-800 shadow-2xl'
            } flex flex-col overflow-hidden select-none transition-all duration-500`}
          >
            {/* Touch Ripple Effect Indicator */}
            {touchPoint && (
              <div
                style={{ left: touchPoint.x, top: touchPoint.y }}
                className="absolute w-8 h-8 -ml-4 -mt-4 rounded-full bg-blue-400/40 pointer-events-none animate-ping z-50"
              />
            )}

            {/* Top Phone Hardware (Dynamic Island / Camera Punch Hole) */}
            <div className="absolute top-2 left-0 right-0 z-40 flex items-center justify-center pointer-events-none">
              {device === 'iphone15' ? (
                <div
                  onClick={(e) => {
                    e.stopPropagation();
                    setExpandedDynamicIsland(!expandedDynamicIsland);
                  }}
                  className={`bg-black rounded-full pointer-events-auto cursor-pointer transition-all duration-300 flex items-center justify-between px-3 text-white ${
                    expandedDynamicIsland
                      ? 'w-64 h-11 shadow-lg ring-1 ring-white/20'
                      : isPlayingVideo
                      ? 'w-36 h-7 ring-1 ring-white/10'
                      : 'w-24 h-6'
                  }`}
                >
                  {expandedDynamicIsland ? (
                    <div className="flex items-center justify-between w-full text-[10px]">
                      <div className="flex items-center gap-2 truncate">
                        <div className="w-5 h-5 rounded bg-red-600 flex items-center justify-center text-white">
                          <Play className="w-3 h-3 fill-current" />
                        </div>
                        <div className="truncate">
                          <div className="font-bold truncate">{selectedLesson.title}</div>
                          <div className="text-slate-400 text-[9px]">{selectedCourse.category}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <div className="w-1.5 h-3 bg-emerald-400 rounded-full animate-pulse" />
                        <div className="w-1.5 h-4 bg-emerald-400 rounded-full animate-bounce" />
                        <div className="w-1.5 h-2 bg-emerald-400 rounded-full animate-pulse" />
                      </div>
                    </div>
                  ) : isPlayingVideo ? (
                    <div className="flex items-center justify-between w-full text-[9px]">
                      <span className="text-amber-400 font-bold flex items-center gap-1">
                        <Play className="w-2.5 h-2.5 fill-current text-red-500" />
                        <span>VidyaMarg</span>
                      </span>
                      <div className="flex items-center gap-0.5">
                        <span className="w-1 h-2.5 bg-emerald-400 rounded-full animate-pulse" />
                        <span className="w-1 h-3.5 bg-emerald-400 rounded-full animate-bounce" />
                        <span className="w-1 h-2 bg-emerald-400 rounded-full animate-pulse" />
                      </div>
                    </div>
                  ) : (
                    <div className="w-full flex items-center justify-center">
                      <div className="w-2.5 h-2.5 rounded-full bg-slate-900 border border-slate-800" />
                    </div>
                  )}
                </div>
              ) : (
                <div className="w-3.5 h-3.5 rounded-full bg-black border border-slate-800" />
              )}
            </div>

            {/* Mobile OS Status Bar */}
            <div className="pt-2 px-6 pb-1 flex items-center justify-between text-[11px] font-bold z-30 shrink-0 select-none bg-transparent">
              <span className={isDarkMode ? 'text-white' : 'text-slate-900'}>
                9:41
              </span>
              <div className="flex items-center gap-1.5 text-[10px]">
                {networkSpeed === 'offline' ? (
                  <WifiOff className="w-3 h-3 text-red-400" />
                ) : (
                  <span className="flex items-center gap-0.5">
                    <span className="text-[9px] font-extrabold uppercase text-blue-400">{networkSpeed}</span>
                    <Wifi className={`w-3 h-3 ${isDarkMode ? 'text-white' : 'text-slate-900'}`} />
                  </span>
                )}
                <div className="flex items-center gap-0.5">
                  <span className={`text-[9px] ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>{batteryLevel}%</span>
                  {batteryLevel < 20 ? (
                    <BatteryLow className="w-3.5 h-3.5 text-red-500" />
                  ) : isCharging ? (
                    <BatteryCharging className="w-3.5 h-3.5 text-amber-400" />
                  ) : (
                    <Battery className={`w-3.5 h-3.5 ${isDarkMode ? 'text-white' : 'text-slate-900'}`} />
                  )}
                </div>
              </div>
            </div>

            {/* Simulated In-App Push Notification Dropdown Banner */}
            <AnimatePresence>
              {activeBannerNotification && (
                <motion.div
                  initial={{ opacity: 0, y: -40, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -40, scale: 0.95 }}
                  onClick={() => {
                    if (activeBannerNotification.actionTab) {
                      setMobileTab(activeBannerNotification.actionTab);
                      addLog('USER_ACTION', `Tapped push notification -> Navigated to ${activeBannerNotification.actionTab}`, 'info');
                    }
                    setActiveBannerNotification(null);
                  }}
                  className="absolute top-10 left-3 right-3 z-50 bg-slate-900/95 backdrop-blur-md border border-amber-500/40 p-3 rounded-2xl shadow-2xl flex items-start justify-between gap-2.5 cursor-pointer text-white"
                >
                  <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0 border border-amber-500/30">
                    {activeBannerNotification.category === 'live' ? (
                      <Radio className="w-4 h-4 text-red-400 animate-pulse" />
                    ) : (
                      <Award className="w-4 h-4 text-amber-400" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h5 className="text-[11px] font-bold text-amber-300 truncate">
                        {activeBannerNotification.title}
                      </h5>
                      <span className="text-[9px] text-slate-400">now</span>
                    </div>
                    <p className="text-[10px] text-slate-200 line-clamp-2 mt-0.5 leading-snug">
                      {activeBannerNotification.body}
                    </p>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveBannerNotification(null);
                    }}
                    className="text-slate-400 hover:text-white p-0.5"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Screen Content Body (Scrollable App View) */}
            <div
              className={`flex-1 flex flex-col overflow-y-auto ${
                isDarkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'
              }`}
            >
              {/* TAB 1: COURSES & VIDEO PLAYER */}
              {mobileTab === 'courses' && (
                <div className="flex-1 flex flex-col p-3 space-y-3 pb-16">
                  {/* Top Mobile Bar */}
                  <div className="flex items-center justify-between pt-1">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center text-white font-black text-xs">
                        G
                      </div>
                      <div>
                        <h3 className="text-xs font-black tracking-tight leading-tight">Gainstars Mobile</h3>
                        <span className="text-[9px] text-amber-400 font-semibold font-serif">विद्यामार्ग (VidyaMarg)</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => dispatchPushNotification('quiz')}
                        className="p-1.5 rounded-full bg-slate-800 text-slate-300 hover:text-white relative"
                      >
                        <Bell className="w-3.5 h-3.5" />
                        <span className="absolute top-0 right-0 w-2 h-2 rounded-full bg-red-500" />
                      </button>
                    </div>
                  </div>

                  {/* Active Playing Video Header Card */}
                  <div className="rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 shadow-md">
                    {/* Simulated High-Res Video Screen */}
                    <div className="relative aspect-video bg-black flex items-center justify-center group overflow-hidden">
                      <img
                        src={
                          selectedLesson.thumbnail ||
                          (selectedLesson.youtubeId
                            ? `https://img.youtube.com/vi/${selectedLesson.youtubeId}/hqdefault.jpg`
                            : selectedCourse.thumbnail)
                        }
                        alt={selectedLesson.title}
                        className="w-full h-full object-cover opacity-85"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

                      {/* Video Player Controls Overlay */}
                      <button
                        onClick={() => {
                          const next = !isPlayingVideo;
                          setIsPlayingVideo(next);
                          addLog('VIDEO', next ? `Started playing ${selectedLesson.title}` : 'Paused video', 'info');
                        }}
                        className="absolute w-11 h-11 rounded-full bg-red-600 text-white flex items-center justify-center shadow-xl hover:scale-110 transition-transform cursor-pointer"
                      >
                        {isPlayingVideo ? (
                          <Pause className="w-5 h-5 fill-current" />
                        ) : (
                          <Play className="w-5 h-5 fill-current translate-x-0.5" />
                        )}
                      </button>

                      {/* Top Bar on video */}
                      <div className="absolute top-2 left-2 right-2 flex items-center justify-between text-white text-[10px]">
                        <span className="px-2 py-0.5 rounded-full bg-slate-950/80 backdrop-blur-md font-bold border border-white/20">
                          {selectedCourse.category}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => setIsMuted(!isMuted)}
                            className="p-1 rounded bg-black/60 hover:bg-black/90"
                          >
                            {isMuted ? <VolumeX className="w-3 h-3 text-red-400" /> : <Volume2 className="w-3 h-3" />}
                          </button>
                          <span className="font-mono text-[9px] bg-red-600 px-1.5 py-0.2 rounded font-bold">
                            4K
                          </span>
                        </div>
                      </div>

                      {/* Scrubber Bar */}
                      <div className="absolute bottom-2 left-2 right-2 flex items-center gap-2 text-[9px] text-white font-mono">
                        <span>08:14</span>
                        <div className="flex-1 h-1 bg-slate-700/80 rounded-full overflow-hidden">
                          <div className="h-full bg-red-500 rounded-full" style={{ width: `${videoProgress}%` }} />
                        </div>
                        <span>{selectedLesson.duration}</span>
                      </div>
                    </div>

                    {/* Lesson Title & Quick Download */}
                    <div className="p-3 space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h4 className="text-xs font-bold leading-tight line-clamp-1">
                            {selectedLesson.title}
                          </h4>
                          <p className="text-[10px] text-slate-400 mt-0.5">
                            Instructor: {selectedCourse.instructor.name}
                          </p>
                        </div>
                        <button
                          onClick={() => handleDownloadLesson(selectedLesson.id)}
                          disabled={downloadingLessonId === selectedLesson.id}
                          className={`p-1.5 rounded-xl border text-[10px] flex items-center gap-1 font-semibold transition-colors cursor-pointer shrink-0 ${
                            downloadedLessonIds.includes(selectedLesson.id)
                              ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                              : downloadingLessonId === selectedLesson.id
                              ? 'bg-blue-500/20 text-blue-300 border-blue-500/40'
                              : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
                          }`}
                        >
                          {downloadedLessonIds.includes(selectedLesson.id) ? (
                            <>
                              <Check className="w-3 h-3 text-emerald-400" />
                              <span>Cached</span>
                            </>
                          ) : downloadingLessonId === selectedLesson.id ? (
                            <>
                              <div className="w-3 h-3 rounded-full border border-blue-400 border-t-transparent animate-spin" />
                              <span>{downloadProgress}%</span>
                            </>
                          ) : (
                            <>
                              <Download className="w-3 h-3" />
                              <span>Offline</span>
                            </>
                          )}
                        </button>
                      </div>

                      {/* Chapters pill scroll */}
                      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-[9px] scrollbar-none">
                        {selectedLesson.chapters?.map((ch, idx) => (
                          <button
                            key={ch.id}
                            onClick={() => {
                              setVideoProgress((idx + 1) * 25);
                              addLog('SEEK', `Jumped to chapter: ${ch.title} (${ch.timestamp})`, 'info');
                            }}
                            className="px-2 py-0.5 rounded-lg bg-slate-800 text-slate-300 border border-slate-700 hover:border-amber-400 hover:text-white shrink-0 whitespace-nowrap font-medium"
                          >
                            ⏱️ {ch.timestamp} {ch.title}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Search & Category Chips */}
                  <div className="space-y-2">
                    <div className="relative">
                      <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
                      <input
                        type="text"
                        placeholder="Search courses, DSA, React..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-8 pr-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-hidden focus:border-blue-500"
                      />
                    </div>

                    <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none text-[10px]">
                      {['All', 'Mobile App Dev', 'PHP & Web', 'Git & DevOps', 'Data Structures & Algorithms'].map((cat) => (
                        <button
                          key={cat}
                          onClick={() => setCategoryFilter(cat)}
                          className={`px-2.5 py-1 rounded-full whitespace-nowrap font-semibold shrink-0 transition-colors ${
                            categoryFilter === cat
                              ? 'bg-blue-600 text-white shadow-xs'
                              : 'bg-slate-800 text-slate-400 hover:text-white'
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Course Cards List */}
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between text-[11px] text-slate-400">
                      <span className="font-bold text-slate-300">Curated Masterclasses</span>
                      <span>{filteredCourses.length} series</span>
                    </div>

                    {filteredCourses.map((course) => (
                      <div
                        key={course.id}
                        onClick={() => {
                          setSelectedCourse(course);
                          if (course.lessons[0]) setSelectedLesson(course.lessons[0]);
                          addLog('NAV', `Opened mobile course curriculum: ${course.title}`, 'info');
                        }}
                        className={`p-2.5 rounded-2xl border transition-all cursor-pointer flex gap-3 ${
                          selectedCourse.id === course.id
                            ? 'bg-blue-950/40 border-blue-500/50 shadow-md'
                            : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
                        }`}
                      >
                        <div className="relative w-20 h-14 rounded-xl overflow-hidden bg-slate-950 shrink-0 border border-slate-700">
                          <img
                            src={course.thumbnail}
                            alt={course.title}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute top-1 left-1 px-1 py-0.2 rounded bg-amber-500 text-slate-950 font-extrabold text-[8px] uppercase">
                            {course.tier}
                          </div>
                        </div>

                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div>
                            <div className="text-[9px] text-blue-400 font-bold uppercase truncate">
                              {course.category}
                            </div>
                            <h5 className="text-xs font-bold truncate leading-tight mt-0.5">
                              {course.title}
                            </h5>
                          </div>
                          <div className="flex items-center justify-between text-[10px] text-slate-400">
                            <span className="font-mono">{course.lessons.length} Lessons</span>
                            <span className="text-amber-400 font-semibold flex items-center gap-0.5">
                              ★ {course.rating}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 2: LIVE BROADCAST CLASS */}
              {mobileTab === 'live' && (
                <div className="flex-1 flex flex-col p-3 space-y-3 pb-16">
                  {/* Live Stream Header */}
                  <div className="relative aspect-video rounded-2xl overflow-hidden bg-black border border-red-500/40 shadow-lg">
                    <img
                      src={selectedLiveClass.thumbnail}
                      alt={selectedLiveClass.title}
                      className="w-full h-full object-cover opacity-80"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/60" />

                    <div className="absolute top-2 left-2 flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded bg-red-600 text-white font-black text-[9px] uppercase tracking-wider animate-pulse flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
                        LIVE
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-black/70 text-slate-300 text-[9px] font-mono">
                        👥 {selectedLiveClass.attendeesCount} watching
                      </span>
                    </div>

                    <div className="absolute bottom-2 left-2 right-2 flex items-end justify-between">
                      <div>
                        <div className="text-[10px] font-bold text-amber-300">{selectedLiveClass.category}</div>
                        <h4 className="text-xs font-bold text-white leading-tight line-clamp-1">{selectedLiveClass.title}</h4>
                      </div>
                      <button
                        onClick={() => {
                          setIsHandRaised(!isHandRaised);
                          addLog('LIVE_CLASS', isHandRaised ? 'Lowered hand' : 'Raised hand in live classroom', 'info');
                        }}
                        className={`p-2 rounded-xl text-[10px] font-bold flex items-center gap-1 transition-all ${
                          isHandRaised
                            ? 'bg-amber-400 text-slate-950 shadow-lg scale-105'
                            : 'bg-slate-900/80 text-white border border-slate-700'
                        }`}
                      >
                        ✋ {isHandRaised ? 'Hand Raised' : 'Raise Hand'}
                      </button>
                    </div>
                  </div>

                  {/* Interactive Live Poll Card */}
                  <div className="p-3 rounded-2xl bg-gradient-to-r from-blue-950/60 to-purple-950/60 border border-blue-500/30 space-y-2">
                    <div className="flex items-center justify-between text-[10px]">
                      <span className="font-bold text-amber-300 flex items-center gap-1">
                        <Sparkles className="w-3 h-3 text-amber-400" />
                        LIVE INSTRUCTOR POLL
                      </span>
                      <span className="text-slate-400 font-mono">30s left</span>
                    </div>
                    <p className="text-xs font-semibold text-white leading-snug">
                      What is the time complexity of looking up a key in a Hash Map on average?
                    </p>
                    <div className="grid grid-cols-2 gap-2 text-[10px]">
                      {['A) O(1) Constant', 'B) O(log N)', 'C) O(N) Linear', 'D) O(N log N)'].map((opt, idx) => (
                        <button
                          key={opt}
                          onClick={() => {
                            setPollVoted(idx);
                            addLog('POLL', `Voted option "${opt}" in live poll`, 'success');
                          }}
                          className={`p-2 rounded-xl border text-left font-medium transition-all cursor-pointer ${
                            pollVoted === idx
                              ? 'bg-emerald-600 text-white border-emerald-400 font-bold shadow-md'
                              : 'bg-slate-900/80 border-slate-700 text-slate-300 hover:border-blue-400'
                          }`}
                        >
                          {opt} {pollVoted !== null && idx === 0 && ' (84% Votes)'}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Live Chat Stream */}
                  <div className="flex-1 bg-slate-900/80 border border-slate-800 rounded-2xl p-2.5 flex flex-col justify-between space-y-2 min-h-[180px]">
                    <div className="text-[10px] font-bold text-slate-400 border-b border-slate-800 pb-1 flex items-center justify-between">
                      <span>Live Q&amp;A Chat</span>
                      <span className="text-emerald-400 font-mono text-[9px]">● Connected</span>
                    </div>

                    <div className="space-y-1.5 overflow-y-auto max-h-36 pr-1 text-[11px]">
                      {liveChatMessages.map((msg) => (
                        <div key={msg.id} className="leading-tight">
                          <span
                            className={`font-bold ${
                              msg.isInstructor ? 'text-amber-400' : 'text-blue-400'
                            }`}
                          >
                            {msg.user}:{' '}
                          </span>
                          <span className="text-slate-200">{msg.text}</span>
                        </div>
                      ))}
                    </div>

                    {/* Chat Input */}
                    <div className="flex items-center gap-1.5 pt-1 border-t border-slate-800">
                      <input
                        type="text"
                        placeholder="Ask instructor a question..."
                        value={newChatMessage}
                        onChange={(e) => setNewChatMessage(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' && newChatMessage.trim()) {
                            setLiveChatMessages((prev) => [
                              ...prev,
                              { id: String(Date.now()), user: 'Alex Rivera', text: newChatMessage, time: 'Now' },
                            ]);
                            addLog('CHAT', `Sent question to live room: "${newChatMessage}"`, 'info');
                            setNewChatMessage('');
                          }
                        }}
                        className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-2.5 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-hidden"
                      />
                      <button
                        onClick={() => {
                          if (newChatMessage.trim()) {
                            setLiveChatMessages((prev) => [
                              ...prev,
                              { id: String(Date.now()), user: 'Alex Rivera', text: newChatMessage, time: 'Now' },
                            ]);
                            addLog('CHAT', `Sent question: "${newChatMessage}"`, 'info');
                            setNewChatMessage('');
                          }
                        }}
                        className="p-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl cursor-pointer"
                      >
                        <Send className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 3: VIDYAMARG AI ACHARYA */}
              {mobileTab === 'vidyamarg' && (
                <div className="flex-1 flex flex-col p-3 space-y-3 pb-16 justify-between">
                  <div className="space-y-3">
                    {/* VidyaMarg Header */}
                    <div className="p-3 rounded-2xl bg-gradient-to-r from-amber-950/70 via-slate-900 to-slate-950 border border-amber-500/40 space-y-1">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5">
                          <Sparkles className="w-4 h-4 text-amber-400" />
                          <h4 className="text-xs font-black text-amber-300 font-serif">VidyaMarg AI (विद्यामार्ग)</h4>
                        </div>
                        <span className="text-[9px] bg-amber-400 text-slate-950 font-black px-2 py-0.2 rounded-full font-sans uppercase">
                          ACHARYA
                        </span>
                      </div>
                      <p className="text-[10px] text-slate-300 leading-snug">
                        24/7 AI mentor for code explanation, personalized career roadmap, and interview drills.
                      </p>
                    </div>

                    {/* Quick Suggestion Chips */}
                    <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-[9px] scrollbar-none">
                      {[
                        'Plan my 30-day DSA roadmap',
                        'Explain Redux vs Context',
                        'How to prepare for Google interview?',
                      ].map((prompt) => (
                        <button
                          key={prompt}
                          onClick={() => {
                            setNewAiPrompt(prompt);
                            addLog('PROMPT', `Selected suggestion: "${prompt}"`, 'info');
                          }}
                          className="px-2.5 py-1 rounded-xl bg-slate-900 border border-slate-700 text-amber-300 hover:border-amber-400 shrink-0 whitespace-nowrap font-medium cursor-pointer"
                        >
                          💡 {prompt}
                        </button>
                      ))}
                    </div>

                    {/* AI Chat Messages */}
                    <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
                      {aiChatMessages.map((msg) => (
                        <div
                          key={msg.id}
                          className={`flex flex-col ${
                            msg.sender === 'user' ? 'items-end' : 'items-start'
                          }`}
                        >
                          <div
                            className={`p-3 rounded-2xl text-xs max-w-[88%] ${
                              msg.sender === 'user'
                                ? 'bg-blue-600 text-white rounded-br-none'
                                : 'bg-slate-900 border border-slate-800 text-slate-200 rounded-bl-none'
                            }`}
                          >
                            <p className="whitespace-pre-line leading-relaxed">{msg.text}</p>
                            {msg.code && (
                              <pre className="mt-2 p-2 bg-slate-950 rounded-xl text-[10px] font-mono text-emerald-300 overflow-x-auto border border-slate-800">
                                <code>{msg.code}</code>
                              </pre>
                            )}
                          </div>
                          <span className="text-[8px] text-slate-500 mt-0.5 px-1">{msg.time}</span>
                        </div>
                      ))}

                      {isAiTyping && (
                        <div className="flex items-center gap-1.5 p-3 rounded-2xl bg-slate-900 border border-slate-800 w-24">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-bounce" />
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-bounce [animation-delay:0.2s]" />
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-bounce [animation-delay:0.4s]" />
                        </div>
                      )}
                    </div>
                  </div>

                  {/* AI Message Input Bar */}
                  <div className="flex items-center gap-1.5 bg-slate-900 border border-slate-800 rounded-2xl p-1.5">
                    <input
                      type="text"
                      placeholder="Ask VidyaMarg AI anything..."
                      value={newAiPrompt}
                      onChange={(e) => setNewAiPrompt(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleSendAiPrompt()}
                      className="flex-1 bg-transparent px-2 text-xs text-white placeholder-slate-500 focus:outline-hidden"
                    />
                    <button
                      onClick={handleSendAiPrompt}
                      disabled={!newAiPrompt.trim()}
                      className="p-2 bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-xl font-bold transition-all disabled:opacity-40 cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}

              {/* TAB 4: MOBILE CODE STUDIO */}
              {mobileTab === 'code' && (
                <div className="flex-1 flex flex-col p-3 space-y-2.5 pb-16 justify-between">
                  <div className="space-y-2">
                    {/* Language & Actions Bar */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        {(['typescript', 'python', 'sql'] as const).map((lang) => (
                          <button
                            key={lang}
                            onClick={() => {
                              setMobileCodeLang(lang);
                              if (lang === 'python') {
                                setMobileCode(`def fibonacci(n):\n    if n <= 1: return n\n    return fibonacci(n-1) + fibonacci(n-2)\n\nprint("Fibonacci(10):", fibonacci(10))`);
                              } else if (lang === 'sql') {
                                setMobileCode(`SELECT id, title, rating \nFROM courses \nWHERE tier = 'gold' \nORDER BY rating DESC;`);
                              } else {
                                setMobileCode(`function calculateXP(stars: number): number {\n  return stars * 100;\n}\nconsole.log("Calculated XP:", calculateXP(12));`);
                              }
                              addLog('CODE', `Switched language to ${lang}`, 'info');
                            }}
                            className={`px-2 py-0.5 rounded-lg text-[10px] font-bold uppercase transition-colors ${
                              mobileCodeLang === lang
                                ? 'bg-blue-600 text-white'
                                : 'bg-slate-800 text-slate-400 hover:text-white'
                            }`}
                          >
                            {lang}
                          </button>
                        ))}
                      </div>

                      <button
                        onClick={handleRunMobileCode}
                        disabled={isRunningCode}
                        className="px-3 py-1 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 shadow-md transition-all cursor-pointer disabled:opacity-50"
                      >
                        {isRunningCode ? (
                          <div className="w-3 h-3 rounded-full border-2 border-white border-t-transparent animate-spin" />
                        ) : (
                          <Play className="w-3 h-3 fill-current" />
                        )}
                        <span>Run Code</span>
                      </button>
                    </div>

                    {/* Mobile Code Editor */}
                    <div className="relative rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden">
                      <textarea
                        value={mobileCode}
                        onChange={(e) => setMobileCode(e.target.value)}
                        rows={7}
                        className="w-full bg-transparent p-3 font-mono text-[11px] text-emerald-300 focus:outline-hidden resize-none leading-relaxed"
                        spellCheck={false}
                      />
                    </div>

                    {/* Mobile Quick-Key Accessory Keyboard Strip */}
                    <div className="flex items-center gap-1 overflow-x-auto pb-1 text-[10px] font-mono scrollbar-none">
                      {['{', '}', '(', ')', '=>', 'const', 'return', ';', 'console.log', 'def', 'print'].map((sym) => (
                        <button
                          key={sym}
                          onClick={() => {
                            setMobileCode((prev) => prev + (sym.length === 1 ? sym : ` ${sym} `));
                            addLog('KEYPAD', `Appended '${sym}'`, 'info');
                          }}
                          className="px-2 py-1 rounded-lg bg-slate-800 border border-slate-700 text-slate-200 hover:border-blue-400 font-bold shrink-0 cursor-pointer"
                        >
                          {sym}
                        </button>
                      ))}
                    </div>

                    {/* Mobile Output Console */}
                    <div className="p-2.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                      <div className="flex items-center justify-between text-[10px] text-slate-500 font-mono">
                        <span>TERMINAL OUTPUT</span>
                        <span className="text-emerald-400">Exit: 0</span>
                      </div>
                      <pre className="font-mono text-[10px] text-slate-300 whitespace-pre-wrap leading-relaxed max-h-24 overflow-y-auto">
                        {mobileConsoleOutput}
                      </pre>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 5: STUDENT PROFILE & CERTIFICATES */}
              {mobileTab === 'profile' && (
                <div className="flex-1 flex flex-col p-3 space-y-3 pb-16">
                  {/* Digital Student Pass Card */}
                  <div className="p-3.5 rounded-2xl bg-gradient-to-r from-blue-900 via-indigo-900 to-purple-900 border border-blue-400/40 text-white space-y-2 shadow-xl">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-10 h-10 rounded-full border-2 border-amber-400 overflow-hidden bg-slate-900">
                          <img
                            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80"
                            alt="Student Avatar"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div>
                          <h4 className="text-xs font-bold leading-tight">Alex Rivera</h4>
                          <span className="text-[10px] text-amber-300 font-mono">ID: GS-2026-8942</span>
                        </div>
                      </div>
                      <span className="px-2 py-0.5 rounded-full bg-amber-400 text-slate-950 font-black text-[9px] uppercase">
                        GOLD STAR
                      </span>
                    </div>

                    {/* Streak & XP Stats */}
                    <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/15 text-center text-[10px]">
                      <div>
                        <div className="font-bold text-amber-300 flex items-center justify-center gap-0.5">
                          <Flame className="w-3 h-3 fill-current text-amber-400" />
                          14 Days
                        </div>
                        <div className="text-[9px] text-slate-300">Streak</div>
                      </div>
                      <div>
                        <div className="font-bold text-white">1,450 XP</div>
                        <div className="text-[9px] text-slate-300">Total Points</div>
                      </div>
                      <div>
                        <div className="font-bold text-emerald-300">4 Badges</div>
                        <div className="text-[9px] text-slate-300">Certificates</div>
                      </div>
                    </div>
                  </div>

                  {/* Offline Cached Library Section */}
                  <div className="p-3 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-white flex items-center gap-1.5">
                        <HardDrive className="w-3.5 h-3.5 text-blue-400" />
                        Offline Cached Lessons
                      </span>
                      <span className="text-[10px] text-emerald-400 font-mono">{downloadedLessonIds.length} Saved (56.8 MB)</span>
                    </div>

                    <div className="space-y-1.5 text-[10px]">
                      {downloadedLessonIds.map((id) => (
                        <div key={id} className="p-2 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                          <div className="flex items-center gap-2 truncate">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                            <span className="truncate font-medium text-slate-200">
                              {id === 'mob-1' ? 'Mobile App Architecture & Tooling' : 'PHP Backend REST Services'}
                            </span>
                          </div>
                          <button
                            onClick={() => handleDownloadLesson(id)}
                            className="text-red-400 hover:text-red-300 font-bold px-1.5 py-0.5"
                          >
                            Delete
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Verified Digital Credentials */}
                  <div className="p-3 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-white flex items-center gap-1.5">
                        <Award className="w-3.5 h-3.5 text-amber-400" />
                        Verified Digital Certificate
                      </span>
                      <QrCode className="w-4 h-4 text-slate-400" />
                    </div>
                    <div className="p-2.5 rounded-xl bg-slate-950 border border-amber-500/30 flex items-center justify-between">
                      <div>
                        <div className="text-[11px] font-bold text-amber-300">Mobile Development Star Master</div>
                        <div className="text-[9px] text-slate-400 font-mono">Issued by Gainstars &bull; Grade: A+</div>
                      </div>
                      <button
                        onClick={() => alert('Opening High-Resolution Verifiable Certificate PDF...')}
                        className="px-2.5 py-1 bg-amber-500 text-slate-950 rounded-lg text-[10px] font-bold"
                      >
                        View
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Mobile Bottom Dock Navigation (Fixed on Screen) */}
            <div
              className={`absolute bottom-0 left-0 right-0 z-30 px-2 py-1.5 border-t flex items-center justify-around text-[9px] font-semibold backdrop-blur-md select-none ${
                isDarkMode ? 'bg-slate-950/95 border-slate-800 text-slate-400' : 'bg-white/95 border-slate-200 text-slate-600'
              }`}
            >
              <button
                onClick={() => {
                  setMobileTab('courses');
                  addLog('TAB', 'Switched to Courses Tab', 'info');
                }}
                className={`flex flex-col items-center gap-0.5 py-1 px-2 rounded-xl transition-all cursor-pointer ${
                  mobileTab === 'courses' ? 'text-blue-500 font-bold scale-105' : 'hover:text-white'
                }`}
              >
                <BookOpen className="w-4 h-4" />
                <span>Courses</span>
              </button>

              <button
                onClick={() => {
                  setMobileTab('live');
                  addLog('TAB', 'Switched to Live Broadcast Tab', 'info');
                }}
                className={`flex flex-col items-center gap-0.5 py-1 px-2 rounded-xl transition-all cursor-pointer relative ${
                  mobileTab === 'live' ? 'text-red-500 font-bold scale-105' : 'hover:text-white'
                }`}
              >
                <span className="absolute top-1 right-2 w-1.5 h-1.5 rounded-full bg-red-500 animate-ping" />
                <Radio className="w-4 h-4" />
                <span>Live</span>
              </button>

              <button
                onClick={() => {
                  setMobileTab('vidyamarg');
                  addLog('TAB', 'Switched to VidyaMarg AI Tab', 'info');
                }}
                className={`flex flex-col items-center gap-0.5 py-1 px-2 rounded-xl transition-all cursor-pointer ${
                  mobileTab === 'vidyamarg' ? 'text-amber-400 font-bold scale-105' : 'hover:text-white'
                }`}
              >
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>VidyaMarg</span>
              </button>

              <button
                onClick={() => {
                  setMobileTab('code');
                  addLog('TAB', 'Switched to Mobile Code Sandbox', 'info');
                }}
                className={`flex flex-col items-center gap-0.5 py-1 px-2 rounded-xl transition-all cursor-pointer ${
                  mobileTab === 'code' ? 'text-blue-500 font-bold scale-105' : 'hover:text-white'
                }`}
              >
                <Code2 className="w-4 h-4" />
                <span>Code</span>
              </button>

              <button
                onClick={() => {
                  setMobileTab('profile');
                  addLog('TAB', 'Switched to Student Profile', 'info');
                }}
                className={`flex flex-col items-center gap-0.5 py-1 px-2 rounded-xl transition-all cursor-pointer ${
                  mobileTab === 'profile' ? 'text-purple-400 font-bold scale-105' : 'hover:text-white'
                }`}
              >
                <User className="w-4 h-4" />
                <span>Profile</span>
              </button>
            </div>

            {/* iOS Home Indicator Bar */}
            <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-28 h-1 bg-slate-600/70 rounded-full z-40 pointer-events-none" />
          </div>
        </div>

        {/* Right Side: Testing Inspector, Push Notification Dispatcher & Dev Console */}
        <div className="lg:col-span-5 space-y-4">
          {/* Push Notification Testing Station */}
          <div className="p-5 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl space-y-3.5">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Bell className="w-4 h-4 text-amber-400" />
                Mobile Push Notification Tester
              </h3>
              <span className="text-[10px] text-slate-400 font-mono">FCM Engine v2.4</span>
            </div>
            <p className="text-xs text-slate-400">
              Trigger background push notifications directly to the simulated mobile device to verify lockscreen banners and deep link actions.
            </p>

            <div className="grid grid-cols-2 gap-2.5 text-xs">
              <button
                onClick={() => dispatchPushNotification('live')}
                className="p-3 rounded-2xl bg-red-950/40 border border-red-500/40 hover:bg-red-900/40 text-left transition-all cursor-pointer"
              >
                <div className="flex items-center gap-1.5 font-bold text-red-300">
                  <Radio className="w-3.5 h-3.5 text-red-400" />
                  Live Broadcast Alert
                </div>
                <div className="text-[10px] text-slate-400 mt-1">Deep links directly to the live classroom.</div>
              </button>

              <button
                onClick={() => dispatchPushNotification('badge')}
                className="p-3 rounded-2xl bg-amber-950/40 border border-amber-500/40 hover:bg-amber-900/40 text-left transition-all cursor-pointer"
              >
                <div className="flex items-center gap-1.5 font-bold text-amber-300">
                  <Award className="w-3.5 h-3.5 text-amber-400" />
                  Badge Unlock Alert
                </div>
                <div className="text-[10px] text-slate-400 mt-1">Deep links to digital certificates.</div>
              </button>

              <button
                onClick={() => dispatchPushNotification('quiz')}
                className="p-3 rounded-2xl bg-blue-950/40 border border-blue-500/40 hover:bg-blue-900/40 text-left transition-all cursor-pointer"
              >
                <div className="flex items-center gap-1.5 font-bold text-blue-300">
                  <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                  Daily Quiz Challenge
                </div>
                <div className="text-[10px] text-slate-400 mt-1">Triggers daily practice reminder.</div>
              </button>

              <button
                onClick={() => dispatchPushNotification('reminder')}
                className="p-3 rounded-2xl bg-purple-950/40 border border-purple-500/40 hover:bg-purple-900/40 text-left transition-all cursor-pointer"
              >
                <div className="flex items-center gap-1.5 font-bold text-purple-300">
                  <Clock className="w-3.5 h-3.5 text-purple-400" />
                  Streak Saver Alert
                </div>
                <div className="text-[10px] text-slate-400 mt-1">Reminds user of 14-day study streak.</div>
              </button>
            </div>
          </div>

          {/* Sensor & Native Device Permissions Inspector */}
          <div className="p-5 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl space-y-3.5">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Sliders className="w-4 h-4 text-blue-400" />
              Native Device Sensor &amp; API Tests
            </h3>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <button
                onClick={() => addLog('CAMERA', 'Simulated Camera QR Scanner: Recognized GS-CERT-94182', 'success')}
                className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 flex items-center gap-2 cursor-pointer"
              >
                <Camera className="w-4 h-4 text-blue-400" />
                <span>Test Camera Scan</span>
              </button>

              <button
                onClick={() => addLog('GPS', 'Location GPS fetched: New Delhi (28.6139° N, 77.2090° E)', 'success')}
                className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 flex items-center gap-2 cursor-pointer"
              >
                <MapPin className="w-4 h-4 text-emerald-400" />
                <span>Test Geolocation</span>
              </button>

              <button
                onClick={() => addLog('AUDIO', 'Microphone stream active: 48kHz Stereo Noise Suppressed', 'success')}
                className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 flex items-center gap-2 cursor-pointer"
              >
                <Mic className="w-4 h-4 text-purple-400" />
                <span>Test Microphone</span>
              </button>

              <button
                onClick={() => addLog('HAPTIC', 'Vibration motor triggered: HapticFeedback.ImpactMedium', 'info')}
                className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 flex items-center gap-2 cursor-pointer"
              >
                <Zap className="w-4 h-4 text-amber-400" />
                <span>Test Haptic Vibe</span>
              </button>
            </div>
          </div>

          {/* DevTools / Telemetry Live Console */}
          {showDevTools && (
            <div className="p-4 rounded-3xl bg-slate-950 border border-slate-800 shadow-xl space-y-2">
              <div className="flex items-center justify-between pb-2 border-b border-slate-800 text-xs">
                <div className="flex items-center gap-2">
                  <Terminal className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="font-bold text-white font-mono">HERMES RUNTIME LOGS</span>
                </div>
                <button
                  onClick={() => setTelemetryLogs([])}
                  className="text-slate-400 hover:text-white text-[10px] font-mono cursor-pointer"
                >
                  Clear Logs
                </button>
              </div>

              <div className="space-y-1.5 font-mono text-[11px] max-h-56 overflow-y-auto pr-1">
                {telemetryLogs.map((log, idx) => (
                  <div key={idx} className="flex items-start gap-2 leading-tight">
                    <span className="text-slate-500 text-[10px] shrink-0">{log.time}</span>
                    <span
                      className={`text-[9px] font-bold px-1.5 py-0.2 rounded shrink-0 uppercase ${
                        log.level === 'success'
                          ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/30'
                          : log.level === 'warn'
                          ? 'bg-amber-950 text-amber-300 border border-amber-500/30'
                          : log.level === 'net'
                          ? 'bg-blue-950 text-blue-300 border border-blue-500/30'
                          : 'bg-slate-800 text-slate-300'
                      }`}
                    >
                      {log.tag}
                    </span>
                    <span className="text-slate-300 break-all">{log.message}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
