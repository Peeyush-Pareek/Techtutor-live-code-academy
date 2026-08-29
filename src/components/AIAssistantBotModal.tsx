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
      senderName: 'Astra AI Mentor',
      text: `👋 Greetings! I am **Astra AI**, your Intelligent Course, Code & Career Mentor at **Gainstars Academy**.

I am trained on the complete curriculum authored by **Peeyush Pareek** and industry engineering standards.

### 🌟 How can I guide you today?
• 🎯 **Select Best Course / Track**: Tell me your goals, and I'll match the optimal playlist and limited-access duration.
• 📱 **Mobile Development**: Cross-platform architecture, navigation stacks, device APIs.
• 🐘 **PHP Full-Stack**: MySQL PDO security, MVC design patterns, REST API endpoints.
• 🌿 **Git & DevOps**: Branching strategies, resolving tricky merge conflicts, CI/CD.
• 🧠 **DSA & Interview Prep**: Big-O complexity, Trees, Graphs, Dynamic Programming.

*Try one of the quick prompts below or type your question!*`,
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
    { label: '🎯 Recommend Course for Me', text: 'I am a beginner wanting to become a full-stack & mobile developer. Recommend the best course roadmap for me.' },
    { label: '📱 Mobile Navigation Stack', text: 'How do I structure tab navigation and stack navigation in cross-platform mobile apps?' },
    { label: '🐘 PHP PDO Security', text: 'Show me how to connect to MySQL with PHP PDO prepared statements securely to prevent SQL injection.' },
    { label: '🌿 Git Merge Conflicts', text: 'How do I resolve a Git merge conflict step-by-step without losing work?' },
    { label: '🧠 DSA Two Sum O(N)', text: 'Explain the Two Sum problem solution with O(N) Hash Map in JavaScript.' },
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
        replyText = `### 🌟 Astra AI Guidance: "${query}"\n\n1. **Core Recommendation**: Begin with foundational concepts in our **Mobile Application Development** or **PHP Full-Stack** tracks by Peeyush Pareek.\n2. **Best Practice**: Use timestamped video annotations in the course player to bookmark key patterns.\n3. **Practical Step**: Practice the starter code in the Code Sandbox or book a 1-on-1 session with instructor Peeyush Pareek in the Class Scheduler!`;
      }

      const aiReply: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: 'bot',
        senderName: 'Astra AI Mentor',
        text: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, aiReply]);
    } catch (err) {
      console.warn('AI chat error:', err);
      const fallbackReply: ChatMessage = {
        id: `ai-err-${Date.now()}`,
        sender: 'bot',
        senderName: 'Astra AI Mentor',
        text: `### 🌟 Astra AI Guidance for "${query}"\n\n- **Track Fit**: Based on current tech trends, our **Mobile Development** and **PHP Full-Stack** masterclasses offer high ROI.\n- **Clean Code Principle**: Always decouple business logic from presentation components.\n- **Next Step**: Click "Course Advisor" in the header to take a 2-minute personalized placement assessment!`,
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
                    <Terminal className="w-3.5 h-3.5 text-blue-400" />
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
                    <h4 key={pIdx} className="font-bold text-sm sm:text-base text-slate-900 mt-2 mb-1 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-amber-500 flex-shrink-0" />
                      {line.replace('### ', '')}
                    </h4>
                  );
                }
                if (line.startsWith('#### ')) {
                  return (
                    <h5 key={pIdx} className="font-semibold text-xs sm:text-sm text-slate-800 mt-1.5 mb-0.5">
                      {line.replace('#### ', '')}
                    </h5>
                  );
                }
                if (line.startsWith('• ') || line.startsWith('- ') || line.startsWith('* ')) {
                  return (
                    <div key={pIdx} className="flex items-start gap-2 pl-1 text-xs sm:text-sm text-slate-700">
                      <span className="text-blue-500 font-bold">•</span>
                      <span>{line.replace(/^[•\-*]\s+/, '')}</span>
                    </div>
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
        <div className="px-5 py-4 bg-gradient-to-r from-blue-600 via-indigo-600 to-slate-900 text-white flex items-center justify-between shadow-md">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center text-amber-300 shadow-inner">
              <Sparkles className="w-5 h-5 text-amber-300 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm sm:text-base font-bold text-white tracking-tight">
                  Astra AI Mentor
                </h3>
                <span className="text-[10px] bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  Online
                </span>
              </div>
              <p className="text-[11px] text-blue-100/80">
                AI Course Selector & Tech Career Advisor • Peeyush Pareek
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {onOpenCourseAdvisor && (
              <button
                onClick={() => {
                  onClose();
                  onOpenCourseAdvisor();
                }}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 bg-amber-400 hover:bg-amber-300 text-slate-900 font-bold text-xs rounded-xl shadow-xs transition-colors cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Course Advisor Quiz</span>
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
        <div className="bg-slate-100/80 px-4 py-2 border-b border-slate-200 flex items-center gap-2 overflow-x-auto text-xs">
          <button
            onClick={() => setActiveTab('advisor')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'advisor'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'bg-white text-slate-600 hover:bg-slate-200/70 border border-slate-200'
            }`}
          >
            <Lightbulb className="w-3.5 h-3.5" />
            <span>Course Matcher</span>
          </button>
          <button
            onClick={() => setActiveTab('debugger')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'debugger'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'bg-white text-slate-600 hover:bg-slate-200/70 border border-slate-200'
            }`}
          >
            <Code2 className="w-3.5 h-3.5" />
            <span>Code & Debugging</span>
          </button>
          <button
            onClick={() => setActiveTab('roadmap')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'roadmap'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'bg-white text-slate-600 hover:bg-slate-200/70 border border-slate-200'
            }`}
          >
            <Cpu className="w-3.5 h-3.5" />
            <span>Career Roadmap</span>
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
                  <div className="w-8 h-8 rounded-xl bg-blue-600 text-white flex items-center justify-center flex-shrink-0 mt-0.5 shadow-sm">
                    <Sparkles className="w-4 h-4 text-amber-300" />
                  </div>
                )}

                <div
                  className={`max-w-[85%] p-4 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                    isAI
                      ? 'bg-white text-slate-800 border border-slate-200 shadow-sm rounded-tl-xs'
                      : 'bg-blue-600 text-white rounded-tr-xs shadow-md'
                  }`}
                >
                  {isAI ? (
                    renderMessageContent(msg.text, msg.id)
                  ) : (
                    <div className="whitespace-pre-wrap">{msg.text}</div>
                  )}

                  <div
                    className={`text-[10px] mt-2 text-right ${
                      isAI ? 'text-slate-400' : 'text-blue-100'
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
              <div className="w-8 h-8 rounded-xl bg-blue-600 text-white flex items-center justify-center flex-shrink-0 shadow-sm">
                <Bot className="w-4 h-4 animate-bounce" />
              </div>
              <div className="p-3.5 rounded-2xl bg-white border border-slate-200 text-xs text-slate-700 flex items-center gap-2.5 shadow-sm">
                <Sparkles className="w-4 h-4 text-blue-600 animate-spin" />
                <span>CodeMentor AI is reasoning & crafting your code explanation...</span>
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
              className="text-[11px] whitespace-nowrap bg-slate-50 hover:bg-blue-50 text-slate-700 hover:text-blue-700 px-3 py-1.5 rounded-lg border border-slate-200 hover:border-blue-200 transition-all cursor-pointer font-medium flex items-center gap-1.5"
            >
              <span>{item.label}</span>
            </button>
          ))}
        </div>

        {/* Chat Input Bar */}
        <div className="p-3.5 bg-white border-t border-slate-200 flex items-center gap-2">
          <input
            type="text"
            placeholder="Ask about Mobile Dev, PHP, Git, DSA, React, or paste code to debug..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSendMessage();
              }
            }}
            className="flex-1 bg-slate-50 text-xs sm:text-sm text-slate-900 px-4 py-3 rounded-xl border border-slate-200 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600"
          />

          <button
            onClick={() => handleSendMessage()}
            disabled={!inputText.trim() || isLoading}
            className="px-4 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white shadow-md transition-all cursor-pointer disabled:opacity-40 font-semibold text-xs flex items-center gap-1.5"
          >
            <Send className="w-4 h-4" />
            <span className="hidden sm:inline">Ask AI</span>
          </button>
        </div>
      </div>
    </div>
  );
};
