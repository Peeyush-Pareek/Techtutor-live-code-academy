import React, { useState, useRef, useEffect } from 'react';
import {
  X,
  Bot,
  Send,
  Sparkles,
  Copy,
  Check,
  Code2,
  Lightbulb,
  Cpu,
  Smartphone,
  Server,
  GitBranch,
  Terminal,
  RefreshCw,
  BookOpen,
  Atom,
  HelpCircle,
} from 'lucide-react';
import { ChatMessage } from '../types';

interface AIAssistantBotModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenCourseAdvisor?: () => void;
}

export const AIAssistantBotModal: React.FC<AIAssistantBotModalProps> = ({
  isOpen,
  onClose,
  onOpenCourseAdvisor,
}) => {
  const [activeTab, setActiveTab] = useState<'advisor' | 'debugger' | 'roadmap'>('advisor');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-1',
      sender: 'bot',
      senderName: 'VidyaMarg AI Mentor (विद्यामार्ग)',
      text: `👋 **नमस्ते! Welcome to VidyaMarg AI Mentor (विद्यामार्ग आचार्य).**

I am your omniscient academic, technical, and general-knowledge AI mentor at **Gainstars Academy**, grounded in modern science, computer science curriculum by **Peeyush Pareek**, and timeless Sanskrit learning philosophies.

### 🌟 How can I guide you today?
• 🌌 **General Knowledge & Science**: Physics, Quantum Mechanics, Mathematics, Space, Logic, Biology, and World Facts.
• 🧠 **Study Techniques & High Focus**: Active Recall, Spaced Repetition, Feynman Technique, and Pomodoro deep-work sprints.
• 📱 **Mobile & Full-Stack Engineering**: React 19, TypeScript, Android/iOS, PHP 8 MySQL PDO, and System Design.
• 🎯 **Placement & Career Roadmaps**: 12-week semester tracks, resume optimization, and DSA interview strategies.
• 🌿 **DevOps & Practical Coding**: Git merge conflicts, Docker containers, and live code sandbox execution.

*Feel free to ask ANY question below or click one of the quick topics!*`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copiedCodeId, setCopiedCodeId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  if (!isOpen) return null;

  const quickPrompts = [
    { label: '🌌 Explain Quantum Computing', text: 'Explain Quantum Computing, qubits, and superposition in simple terms with a real-world analogy.' },
    { label: '🧠 Best Study & Focus Methods', text: 'What are the top scientifically-proven study and memory techniques (Active Recall, Spaced Repetition, Feynman Method) for rapid mastery?' },
    { label: '🎯 12-Week Full-Stack Roadmap', text: 'Create a comprehensive 12-week roadmap for me to master Full-Stack and Mobile development from scratch.' },
    { label: '🐘 Secure PHP PDO Connection', text: 'Show me how to connect to MySQL with PHP PDO prepared statements securely to prevent SQL injection.' },
    { label: '📱 Mobile Cross-Platform UI', text: 'How do I structure responsive navigation and offline data caching in cross-platform mobile apps?' },
    { label: '🌿 Git Merge Conflicts Fix', text: 'How do I resolve a complex Git merge conflict step-by-step without losing changes?' },
    { label: '📐 DSA Two Sum O(N)', text: 'Explain the Two Sum problem solution with O(N) Hash Map in TypeScript with code.' },
  ];

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCodeId(id);
    setTimeout(() => setCopiedCodeId(null), 2000);
  };

  const handleSendMessage = async (textToSend?: string) => {
    const query = (textToSend || inputText).trim();
    if (!query || isLoading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      senderName: 'You (Student)',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: query,
          mode: activeTab,
          conversationHistory: messages.map((m) => ({
            role: m.sender === 'user' ? 'user' : 'model',
            parts: [{ text: m.text }],
          })),
        }),
      });

      let replyText = '';
      if (response.ok) {
        const data = await response.json();
        replyText = data.reply || data.feedback || '';
      }

      if (!replyText) {
        replyText = `### 🌟 VidyaMarg AI Insight: "${query}"\n\n1. **Core Principle**: Break down the concept into first principles and understand the foundational mechanics.\n2. **Practical Application**: Test and apply your ideas hands-on in our **Code Sandbox** or **Quiz Arena**.\n3. **Mentorship**: Book a 1-on-1 session with Lead Instructor **Peeyush Pareek** in the **Class Scheduler** for custom guidance!`;
      }

      const aiReply: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: 'bot',
        senderName: 'VidyaMarg AI Mentor (विद्यामार्ग)',
        text: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, aiReply]);
    } catch (err) {
      console.warn('AI chat error:', err);
      const fallbackReply: ChatMessage = {
        id: `ai-err-${Date.now()}`,
        sender: 'bot',
        senderName: 'VidyaMarg AI Mentor (विद्यामार्ग)',
        text: `### 🌟 VidyaMarg AI Mentor (विद्यामार्ग)\n\nHere is focused insight for: **"${query}"**\n\n- **Foundational Strategy**: Every complex challenge yields to disciplined decomposition and deliberate practice.\n- **Sanskrit Maxim**: *"उद्यमेन हि सिध्यन्ति कार्याणि न मनोरथैः"* (Endeavors succeed through effort and action).\n- **Next Action**: Launch the **VidyaMarg AI Course Advisor** in the header to take a placement assessment!`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, fallbackReply]);
    } finally {
      setIsLoading(false);
    }
  };

  // Render Markdown-like content cleanly
  const renderMessageContent = (text: string, msgId: string) => {
    const parts = text.split(/(```[\s\S]*?```)/g);

    return (
      <div className="space-y-2.5">
        {parts.map((part, index) => {
          if (part.startsWith('```') && part.endsWith('```')) {
            const lines = part.slice(3, -3).trim().split('\n');
            const language = lines[0].trim().match(/^[a-z0-9_-]+$/i) ? lines[0].trim() : '';
            const codeContent = language ? lines.slice(1).join('\n') : lines.join('\n');
            const snippetId = `${msgId}-code-${index}`;

            return (
              <div key={index} className="my-2 rounded-xl overflow-hidden border border-slate-700 bg-slate-900 shadow-md">
                <div className="flex items-center justify-between px-3.5 py-1.5 bg-slate-800/90 border-b border-slate-700/80 text-[11px] text-slate-300">
                  <div className="flex items-center gap-1.5 font-mono">
                    <Terminal className="w-3.5 h-3.5 text-amber-400" />
                    <span>{language || 'code'}</span>
                  </div>
                  <button
                    onClick={() => copyToClipboard(codeContent, snippetId)}
                    className="flex items-center gap-1 text-[11px] text-slate-300 hover:text-white bg-slate-700/60 hover:bg-slate-700 px-2 py-0.5 rounded transition-colors cursor-pointer"
                  >
                    {copiedCodeId === snippetId ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-400" />
                        <span className="text-emerald-400 font-semibold">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="p-3.5 text-[11px] sm:text-xs font-mono text-emerald-300 overflow-x-auto leading-relaxed">
                  <code>{codeContent}</code>
                </pre>
              </div>
            );
          }

          // Format markdown headings, bold, bullet points
          const paragraphs = part.split('\n');
          return (
            <div key={index} className="space-y-1">
              {paragraphs.map((line, pIdx) => {
                if (line.startsWith('### ')) {
                  return (
                    <h4 key={pIdx} className="font-bold text-sm sm:text-base text-slate-900 mt-2.5 mb-1 flex items-center gap-1.5 font-serif">
                      <Sparkles className="w-3.5 h-3.5 text-amber-500 flex-shrink-0" />
                      {line.replace('### ', '')}
                    </h4>
                  );
                }
                if (line.startsWith('#### ')) {
                  return (
                    <h5 key={pIdx} className="font-semibold text-xs sm:text-sm text-slate-800 mt-2 mb-0.5">
                      {line.replace('#### ', '')}
                    </h5>
                  );
                }
                if (line.startsWith('• ') || line.startsWith('- ') || line.startsWith('* ')) {
                  return (
                    <div key={pIdx} className="flex items-start gap-2 pl-1 text-xs sm:text-sm text-slate-700">
                      <span className="text-amber-600 font-bold">•</span>
                      <span>{line.replace(/^[•\-*]\s+/, '')}</span>
                    </div>
                  );
                }
                if (line.startsWith('> ')) {
                  return (
                    <blockquote key={pIdx} className="border-l-2 border-amber-500 pl-3 py-1 my-1.5 italic text-xs sm:text-sm text-amber-900 bg-amber-50/50 rounded-r-lg font-serif">
                      {line.replace(/^>\s*/, '')}
                    </blockquote>
                  );
                }
                if (line.trim() === '') {
                  return <div key={pIdx} className="h-1" />;
                }
                return (
                  <p key={pIdx} className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    {line}
                  </p>
                );
              })}
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
      <div className="bg-white border border-slate-200 rounded-2xl w-full max-w-2xl h-[88vh] flex flex-col overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="px-5 py-4 bg-gradient-to-r from-slate-950 via-slate-900 to-amber-950 text-white flex items-center justify-between shadow-md border-b border-amber-500/20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-400/30 flex items-center justify-center text-amber-300 shadow-inner">
              <Sparkles className="w-5 h-5 text-amber-300 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm sm:text-base font-bold text-white tracking-tight font-serif">
                  VidyaMarg AI Mentor (विद्यामार्ग)
                </h3>
                <span className="text-[10px] bg-amber-400/20 text-amber-300 border border-amber-400/30 font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  आचार्य Acharya AI
                </span>
              </div>
              <p className="text-[11px] text-slate-300">
                Universal Knowledge, Computer Science &amp; Career Mentor • Gainstars.in
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {onOpenCourseAdvisor && (
              <button
                id="bot-modal-launch-advisor-btn"
                onClick={() => {
                  onClose();
                  onOpenCourseAdvisor();
                }}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-bold text-xs rounded-xl shadow-xs transition-transform hover:scale-102 cursor-pointer font-serif"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>VidyaMarg Assessment</span>
              </button>
            )}
            <button
              onClick={onClose}
              className="p-2 rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Mode Selector Tabs */}
        <div className="bg-slate-100/90 px-4 py-2 border-b border-slate-200 flex items-center gap-2 overflow-x-auto text-xs">
          <button
            onClick={() => setActiveTab('advisor')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'advisor'
                ? 'bg-slate-900 text-amber-300 shadow-xs border border-amber-500/30'
                : 'bg-white text-slate-600 hover:bg-slate-200/70 border border-slate-200'
            }`}
          >
            <Lightbulb className="w-3.5 h-3.5 text-amber-400" />
            <span>सर्वज्ञान (General &amp; Concepts)</span>
          </button>
          <button
            onClick={() => setActiveTab('debugger')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'debugger'
                ? 'bg-slate-900 text-amber-300 shadow-xs border border-amber-500/30'
                : 'bg-white text-slate-600 hover:bg-slate-200/70 border border-slate-200'
            }`}
          >
            <Code2 className="w-3.5 h-3.5 text-blue-400" />
            <span>दोष निवारण (Code &amp; Debug)</span>
          </button>
          <button
            onClick={() => setActiveTab('roadmap')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'roadmap'
                ? 'bg-slate-900 text-amber-300 shadow-xs border border-amber-500/30'
                : 'bg-white text-slate-600 hover:bg-slate-200/70 border border-slate-200'
            }`}
          >
            <Cpu className="w-3.5 h-3.5 text-purple-400" />
            <span>विद्यामार्ग (Career Roadmap)</span>
          </button>
        </div>

        {/* Message Thread */}
        <div className="flex-1 p-4 sm:p-5 overflow-y-auto space-y-4 bg-slate-50">
          {messages.map((msg) => {
            const isAI = msg.sender === 'bot';

            return (
              <div
                key={msg.id}
                className={`flex items-start gap-3 ${isAI ? 'justify-start' : 'justify-end'}`}
              >
                {isAI && (
                  <div className="w-8 h-8 rounded-xl bg-slate-900 text-amber-400 border border-amber-500/30 flex items-center justify-center flex-shrink-0 mt-0.5 shadow-sm">
                    <Sparkles className="w-4 h-4 text-amber-400" />
                  </div>
                )}

                <div
                  className={`max-w-[85%] p-4 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                    isAI
                      ? 'bg-white text-slate-800 border border-slate-200 shadow-sm rounded-tl-xs'
                      : 'bg-slate-900 text-white rounded-tr-xs shadow-md border border-slate-800'
                  }`}
                >
                  {isAI ? (
                    renderMessageContent(msg.text, msg.id)
                  ) : (
                    <div className="whitespace-pre-wrap">{msg.text}</div>
                  )}

                  <div
                    className={`text-[10px] mt-2 text-right ${
                      isAI ? 'text-slate-400' : 'text-slate-300'
                    }`}
                  >
                    {msg.timestamp}
                  </div>
                </div>
              </div>
            );
          })}

          {isLoading && (
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-slate-900 border border-amber-500/30 text-amber-300 flex items-center justify-center flex-shrink-0 shadow-sm">
                <Bot className="w-4 h-4 animate-bounce text-amber-400" />
              </div>
              <div className="p-3.5 rounded-2xl bg-white border border-slate-200 text-xs text-slate-700 flex items-center gap-2.5 shadow-sm">
                <Sparkles className="w-4 h-4 text-amber-500 animate-spin" />
                <span>VidyaMarg AI is synthesizing your answer across universal knowledge and CS principles...</span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick Topic Prompts */}
        <div className="px-4 py-2.5 bg-white border-t border-slate-200 flex items-center gap-2 overflow-x-auto no-scrollbar">
          <span className="text-[10px] text-slate-500 font-bold flex items-center gap-1 flex-shrink-0">
            <Lightbulb className="w-3.5 h-3.5 text-amber-500" /> Topics:
          </span>
          {quickPrompts.map((item, idx) => (
            <button
              key={idx}
              onClick={() => handleSendMessage(item.text)}
              className="text-[11px] whitespace-nowrap bg-slate-50 hover:bg-amber-50 text-slate-700 hover:text-amber-900 px-3 py-1.5 rounded-lg border border-slate-200 hover:border-amber-300 transition-all cursor-pointer font-medium flex items-center gap-1.5"
            >
              <span>{item.label}</span>
            </button>
          ))}
        </div>

        {/* Chat Input Bar */}
        <div className="p-3.5 bg-white border-t border-slate-200 flex items-center gap-2">
          <input
            type="text"
            placeholder="Ask ANY question (Science, Math, Study Tips, DSA, Mobile, PHP, Career, or Paste Code)..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSendMessage();
              }
            }}
            className="flex-1 bg-slate-50 text-xs sm:text-sm text-slate-900 px-4 py-3 rounded-xl border border-slate-200 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
          />

          <button
            onClick={() => handleSendMessage()}
            disabled={!inputText.trim() || isLoading}
            className="px-4 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold shadow-md transition-all cursor-pointer disabled:opacity-40 text-xs flex items-center gap-1.5"
          >
            <Send className="w-4 h-4" />
            <span className="hidden sm:inline">Ask VidyaMarg</span>
          </button>
        </div>
      </div>
    </div>
  );
};
