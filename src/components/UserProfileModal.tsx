import React, { useState } from 'react';
import {
  X,
  User,
  Shield,
  Palette,
  Settings,
  Building2,
  Check,
  Sparkles,
  Camera,
  Layers,
  Save,
  Globe,
  Bell,
  Award,
  Star,
  ExternalLink,
  LogIn
} from 'lucide-react';
import { UserRole, CourseTier, UserProfile, CourseCompletionBadge } from '../types';

interface UserProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  userRole: UserRole;
  onChangeRole: (newRole: UserRole) => void;
  userTier: CourseTier;
  currentUser?: UserProfile;
  earnedBadges?: CourseCompletionBadge[];
  onOpenPricing: () => void;
  onOpenAuthModal?: () => void;
  onViewBadgeCertificate?: (badge: CourseCompletionBadge) => void;
}

export const UserProfileModal: React.FC<UserProfileModalProps> = ({
  isOpen,
  onClose,
  userRole,
  onChangeRole,
  userTier,
  currentUser,
  earnedBadges = [],
  onOpenPricing,
  onOpenAuthModal,
  onViewBadgeCertificate,
}) => {
  const [userName, setUserName] = useState(currentUser?.name || 'Alex Rivera');
  const [userEmail, setUserEmail] = useState(currentUser?.email || 'alex.rivera@gainstars.in');
  const [targetGoal, setTargetGoal] = useState(currentUser?.targetTrack || 'Full Stack React 19 & AI Engineer Track');
  const [whiteLabelBrandName, setWhiteLabelBrandName] = useState('Gainstars Academy');
  const [savedSuccess, setSavedSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
      onClose();
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white border border-slate-200 rounded-3xl w-full max-w-xl max-h-[90vh] flex flex-col overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-blue-600 text-white shadow-sm">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">
                Student Profile & Gainstars Credentials
              </h2>
              <p className="text-xs text-blue-300">
                Official Account &bull; Gainstars.in &bull; ID: {currentUser?.studentId || 'GS-STU-88204'}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body Form */}
        <form onSubmit={handleSave} className="p-6 overflow-y-auto space-y-5 text-xs bg-slate-50/50">
          {/* Avatar & Role Profile Header */}
          <div className="flex flex-col sm:flex-row items-center gap-4 p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
            <div className="relative">
              <img
                src={currentUser?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"}
                alt="Profile"
                className="w-16 h-16 rounded-2xl object-cover ring-2 ring-blue-500/20"
              />
              <button
                type="button"
                className="absolute -bottom-1 -right-1 p-1.5 rounded-lg bg-blue-600 text-white hover:bg-blue-700 shadow-xs"
              >
                <Camera className="w-3 h-3" />
              </button>
            </div>

            <div className="flex-1 space-y-1 text-center sm:text-left">
              <div className="flex items-center justify-center sm:justify-start gap-2">
                <h3 className="text-sm font-bold text-slate-900">{userName}</h3>
                <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-amber-50 text-amber-700 border border-amber-200">
                  {userTier} Member
                </span>
              </div>
              <p className="text-slate-500">{userEmail}</p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={onOpenPricing}
                  className="text-[11px] text-blue-600 hover:underline font-semibold"
                >
                  Manage Membership Tier &rarr;
                </button>
                {onOpenAuthModal && (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenAuthModal();
                    }}
                    className="text-[11px] text-purple-600 hover:underline font-semibold flex items-center gap-1"
                  >
                    <LogIn className="w-3 h-3" />
                    Switch / Register Account
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Earned Badges & Certificates Quick Ledger */}
          {earnedBadges.length > 0 && (
            <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900 flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-amber-500" />
                  Earned Course Completion Badges ({earnedBadges.length})
                </span>
                <span className="text-[10px] text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100">
                  Verified
                </span>
              </div>

              <div className="space-y-2">
                {earnedBadges.map((b) => (
                  <div
                    key={b.id}
                    className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-lg bg-blue-600 text-white flex items-center justify-center text-xs font-bold">
                        <Star className="w-3.5 h-3.5 fill-current text-amber-300" />
                      </div>
                      <div>
                        <div className="font-bold text-slate-800 text-xs">
                          {b.badgeName}
                        </div>
                        <div className="text-[10px] text-slate-400 font-mono">
                          ID: {b.credentialId} &bull; {b.grade}
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        if (onViewBadgeCertificate) onViewBadgeCertificate(b);
                      }}
                      className="px-2.5 py-1 rounded-lg bg-white hover:bg-blue-50 text-blue-700 border border-slate-200 text-[11px] font-semibold transition-colors cursor-pointer"
                    >
                      View Cert
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Persona Role Switcher */}
          <div className="space-y-1.5">
            <label className="font-semibold text-slate-700 flex items-center gap-1.5">
              <Shield className="w-4 h-4 text-blue-600" /> Switch Active Persona Mode:
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { role: 'student', label: '🎓 Student Learner' },
                { role: 'tutor', label: '👨‍🏫 Instructor / Tutor' },
                { role: 'parent', label: '🛡️ Parent Oversight' },
              ].map((item) => (
                <button
                  key={item.role}
                  type="button"
                  onClick={() => onChangeRole(item.role as UserRole)}
                  className={`p-2.5 rounded-xl border font-bold text-xs transition-colors cursor-pointer ${
                    userRole === item.role
                      ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Personalization: Learning Goal */}
          <div className="space-y-1.5">
            <label className="font-semibold text-slate-700">Target Technology Career Goal:</label>
            <input
              type="text"
              value={targetGoal}
              onChange={(e) => setTargetGoal(e.target.value)}
              className="w-full bg-white text-slate-900 border border-slate-200 p-2.5 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:outline-none"
            />
          </div>

          {/* White-label / Commercial Resale Personalization */}
          <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-900 flex items-center gap-1.5">
                <Building2 className="w-4 h-4 text-blue-600" />
                Academy Organization & Domain
              </span>
              <span className="text-[10px] bg-blue-50 text-blue-700 border border-blue-200 px-1.5 py-0.5 rounded font-bold">
                Gainstars.in
              </span>
            </div>
            <p className="text-slate-600 text-[11px]">
              Powered by Gainstars (gainstars.in) for coding masterclasses, live mentorship & verified certifications.
            </p>
            <input
              type="text"
              value={whiteLabelBrandName}
              onChange={(e) => setWhiteLabelBrandName(e.target.value)}
              placeholder="Gainstars Academy"
              className="w-full bg-slate-50 text-slate-900 border border-slate-200 p-2 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
            />
          </div>

          {/* Footer Save */}
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 rounded-xl bg-slate-100 text-slate-700 font-semibold hover:bg-slate-200 transition-colors cursor-pointer"
            >
              Close
            </button>
            <button
              type="submit"
              className="flex-1 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-xs transition-colors cursor-pointer flex items-center justify-center gap-1.5"
            >
              <Save className="w-4 h-4" />
              {savedSuccess ? 'Saved Preferences!' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
