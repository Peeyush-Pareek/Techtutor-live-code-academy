import React, { useState } from 'react';
import {
  Tag,
  Play,
  Copy,
  Check,
  Code2,
  HelpCircle,
  Lightbulb,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  X,
  ExternalLink,
  MessageSquare,
  Bookmark,
  Award,
  CheckCircle2,
} from 'lucide-react';
import { VideoAnnotation } from '../types';

interface OnVideoAnnotationOverlayProps {
  annotations: VideoAnnotation[];
  currentSeconds: number;
  onSeek: (seconds: number) => void;
  onOpenPlaygroundWithCode?: (code: string, lang: string) => void;
  onAddAnnotationPrompt?: () => void;
}

export const OnVideoAnnotationOverlay: React.FC<OnVideoAnnotationOverlayProps> = ({
  annotations,
  currentSeconds,
  onSeek,
  onOpenPlaygroundWithCode,
  onAddAnnotationPrompt,
}) => {
  const [isExpanded, setIsExpanded] = useState(true);
  const [selectedAnnotationIndex, setSelectedAnnotationIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const [quizAnswered, setQuizAnswered] = useState<number | null>(null);

  if (!annotations || annotations.length === 0) {
    return null;
  }

  // Find the closest or active annotation
  const currentAnn = annotations[selectedAnnotationIndex] || annotations[0];

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getCategoryBadge = (cat: VideoAnnotation['category']) => {
    switch (cat) {
      case 'pro_tip':
        return {
          label: 'PRO TIP',
          bg: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
          icon: <Lightbulb className="w-3 h-3 text-amber-400" />,
        };
      case 'code_snippet':
        return {
          label: 'CODE SNIPPET',
          bg: 'bg-blue-500/20 text-blue-300 border-blue-500/40',
          icon: <Code2 className="w-3 h-3 text-blue-400" />,
        };
      case 'quiz_checkpoint':
        return {
          label: 'QUIZ CHECKPOINT',
          bg: 'bg-purple-500/20 text-purple-300 border-purple-500/40',
          icon: <HelpCircle className="w-3 h-3 text-purple-400" />,
        };
      case 'key_takeaway':
        return {
          label: 'KEY TAKEAWAY',
          bg: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
          icon: <Sparkles className="w-3 h-3 text-emerald-400" />,
        };
      default:
        return {
          label: 'CORE CONCEPT',
          bg: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/40',
          icon: <Tag className="w-3 h-3 text-indigo-400" />,
        };
    }
  };

  const badge = getCategoryBadge(currentAnn.category);

  return (
    <div className="w-full bg-slate-900/95 backdrop-blur-md border border-slate-800 rounded-2xl p-3 sm:p-4 shadow-xl text-white transition-all animate-in fade-in">
      {/* Top Bar with Navigation */}
      <div className="flex items-center justify-between gap-2 border-b border-slate-800/80 pb-2.5">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-wider text-amber-400 bg-amber-500/10 px-2.5 py-0.5 rounded-full border border-amber-500/30">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
            Active Video Annotation
          </span>
          <span
            className={`text-[10px] font-bold px-2 py-0.5 rounded-md border flex items-center gap-1 ${badge.bg}`}
          >
            {badge.icon}
            {badge.label}
          </span>
        </div>

        <div className="flex items-center gap-1.5 text-xs">
          <button
            onClick={() => {
              const nextIdx =
                selectedAnnotationIndex > 0
                  ? selectedAnnotationIndex - 1
                  : annotations.length - 1;
              setSelectedAnnotationIndex(nextIdx);
              onSeek(annotations[nextIdx].seconds);
            }}
            title="Previous Annotation"
            className="p-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-[11px] font-mono text-slate-400">
            {selectedAnnotationIndex + 1} / {annotations.length}
          </span>
          <button
            onClick={() => {
              const nextIdx =
                selectedAnnotationIndex < annotations.length - 1
                  ? selectedAnnotationIndex + 1
                  : 0;
              setSelectedAnnotationIndex(nextIdx);
              onSeek(annotations[nextIdx].seconds);
            }}
            title="Next Annotation"
            className="p-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-xs text-slate-400 hover:text-slate-200 ml-1 px-2 py-0.5 rounded bg-slate-800/80 cursor-pointer"
          >
            {isExpanded ? 'Collapse' : 'Expand'}
          </button>
        </div>
      </div>

      {/* Main Annotation Content Body */}
      {isExpanded && (
        <div className="pt-3 space-y-2.5">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1 flex-1">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => onSeek(currentAnn.seconds)}
                  className="px-2.5 py-0.5 rounded-md bg-amber-500 hover:bg-amber-400 text-slate-950 font-mono text-xs font-extrabold flex items-center gap-1 transition-transform active:scale-95 cursor-pointer shadow-xs"
                >
                  <Play className="w-3 h-3 fill-current" />
                  <span>{currentAnn.timestamp}</span>
                </button>
                <h4 className="text-sm font-bold text-white font-serif">
                  {currentAnn.title}
                </h4>
              </div>
              {currentAnn.description && (
                <p className="text-xs text-slate-300 leading-relaxed pl-0.5">
                  {currentAnn.description}
                </p>
              )}
            </div>

            {currentAnn.authorName && (
              <span className="text-[10px] text-slate-400 bg-slate-800/60 px-2 py-1 rounded-md border border-slate-700/50 shrink-0 hidden sm:inline">
                by {currentAnn.authorName}
              </span>
            )}
          </div>

          {/* Interactive Code Snippet Box */}
          {currentAnn.codeSnippet && (
            <div className="rounded-xl overflow-hidden bg-slate-950 border border-slate-800 text-[11px] font-mono shadow-inner">
              <div className="flex items-center justify-between px-3 py-1.5 bg-slate-900 text-slate-400 border-b border-slate-800 text-[10px]">
                <span className="font-semibold text-amber-400">
                  {currentAnn.codeLanguage || 'code'}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleCopyCode(currentAnn.codeSnippet || '')}
                    className="flex items-center gap-1 text-slate-300 hover:text-white transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-400" />
                        <span className="text-emerald-400 font-bold">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Copy Code</span>
                      </>
                    )}
                  </button>

                  {onOpenPlaygroundWithCode && (
                    <button
                      onClick={() =>
                        onOpenPlaygroundWithCode(
                          currentAnn.codeSnippet || '',
                          currentAnn.codeLanguage || 'javascript'
                        )
                      }
                      className="flex items-center gap-1 text-blue-400 hover:text-blue-300 font-semibold transition-colors cursor-pointer ml-1"
                    >
                      <ExternalLink className="w-3 h-3" />
                      <span>Run in Sandbox</span>
                    </button>
                  )}
                </div>
              </div>
              <pre className="p-3 overflow-x-auto text-emerald-300 leading-relaxed font-mono selection:bg-amber-500/30 selection:text-white">
                <code>{currentAnn.codeSnippet}</code>
              </pre>
            </div>
          )}

          {/* Quiz Checkpoint Widget if it's a quiz */}
          {currentAnn.category === 'quiz_checkpoint' && (
            <div className="p-3 bg-purple-950/40 border border-purple-800/60 rounded-xl space-y-2">
              <div className="flex items-center gap-1.5 text-xs text-purple-300 font-bold">
                <HelpCircle className="w-3.5 h-3.5 text-purple-400" />
                <span>Concept Check: Did you catch this point in the lecture?</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                {[
                  'To prevent blocking the Main UI Thread & UI freezes',
                  'Because the Main Thread has unlimited memory bandwidth',
                  'To bypass device OS security sandboxing',
                  'It is purely optional and has no performance impact',
                ].map((ans, idx) => (
                  <button
                    key={idx}
                    onClick={() => setQuizAnswered(idx)}
                    className={`p-2 rounded-lg text-left text-xs transition-all border cursor-pointer ${
                      quizAnswered === idx
                        ? idx === 0
                          ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300 font-bold'
                          : 'bg-red-500/20 border-red-500 text-red-300'
                        : 'bg-slate-900/80 hover:bg-slate-800 border-slate-700/80 text-slate-300'
                    }`}
                  >
                    <span className="font-mono font-bold mr-1.5">
                      {String.fromCharCode(65 + idx)}.
                    </span>
                    <span>{ans}</span>
                  </button>
                ))}
              </div>
              {quizAnswered !== null && (
                <div
                  className={`text-[11px] p-2 rounded-lg ${
                    quizAnswered === 0
                      ? 'bg-emerald-950/60 text-emerald-300 border border-emerald-800'
                      : 'bg-amber-950/60 text-amber-300 border border-amber-800'
                  }`}
                >
                  {quizAnswered === 0
                    ? '✨ Correct! Keeping the UI thread free guarantees smooth 60/120fps animations and fluid touch responsiveness.'
                    : '💡 Review the timestamp at 17:25 where instructor Peeyush explains mobile main-thread responsiveness!'}
                </div>
              )}
            </div>
          )}

          {/* Quick Timeline Annotation Pill Bar */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pt-1">
            <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider shrink-0 mr-1">
              All Pins:
            </span>
            {annotations.map((ann, index) => {
              const isSelected = selectedAnnotationIndex === index;
              return (
                <button
                  key={ann.id}
                  onClick={() => {
                    setSelectedAnnotationIndex(index);
                    onSeek(ann.seconds);
                  }}
                  className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold flex items-center gap-1.5 transition-all shrink-0 cursor-pointer border ${
                    isSelected
                      ? 'bg-amber-400 text-slate-950 border-amber-300 shadow-sm'
                      : 'bg-slate-800/80 hover:bg-slate-700 text-slate-300 border-slate-700'
                  }`}
                >
                  <Tag className="w-2.5 h-2.5" />
                  <span>{ann.timestamp}</span>
                  <span className="text-[10px] font-normal opacity-90 truncate max-w-[80px]">
                    {ann.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
