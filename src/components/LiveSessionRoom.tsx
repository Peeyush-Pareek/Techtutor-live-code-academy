import React, { useState, useEffect, useRef } from 'react';
import {
  Video,
  VideoOff,
  Mic,
  MicOff,
  Monitor,
  PhoneOff,
  Play,
  Terminal,
  FileCode,
  Edit3,
  Bot,
  Send,
  MessageSquare,
  Sparkles,
  Download,
  RotateCcw,
  CheckCircle2,
  Clock,
  Radio,
  Eraser,
  PenTool,
  ArrowLeft,
  Share2
} from 'lucide-react';
import { BookingSession, ChatMessage } from '../types';

interface LiveSessionRoomProps {
  session: BookingSession;
  onLeaveSession?: () => void;
  onLeaveRoom?: () => void;
  userRole?: 'student' | 'tutor' | 'parent';
}

export const LiveSessionRoom: React.FC<LiveSessionRoomProps> = ({
  session,
  onLeaveSession,
  onLeaveRoom,
  userRole = 'student',
}) => {
  const handleLeave = onLeaveSession || onLeaveRoom || (() => {});

  // Video & Audio States
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [isMicOn, setIsMicOn] = useState(true);
  const [isScreenSharing, setIsScreenSharing] = useState(false);
  const [isRecording, setIsRecording] = useState(true);
  const [recordingSeconds, setRecordingSeconds] = useState(2535); // 00:42:15

  // Active View Mode
  const [viewMode, setViewMode] = useState<'code' | 'whiteboard'>('code');

  // Multi-File Collaborative Code Editor States
  const [activeFile, setActiveFile] = useState<'shared_editor.py' | 'main.ts' | 'styles.css'>('shared_editor.py');
  const [files, setFiles] = useState({
    'shared_editor.py': `# Python & Full-Stack 1-on-1 Code Session
# Live pairing with ${session.tutorName}

def calculate_fibonacci_memo(n: int, memo={}) -> int:
    if n in memo:
        return memo[n]
    if n <= 1:
        return n
    memo[n] = calculate_fibonacci_memo(n - 1, memo) + calculate_fibonacci_memo(n - 2, memo)
    return memo[n]

# Test cases
print("Fibonacci(10) =", calculate_fibonacci_memo(10))
print("Fibonacci(30) =", calculate_fibonacci_memo(30))
`,
    'main.ts': `// TypeScript Live Collaboration
interface TutorSession {
  topic: string;
  durationMinutes: number;
  status: 'active' | 'completed';
}

const currentRoom: TutorSession = {
  topic: "${session.topic}",
  durationMinutes: 60,
  status: 'active'
};

console.log("Active Live Room Initialized:", currentRoom);
`,
    'styles.css': `/* Live CSS Sandbox */
.interactive-canvas {
  background: #090d16;
  color: #38bdf8;
  border-radius: 12px;
}`,
  });

  // Console output
  const [consoleOutput, setConsoleOutput] = useState<string[]>([
    'Fibonacci(10) = 55',
    'Fibonacci(30) = 832040',
    'Session connection stable (Latency: 18ms)'
  ]);
  const [isRunningCode, setIsRunningCode] = useState(false);

  // Live Chat
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: 'm1',
      sender: 'tutor',
      senderName: session.tutorName,
      senderAvatar: session.tutorAvatar,
      text: "Let's optimize line 8 to avoid default mutable dictionary in Python memoization.",
      timestamp: '10:41 AM',
    },
    {
      id: 'm2',
      sender: 'user',
      senderName: session.studentName,
      text: 'Good catch! Using `None` as default and initializing inside the function.',
      timestamp: '10:42 AM',
    },
    {
      id: 'm3',
      sender: 'ai',
      senderName: 'CodeSensei AI',
      text: 'AI Analysis: Memoized recursive solution achieved O(n) time complexity and O(n) space complexity.',
      timestamp: 'Just now',
    },
  ]);
  const [chatInput, setChatInput] = useState('');

  // Timer simulation
  useEffect(() => {
    const timer = setInterval(() => {
      setRecordingSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTimer = (totalSeconds: number) => {
    const hrs = Math.floor(totalSeconds / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleRunCode = () => {
    setIsRunningCode(true);
    setTimeout(() => {
      setConsoleOutput((prev) => [
        ...prev,
        `[${new Date().toLocaleTimeString()}] Executed ${activeFile} successfully.`,
        `Output: Test suite passed with 0 runtime warnings.`
      ]);
      setIsRunningCode(false);
    }, 400);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const newMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      senderName: session.studentName,
      text: chatInput.trim(),
      timestamp: 'Just now',
    };

    setChatMessages((prev) => [...prev, newMsg]);
    setChatInput('');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans">
      {/* Top Header Bar */}
      <div className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 sm:px-6 shrink-0 shadow-xs z-10">
        <div className="flex items-center gap-3">
          <button
            onClick={handleLeave}
            className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer"
            title="Leave Session"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h1 className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-2">
              <span>{session.topic}</span>
              <span className="text-xs text-slate-500 font-normal hidden md:inline">
                &bull; Mentorship with {session.tutorName}
              </span>
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1 bg-slate-100 rounded-lg text-xs font-semibold text-slate-700">
            <Clock className="w-3.5 h-3.5 text-blue-600" />
            <span>Elapsed: {formatTimer(recordingSeconds)}</span>
          </div>

          <button
            onClick={handleLeave}
            className="px-4 py-1.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-semibold text-xs shadow-xs transition-colors cursor-pointer flex items-center gap-1.5"
          >
            <PhoneOff className="w-3.5 h-3.5" />
            End Session
          </button>
        </div>
      </div>

      {/* Main Split Layout */}
      <div className="flex-1 p-4 sm:p-6 max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 overflow-hidden">
        {/* Left 8 Cols: Dark Live Session Card (Video + Code Editor) */}
        <div className="lg:col-span-8 flex flex-col bg-slate-900 rounded-2xl overflow-hidden shadow-xl border border-slate-800">
          {/* Top Live Badges & Session Bar */}
          <div className="h-12 bg-slate-950 px-4 flex items-center justify-between border-b border-slate-800">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 bg-red-600 text-white text-[10px] font-bold rounded uppercase animate-pulse">
                Live
              </span>
              <span className="px-2 py-0.5 bg-white/10 backdrop-blur text-slate-300 text-[10px] font-bold rounded uppercase">
                {formatTimer(recordingSeconds)}
              </span>
              <span className="hidden sm:inline-block text-xs font-semibold text-slate-400 ml-2">
                1080p HD &bull; Encrypted
              </span>
            </div>

            {/* File Switcher Tabs */}
            <div className="flex items-center gap-1 bg-slate-900 p-0.5 rounded-lg">
              <button
                onClick={() => setActiveFile('shared_editor.py')}
                className={`px-2.5 py-1 text-xs font-mono rounded-md transition-colors ${
                  activeFile === 'shared_editor.py'
                    ? 'bg-blue-600 text-white font-bold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                shared_editor.py
              </button>
              <button
                onClick={() => setActiveFile('main.ts')}
                className={`px-2.5 py-1 text-xs font-mono rounded-md transition-colors ${
                  activeFile === 'main.ts'
                    ? 'bg-blue-600 text-white font-bold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                main.ts
              </button>
            </div>
          </div>

          {/* Center Split: Code Editor (Left) & Video Stream (Right) */}
          <div className="flex-1 flex flex-col md:flex-row min-h-[420px] overflow-hidden">
            {/* Shared Code Editor (2/3 width) */}
            <div className="flex-1 md:w-2/3 bg-slate-950 flex flex-col font-mono text-xs sm:text-sm p-4 text-emerald-400 overflow-hidden">
              <div className="flex items-center justify-between text-xs text-slate-500 mb-2 border-b border-slate-800 pb-2">
                <span className="text-slate-400 flex items-center gap-1">
                  <FileCode className="w-3.5 h-3.5 text-blue-400" />
                  {activeFile}
                </span>
                <span className="text-emerald-400 text-[11px] font-semibold flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                  2 Collaborators Live
                </span>
              </div>

              <textarea
                aria-label="Shared Live Code"
                value={files[activeFile]}
                onChange={(e) =>
                  setFiles({
                    ...files,
                    [activeFile]: e.target.value,
                  })
                }
                className="flex-1 w-full bg-transparent text-emerald-300 font-mono text-xs sm:text-sm p-1 leading-6 focus:outline-none resize-none no-scrollbar"
                spellCheck={false}
              />
            </div>

            {/* Video Streams Column (1/3 width) */}
            <div className="w-full md:w-1/3 border-t md:border-t-0 md:border-l border-white/10 bg-slate-900 p-3 flex flex-col gap-3 justify-between">
              {/* Tutor Video Box */}
              <div className="relative aspect-video rounded-xl bg-slate-800 overflow-hidden border border-slate-700 shadow-inner">
                <img
                  src={session.tutorAvatar}
                  alt={session.tutorName}
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-2 left-2 bg-slate-950/80 backdrop-blur-xs px-2 py-0.5 rounded text-[10px] font-semibold text-white">
                  {session.tutorName} (Tutor)
                </div>
                <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-emerald-400"></div>
              </div>

              {/* Student Video Box */}
              <div className="relative aspect-video rounded-xl bg-slate-800 overflow-hidden border border-slate-700 shadow-inner">
                {isVideoOn ? (
                  <img
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80"
                    alt="Student"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-slate-950 text-slate-500">
                    <VideoOff className="w-6 h-6" />
                  </div>
                )}
                <div className="absolute bottom-2 left-2 bg-slate-950/80 backdrop-blur-xs px-2 py-0.5 rounded text-[10px] font-semibold text-white">
                  {session.studentName} (You)
                </div>
              </div>

              {/* Mini Terminal Output */}
              <div className="bg-slate-950 rounded-xl p-2.5 border border-slate-800 text-[11px] font-mono text-slate-300">
                <div className="text-[10px] text-slate-500 font-bold uppercase mb-1">Live Terminal</div>
                <div className="text-emerald-400">{consoleOutput[consoleOutput.length - 1]}</div>
              </div>
            </div>
          </div>

          {/* Bottom Live Controls Bar (Matching Professional Polish design) */}
          <div className="h-14 bg-slate-800/90 backdrop-blur-md flex items-center justify-between px-4 sm:px-6 border-t border-slate-700">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsMicOn(!isMicOn)}
                className={`p-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
                  isMicOn ? 'bg-slate-700 text-white hover:bg-slate-600' : 'bg-red-600/20 text-red-400 border border-red-500/40'
                }`}
              >
                {isMicOn ? <Mic className="w-4 h-4 text-emerald-400" /> : <MicOff className="w-4 h-4 text-red-400" />}
                <span className="hidden sm:inline">{isMicOn ? 'Mute' : 'Unmuted'}</span>
              </button>

              <button
                onClick={() => setIsVideoOn(!isVideoOn)}
                className={`p-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
                  isVideoOn ? 'bg-slate-700 text-white hover:bg-slate-600' : 'bg-red-600/20 text-red-400 border border-red-500/40'
                }`}
              >
                {isVideoOn ? <Video className="w-4 h-4 text-blue-400" /> : <VideoOff className="w-4 h-4 text-red-400" />}
                <span className="hidden sm:inline">{isVideoOn ? 'Camera' : 'Cam Off'}</span>
              </button>

              <button
                onClick={() => setIsScreenSharing(!isScreenSharing)}
                className="p-2 rounded-lg bg-slate-700 hover:bg-slate-600 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Monitor className="w-4 h-4 text-purple-400" />
                <span className="hidden sm:inline">Screen</span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleRunCode}
                disabled={isRunningCode}
                className="px-4 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                {isRunningCode ? 'Running...' : 'Run Code'}
              </button>
            </div>
          </div>
        </div>

        {/* Right 4 Cols: Session Chat & Session Recording Cards */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          {/* Card 1: Session Chat */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col h-[380px] overflow-hidden">
            <div className="p-4 border-b border-slate-100 flex items-center justify-between">
              <span className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                <MessageSquare className="w-3.5 h-3.5 text-blue-600" />
                Session Chat
              </span>
              <div className="px-2 py-0.5 bg-purple-100 text-purple-700 text-[10px] font-bold rounded-full border border-purple-200 flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-purple-600 rounded-full animate-ping"></span>
                AI BOT ACTIVE
              </div>
            </div>

            {/* Chat Thread */}
            <div className="flex-1 p-4 space-y-3 overflow-y-auto">
              {chatMessages.map((msg) => (
                <div key={msg.id} className="space-y-1">
                  <div className="flex items-center justify-between text-[10px] text-slate-400">
                    <span className="font-semibold text-slate-600">{msg.senderName}</span>
                    <span>{msg.timestamp}</span>
                  </div>
                  <div
                    className={`p-3 rounded-xl text-xs leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-blue-600 text-white'
                        : msg.sender === 'ai'
                        ? 'bg-purple-50 text-purple-900 border border-purple-100'
                        : 'bg-slate-100 text-slate-800'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Chat Input */}
            <form onSubmit={handleSendMessage} className="p-3 border-t border-slate-100 flex gap-2">
              <input
                type="text"
                placeholder="Ask bot or chat with tutor..."
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                className="flex-1 bg-slate-50 border border-slate-200 rounded-xl text-xs px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              />
              <button
                type="submit"
                className="p-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl transition-colors cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>

          {/* Card 2: Session Recording Download Card */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
            <div className="text-xs font-bold text-slate-400 uppercase">Session Recording</div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center text-slate-700">
                <Play className="w-4 h-4 fill-current text-blue-600" />
              </div>
              <div>
                <div className="text-xs font-bold text-slate-800">{session.topic}.mp4</div>
                <div className="text-[11px] text-slate-500">Auto-Saving to Cloud &bull; 1.2 GB</div>
              </div>
            </div>
            <button
              onClick={() => alert('Downloading high definition session recording with synced code timeline...')}
              className="w-full py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-slate-600" />
              Download Recording
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
