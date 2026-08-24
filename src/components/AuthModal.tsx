import React, { useState } from 'react';
import {
  User,
  Mail,
  Lock,
  Sparkles,
  CheckCircle2,
  X,
  ArrowRight,
  BookOpen,
  Code2,
  GraduationCap,
  Shield,
  Star
} from 'lucide-react';
import { UserProfile, UserRole, CourseTier } from '../types';
import confetti from 'canvas-confetti';
import { GainstarsLogo } from './GainstarsLogo';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: UserProfile;
  onAuthSuccess: (updatedUser: UserProfile) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  onAuthSuccess,
}) => {
  const [mode, setMode] = useState<'register' | 'login'>('register');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [targetTrack, setTargetTrack] = useState('Full Stack Web & AI');
  const [experienceLevel, setExperienceLevel] = useState('Beginner / Intermediate');
  const [isLoading, setIsLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  if (!isOpen) return null;

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !fullName) return;

    setIsLoading(true);
    setTimeout(() => {
      const newStudentId = `GS-STU-${Math.floor(10000 + Math.random() * 90000)}`;
      const newUser: UserProfile = {
        ...currentUser,
        id: `user-${Date.now()}`,
        name: fullName,
        email: email,
        studentId: newStudentId,
        targetTrack: targetTrack,
        role: 'student',
        starPoints: currentUser.starPoints + 200, // +200 Welcome Bonus
      };

      setIsLoading(false);
      setSuccessMessage(`Welcome to Gainstars Academy, ${fullName}! Your Student ID is ${newStudentId}`);
      
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
        });
      } catch (e) {
        // Safe fallback
      }

      setTimeout(() => {
        onAuthSuccess(newUser);
        onClose();
        setSuccessMessage('');
      }, 1400);
    }, 600);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsLoading(true);
    setTimeout(() => {
      const updatedUser: UserProfile = {
        ...currentUser,
        email: email,
        name: email.split('@')[0].replace('.', ' ').toUpperCase(),
      };
      setIsLoading(false);
      setSuccessMessage(`Welcome back! Successfully logged in with ${email}`);
      setTimeout(() => {
        onAuthSuccess(updatedUser);
        onClose();
        setSuccessMessage('');
      }, 1000);
    }, 500);
  };

  const handleQuickDemoUser = (name: string, mail: string, track: string, tier: CourseTier) => {
    const demoUser: UserProfile = {
      ...currentUser,
      name,
      email: mail,
      targetTrack: track,
      tier,
    };
    onAuthSuccess(demoUser);
    onClose();
  };

  return (
    <div
      id="auth-modal-overlay"
      className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
    >
      <div className="bg-white rounded-3xl max-w-lg w-full shadow-2xl border border-slate-200 overflow-hidden my-8 animate-in fade-in zoom-in-95 duration-200">
        {/* Header with Gainstars Brand */}
        <div className="bg-slate-900 text-white p-6 sm:p-8 relative overflow-hidden border-b border-slate-800">
          <div className="absolute top-0 right-0 p-4">
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="mb-3">
            <GainstarsLogo variant="light" size="md" />
          </div>

          <p className="text-xs sm:text-sm text-slate-300">
            Join thousands of aspiring developers learning with live mentorship, interactive masterclasses, and verified completion badges.
          </p>

          {/* Toggle Tabs */}
          <div className="mt-6 flex bg-slate-800/80 p-1 rounded-xl border border-slate-700">
            <button
              onClick={() => setMode('register')}
              className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                mode === 'register'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Student Registration
            </button>
            <button
              onClick={() => setMode('login')}
              className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                mode === 'login'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Sign In via Email
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 space-y-6">
          {successMessage ? (
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-2">
              <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
              <div className="text-sm font-bold text-emerald-900">
                {successMessage}
              </div>
              <p className="text-xs text-emerald-700">
                Synchronizing your Gainstars badges & dashboard...
              </p>
            </div>
          ) : (
            <>
              {mode === 'register' ? (
                <form onSubmit={handleRegister} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Full Name
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Alex Rivera"
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-hidden bg-slate-50"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Student Email Address
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="e.g. alex@gainstars.in"
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-hidden bg-slate-50"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Target Career Track
                      </label>
                      <select
                        value={targetTrack}
                        onChange={(e) => setTargetTrack(e.target.value)}
                        className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold bg-slate-50 focus:ring-2 focus:ring-blue-500 outline-hidden"
                      >
                        <option value="Full Stack Web & AI">Full Stack Web & AI</option>
                        <option value="Python & Generative AI">Python & GenAI</option>
                        <option value="Data Structures & Algorithms">FAANG DSA & Logic</option>
                        <option value="Cloud & DevOps Mastery">Cloud & DevOps</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Experience Level
                      </label>
                      <select
                        value={experienceLevel}
                        onChange={(e) => setExperienceLevel(e.target.value)}
                        className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold bg-slate-50 focus:ring-2 focus:ring-blue-500 outline-hidden"
                      >
                        <option value="Beginner">Beginner (New to Code)</option>
                        <option value="Intermediate">Intermediate</option>
                        <option value="Advanced">Advanced / Working Dev</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Create Password
                    </label>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                      <input
                        type="password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-hidden bg-slate-50"
                      />
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer disabled:opacity-50"
                    >
                      {isLoading ? (
                        <span>Creating Student Profile...</span>
                      ) : (
                        <>
                          <Sparkles className="w-4 h-4 text-amber-400" />
                          <span>Register as Gainstars Student (+200 Star XP)</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              ) : (
                <form onSubmit={handleLogin} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Your Email Address
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="student@gainstars.in"
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-hidden bg-slate-50"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Password
                    </label>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                      <input
                        type="password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-hidden bg-slate-50"
                      />
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer disabled:opacity-50"
                    >
                      {isLoading ? 'Signing In...' : 'Sign In to Student Account'}
                    </button>
                  </div>
                </form>
              )}

              {/* Quick 1-Click Demo Profiles */}
              <div className="pt-4 border-t border-slate-100">
                <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-3">
                  Or Test with Demo Student Personas:
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      handleQuickDemoUser(
                        'Alex Rivera',
                        'alex.rivera@gainstars.in',
                        'Full Stack React 19 & AI Track',
                        'gold'
                      )
                    }
                    className="p-2.5 rounded-xl bg-slate-50 hover:bg-blue-50 border border-slate-200 hover:border-blue-200 text-left transition-colors cursor-pointer"
                  >
                    <div className="text-xs font-bold text-slate-800">Alex Rivera</div>
                    <div className="text-[10px] text-blue-600 font-medium">Gold Star (3 Badges)</div>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      handleQuickDemoUser(
                        'Priya Sharma',
                        'priya.sharma@gainstars.in',
                        'Python & AI Engineering Track',
                        'premium'
                      )
                    }
                    className="p-2.5 rounded-xl bg-slate-50 hover:bg-purple-50 border border-slate-200 hover:border-purple-200 text-left transition-colors cursor-pointer"
                  >
                    <div className="text-xs font-bold text-slate-800">Priya Sharma</div>
                    <div className="text-[10px] text-purple-600 font-medium">Pro Star (AI Focused)</div>
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
