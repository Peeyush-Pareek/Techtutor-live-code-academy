import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  BookOpen,
  Calendar,
  Clock,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  Award,
  Play,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Zap,
  X,
  CreditCard,
  Plus,
} from 'lucide-react';
import { Course, CourseEnrollment } from '../types';
import { api } from '../services/api';

interface MyEnrollmentsModalProps {
  isOpen: boolean;
  onClose: () => void;
  courses: Course[];
  onOpenCourse: (course: Course) => void;
  onRenewCourse: (course: Course) => void;
}

export const MyEnrollmentsModal: React.FC<MyEnrollmentsModalProps> = ({
  isOpen,
  onClose,
  courses,
  onOpenCourse,
  onRenewCourse,
}) => {
  const [enrollments, setEnrollments] = useState<CourseEnrollment[]>([]);
  const [loading, setLoading] = useState(true);
  const [extendingId, setExtendingId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const fetchEnrollments = async () => {
    try {
      setLoading(true);
      const data = await api.enrollments.getAll('stud-1');
      setEnrollments(data);
    } catch (err) {
      console.error('Failed to fetch student enrollments:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchEnrollments();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleExtendDuration = async (enrollmentId: string, days: number) => {
    try {
      setExtendingId(enrollmentId);
      const updated = await api.enrollments.extend(enrollmentId, days);
      setEnrollments((prev) => prev.map((e) => (e.id === enrollmentId ? updated : e)));
      setToastMessage(`🎉 Access extended by ${days} days! Valid until ${new Date(updated.expiresAt).toLocaleDateString()}`);
      setTimeout(() => setToastMessage(null), 4000);
    } catch (err) {
      console.error('Failed to extend enrollment:', err);
    } finally {
      setExtendingId(null);
    }
  };

  const calculateDaysLeft = (expiresAt: string) => {
    const diff = new Date(expiresAt).getTime() - new Date().getTime();
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
        className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-4xl shadow-2xl overflow-hidden my-8"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 bg-gradient-to-r from-blue-900/30 to-slate-900 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-white">My Course Access & Subscriptions</h2>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-semibold border border-emerald-500/30">
                  {enrollments.filter((e) => e.status === 'active' || e.status === 'expiring_soon').length} Active
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Manage your allocated course periods, track expiration countdowns, and renew access.
              </p>
            </div>
          </div>

          <button
            id="close-enrollments-btn"
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Toast Notification */}
        {toastMessage && (
          <div className="bg-emerald-500/20 border-b border-emerald-500/40 px-6 py-2.5 text-xs text-emerald-200 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>{toastMessage}</span>
          </div>
        )}

        {/* Content Body */}
        <div className="p-6 space-y-5">
          {loading ? (
            <div className="py-16 text-center text-slate-400">
              <div className="w-8 h-8 rounded-full border-2 border-blue-500 border-t-transparent animate-spin mx-auto mb-3" />
              <p className="text-xs">Loading your allocated course licenses...</p>
            </div>
          ) : enrollments.length === 0 ? (
            <div className="py-16 text-center space-y-3 bg-slate-950/40 rounded-xl border border-slate-800 p-8">
              <BookOpen className="w-12 h-12 text-slate-600 mx-auto" />
              <h3 className="text-base font-semibold text-white">No Course Allocations Yet</h3>
              <p className="text-xs text-slate-400 max-w-sm mx-auto">
                Explore our catalog or take the AI Course Advisor quiz to enroll and start your coding journey.
              </p>
            </div>
          ) : (
            <div className="space-y-3.5">
              {enrollments.map((item) => {
                const daysLeft = calculateDaysLeft(item.expiresAt);
                const isExpired = daysLeft <= 0 || item.status === 'expired' || item.status === 'revoked';
                const isExpiringSoon = daysLeft > 0 && daysLeft <= 7;
                const matchedCourse = courses.find((c) => c.id === item.courseId);

                return (
                  <div
                    key={item.id}
                    className={`p-4 rounded-xl border transition-all flex flex-col md:flex-row items-start md:items-center justify-between gap-4 ${
                      isExpired
                        ? 'bg-rose-950/15 border-rose-800/40 text-slate-400'
                        : isExpiringSoon
                        ? 'bg-amber-950/20 border-amber-500/40 text-slate-200'
                        : 'bg-slate-800/50 border-slate-700/80 text-slate-200 hover:border-slate-600'
                    }`}
                  >
                    {/* Course Thumbnail & Meta */}
                    <div className="flex items-center gap-4 flex-1">
                      <img
                        src={item.courseThumbnail || matchedCourse?.thumbnail}
                        alt={item.courseTitle}
                        className="w-20 h-16 object-cover rounded-lg border border-slate-700 shrink-0"
                      />
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <h4 className="font-semibold text-sm text-white">{item.courseTitle}</h4>
                        </div>
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3 text-blue-400" />
                            Allocated: {new Date(item.enrolledAt).toLocaleDateString()}
                          </span>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3 text-slate-400" />
                            Expires: {new Date(item.expiresAt).toLocaleDateString()}
                          </span>
                        </div>

                        {/* Progress bar */}
                        <div className="flex items-center gap-2 pt-1">
                          <div className="w-36 h-1.5 bg-slate-700 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-blue-500 rounded-full"
                              style={{ width: `${item.progressPct || 0}%` }}
                            />
                          </div>
                          <span className="text-[11px] text-slate-400 font-medium">{item.progressPct || 0}% completed</span>
                        </div>
                      </div>
                    </div>

                    {/* Status Badge & Actions */}
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 w-full md:w-auto justify-end border-t md:border-t-0 pt-3 md:pt-0 border-slate-700/50">
                      {/* Badge */}
                      {isExpired ? (
                        <span className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 font-bold text-xs border border-rose-500/30 flex items-center gap-1">
                          <AlertTriangle className="w-3.5 h-3.5" />
                          Access Expired
                        </span>
                      ) : isExpiringSoon ? (
                        <span className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 font-bold text-xs border border-amber-500/30 flex items-center gap-1 animate-pulse">
                          <Clock className="w-3.5 h-3.5" />
                          {daysLeft} Day{daysLeft > 1 ? 's' : ''} Remaining
                        </span>
                      ) : (
                        <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 font-bold text-xs border border-emerald-500/30 flex items-center gap-1">
                          <ShieldCheck className="w-3.5 h-3.5" />
                          {daysLeft} Days Active Access
                        </span>
                      )}

                      {/* Action Buttons */}
                      <div className="flex items-center gap-2">
                        {isExpired ? (
                          <button
                            id={`renew-course-${item.id}`}
                            onClick={() => {
                              if (matchedCourse) onRenewCourse(matchedCourse);
                              else handleExtendDuration(item.id, 90);
                            }}
                            className="px-3 py-1.5 bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs rounded-lg transition-all flex items-center gap-1.5 shadow-md shadow-rose-600/20"
                          >
                            <RefreshCw className="w-3.5 h-3.5" />
                            Renew 90-Day Access
                          </button>
                        ) : (
                          <>
                            {/* Extend Quick Dropdown */}
                            <button
                              id={`extend-course-${item.id}`}
                              disabled={extendingId === item.id}
                              onClick={() => handleExtendDuration(item.id, 30)}
                              className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 text-xs font-medium rounded-lg transition-colors flex items-center gap-1"
                              title="Add 30 Days to Course License"
                            >
                              <Plus className="w-3.5 h-3.5 text-blue-400" />
                              +30 Days
                            </button>

                            <button
                              id={`open-course-${item.id}`}
                              onClick={() => {
                                if (matchedCourse) {
                                  onOpenCourse(matchedCourse);
                                  onClose();
                                }
                              }}
                              className="px-4 py-1.5 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs rounded-lg transition-all flex items-center gap-1.5 shadow-md shadow-blue-500/20"
                            >
                              <Play className="w-3 h-3 fill-current" />
                              Study Now
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-slate-950/60 border-t border-slate-800 flex flex-wrap items-center justify-between text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Need more time? Contact your course mentor or renew your Gold Star subscription.</span>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs font-semibold"
          >
            Close
          </button>
        </div>
      </motion.div>
    </div>
  );
};
