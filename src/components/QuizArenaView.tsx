import React, { useState } from 'react';
import {
  Award,
  Sparkles,
  Clock,
  CheckCircle2,
  XCircle,
  HelpCircle,
  RotateCcw,
  Zap,
  ArrowRight,
  Code2,
  Check
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Quiz, QuizQuestion } from '../types';
import { MOCK_QUIZZES } from '../data/mockData';

export const QuizArenaView: React.FC = () => {
  const [quizzes, setQuizzes] = useState<Quiz[]>(MOCK_QUIZZES);
  const [activeQuiz, setActiveQuiz] = useState<Quiz | null>(null);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [isQuizSubmitted, setIsQuizSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  // Dynamic AI Quiz Generator State
  const [isGeneratingQuiz, setIsGeneratingQuiz] = useState(false);
  const [customTopic, setCustomTopic] = useState('Next.js 15 Server Actions');
  const [customDifficulty, setCustomDifficulty] = useState('Medium');

  const startQuiz = (quiz: Quiz) => {
    setActiveQuiz(quiz);
    setCurrentQuestionIdx(0);
    setSelectedAnswers({});
    setIsQuizSubmitted(false);
    setScore(0);
  };

  const handleSelectOption = (qIdx: number, optionIdx: number) => {
    if (isQuizSubmitted) return;
    setSelectedAnswers((prev) => ({ ...prev, [qIdx]: optionIdx }));
  };

  const handleSubmitQuiz = () => {
    if (!activeQuiz) return;
    let computedScore = 0;
    activeQuiz.questions.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.correctIndex) {
        computedScore += 1;
      }
    });

    setScore(computedScore);
    setIsQuizSubmitted(true);

    // Confetti effect if scored high
    const pct = (computedScore / activeQuiz.questions.length) * 100;
    if (pct >= 70) {
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 },
      });
    }
  };

  const handleGenerateAIQuiz = async () => {
    if (!customTopic.trim()) return;
    setIsGeneratingQuiz(true);
    try {
      const res = await fetch('/api/ai/generate-quiz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: customTopic,
          difficulty: customDifficulty,
          count: 3,
        }),
      });
      const data = await res.json();
      if (data.questions && data.questions.length > 0) {
        const newQuiz: Quiz = {
          id: `ai-quiz-${Date.now()}`,
          title: `AI Generated: ${customTopic} (${customDifficulty})`,
          category: 'Full Stack Web',
          level: customDifficulty as any,
          durationMinutes: 10,
          xpReward: 350,
          questions: data.questions,
        };
        setQuizzes((prev) => [newQuiz, ...prev]);
        startQuiz(newQuiz);
      }
    } catch (err) {
      console.error('Failed to generate AI quiz:', err);
    } finally {
      setIsGeneratingQuiz(false);
    }
  };

  return (
    <div className="space-y-6 pb-16">
      {/* Top Banner */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 text-slate-900 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-100 text-xs font-semibold">
            <Zap className="w-3.5 h-3.5 text-blue-600" />
            Interactive Skill Testing & Assessment Engine
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Knowledge Arena & Dynamic AI Quizzes
          </h1>
          <p className="text-xs sm:text-sm text-slate-600">
            Validate what you've learned from YouTube lessons and 1-on-1 tutoring sessions. Earn XP badges or generate custom quizzes on any topic instantly with AI!
          </p>
        </div>

        {/* AI Quiz Generator Card */}
        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 w-full md:w-80 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-purple-700 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-purple-600" />
              AI Quiz Generator
            </span>
            <span className="text-[10px] bg-purple-100 text-purple-700 px-1.5 py-0.5 rounded font-bold">
              Instant
            </span>
          </div>

          <input
            type="text"
            value={customTopic}
            onChange={(e) => setCustomTopic(e.target.value)}
            placeholder="Topic (e.g. Next.js 15, PyTorch)"
            className="w-full bg-white text-xs text-slate-900 px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500"
          />

          <div className="flex gap-2">
            <select
              value={customDifficulty}
              onChange={(e) => setCustomDifficulty(e.target.value)}
              className="bg-white text-xs text-slate-800 px-2 py-1.5 rounded-xl border border-slate-200 focus:outline-none"
            >
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>

            <button
              onClick={handleGenerateAIQuiz}
              disabled={isGeneratingQuiz}
              className="flex-1 bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold py-1.5 px-3 rounded-xl shadow-xs transition-colors cursor-pointer disabled:opacity-50 flex items-center justify-center gap-1"
            >
              <Sparkles className="w-3.5 h-3.5" />
              {isGeneratingQuiz ? 'Generating...' : 'Generate & Play'}
            </button>
          </div>
        </div>
      </div>

      {/* Active Quiz Test Runner */}
      {activeQuiz ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div>
              <span className="text-[11px] font-bold text-blue-600 uppercase tracking-wider">
                {activeQuiz.category} &bull; {activeQuiz.level}
              </span>
              <h2 className="text-lg font-bold text-slate-900 mt-0.5">
                {activeQuiz.title}
              </h2>
            </div>

            <button
              onClick={() => setActiveQuiz(null)}
              className="text-xs text-slate-500 hover:text-slate-800 font-semibold cursor-pointer"
            >
              Exit Quiz
            </button>
          </div>

          {/* Quiz Body or Results */}
          {!isQuizSubmitted ? (
            <div className="space-y-6">
              {/* Question Navigation */}
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>
                  Question {currentQuestionIdx + 1} of {activeQuiz.questions.length}
                </span>
                <span>Reward: +{activeQuiz.xpReward} XP</span>
              </div>

              {/* Active Question Box */}
              {activeQuiz.questions[currentQuestionIdx] && (
                <div className="space-y-4">
                  <h3 className="text-base font-bold text-slate-900 leading-snug">
                    {activeQuiz.questions[currentQuestionIdx].question}
                  </h3>

                  {activeQuiz.questions[currentQuestionIdx].codeSnippet && (
                    <pre className="p-3.5 rounded-xl bg-slate-900 text-slate-100 font-mono text-xs overflow-x-auto border border-slate-800">
                      <code>{activeQuiz.questions[currentQuestionIdx].codeSnippet}</code>
                    </pre>
                  )}

                  {/* Options List */}
                  <div className="space-y-2.5 pt-2">
                    {activeQuiz.questions[currentQuestionIdx].options.map((opt, oIdx) => {
                      const isSelected = selectedAnswers[currentQuestionIdx] === oIdx;

                      return (
                        <button
                          key={oIdx}
                          onClick={() => handleSelectOption(currentQuestionIdx, oIdx)}
                          className={`w-full text-left p-3.5 rounded-xl text-xs font-semibold border transition-all flex items-center justify-between cursor-pointer ${
                            isSelected
                              ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                              : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100'
                          }`}
                        >
                          <span>{opt}</span>
                          {isSelected && <Check className="w-4 h-4 text-white" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Navigation Footer */}
              <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                <button
                  onClick={() => setCurrentQuestionIdx((prev) => Math.max(0, prev - 1))}
                  disabled={currentQuestionIdx === 0}
                  className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-semibold disabled:opacity-40"
                >
                  Previous
                </button>

                {currentQuestionIdx < activeQuiz.questions.length - 1 ? (
                  <button
                    onClick={() => setCurrentQuestionIdx((prev) => prev + 1)}
                    className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer"
                  >
                    Next Question
                  </button>
                ) : (
                  <button
                    onClick={handleSubmitQuiz}
                    className="px-6 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer"
                  >
                    Submit Quiz
                  </button>
                )}
              </div>
            </div>
          ) : (
            /* Results Screen */
            <div className="space-y-6 text-center py-4">
              <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto">
                <Award className="w-8 h-8" />
              </div>

              <div>
                <h3 className="text-2xl font-bold text-slate-900">
                  Quiz Completed!
                </h3>
                <p className="text-sm text-slate-500 mt-1">
                  You scored <strong className="text-emerald-600 font-bold">{score} / {activeQuiz.questions.length}</strong> ({Math.round((score / activeQuiz.questions.length) * 100)}%)
                </p>
              </div>

              {/* Explanations List */}
              <div className="space-y-4 text-left max-w-2xl mx-auto pt-4">
                <h4 className="text-sm font-bold text-slate-900">
                  Detailed Answer Key & Explanations:
                </h4>

                {activeQuiz.questions.map((q, idx) => {
                  const isCorrect = selectedAnswers[idx] === q.correctIndex;

                  return (
                    <div
                      key={q.id}
                      className={`p-4 rounded-xl border text-xs space-y-2 ${
                        isCorrect
                          ? 'bg-emerald-50 border-emerald-200'
                          : 'bg-rose-50 border-rose-200'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-bold text-slate-900">
                          {idx + 1}. {q.question}
                        </span>
                        {isCorrect ? (
                          <span className="text-emerald-700 font-bold flex items-center gap-1 flex-shrink-0">
                            <CheckCircle2 className="w-4 h-4" /> Correct
                          </span>
                        ) : (
                          <span className="text-rose-700 font-bold flex items-center gap-1 flex-shrink-0">
                            <XCircle className="w-4 h-4" /> Incorrect
                          </span>
                        )}
                      </div>

                      <div className="text-slate-600 text-[11px] leading-relaxed">
                        <strong>Explanation:</strong> {q.explanation}
                      </div>
                    </div>
                  );
                })}
              </div>

              <button
                onClick={() => startQuiz(activeQuiz)}
                className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-xs cursor-pointer transition-colors inline-flex items-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Retake Assessment
              </button>
            </div>
          )}
        </div>
      ) : (
        /* Quiz Catalog Cards */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {quizzes.map((quiz) => (
            <div
              key={quiz.id}
              className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-blue-600 uppercase tracking-wider text-[11px]">
                    {quiz.category}
                  </span>
                  <span className="bg-amber-50 text-amber-700 border border-amber-200 font-bold px-2 py-0.5 rounded text-[11px]">
                    +{quiz.xpReward} XP
                  </span>
                </div>

                <h3 className="text-base font-bold text-slate-900">
                  {quiz.title}
                </h3>

                <div className="flex items-center gap-4 text-xs text-slate-500">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    {quiz.durationMinutes} Mins
                  </span>
                  <span>&bull;</span>
                  <span>{quiz.questions.length} Questions</span>
                  <span>&bull;</span>
                  <span className="font-semibold text-slate-700">
                    Difficulty: {quiz.level}
                  </span>
                </div>
              </div>

              <button
                onClick={() => startQuiz(quiz)}
                className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs flex items-center justify-center gap-1.5 shadow-xs transition-colors cursor-pointer"
              >
                <Zap className="w-3.5 h-3.5 fill-current" />
                Start Assessment
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
