import React, { useState, useEffect } from 'react';
import {
  ShieldAlert,
  Users,
  CheckCircle2,
  XCircle,
  Clock,
  DollarSign,
  CreditCard,
  BookOpen,
  Megaphone,
  TrendingUp,
  RotateCcw,
  Sparkles,
  ExternalLink,
  Plus,
  Edit2,
  Trash2,
  Eye,
  Video,
  Github,
  Linkedin,
  Filter,
  Search,
  Check,
  AlertTriangle,
  RefreshCw,
  Send,
  Building,
  Tag,
  Smartphone,
  Calendar,
  Layers,
  Rocket,
  Download,
} from 'lucide-react';
import {
  TutorProfile,
  PaymentTransaction,
  Course,
  PlatformAnnouncement,
  AdminStats,
  PlatformCustomization,
  CourseEnrollment,
  CouponCode,
} from '../types';
import { api } from '../services/api';

interface AdminPortalViewProps {
  onRefreshAllData?: () => void;
}

export function AdminPortalView({ onRefreshAllData }: AdminPortalViewProps) {
  const [activeTab, setActiveTab] = useState<
    'tutors' | 'allocations' | 'coupons' | 'mobile_app' | 'payments' | 'courses' | 'announcements'
  >('tutors');

  // Data states
  const [tutors, setTutors] = useState<TutorProfile[]>([]);
  const [transactions, setTransactions] = useState<PaymentTransaction[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [announcements, setAnnouncements] = useState<PlatformAnnouncement[]>([]);
  const [enrollments, setEnrollments] = useState<CourseEnrollment[]>([]);
  const [coupons, setCoupons] = useState<CouponCode[]>([]);
  const [adminStats, setAdminStats] = useState<AdminStats | null>(null);
  const [settings, setSettings] = useState<PlatformCustomization | null>(null);

  const [loading, setLoading] = useState(true);
  const [tutorFilter, setTutorFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('pending');
  const [searchQuery, setSearchQuery] = useState('');

  // Selected tutor for action
  const [selectedTutorForReview, setSelectedTutorForReview] = useState<TutorProfile | null>(null);
  const [actionNotes, setActionNotes] = useState('');
  const [rejectionReason, setRejectionReason] = useState('');
  const [isProcessingAction, setIsProcessingAction] = useState(false);

  // New Announcement Modal / State
  const [newAnnTitle, setNewAnnTitle] = useState('');
  const [newAnnMessage, setNewAnnMessage] = useState('');
  const [newAnnType, setNewAnnType] = useState<'info' | 'success' | 'warning' | 'urgent'>('info');

  // New Course Allocation State
  const [allocStudentEmail, setAllocStudentEmail] = useState('');
  const [allocStudentName, setAllocStudentName] = useState('');
  const [allocCourseId, setAllocCourseId] = useState('');
  const [allocDurationDays, setAllocDurationDays] = useState(90);
  const [allocPricePaid, setAllocPricePaid] = useState(0);
  const [isAllocating, setIsAllocating] = useState(false);
  const [allocationSuccessMsg, setAllocationSuccessMsg] = useState('');

  // New Coupon State
  const [newCouponCode, setNewCouponCode] = useState('');
  const [newCouponDiscountPct, setNewCouponDiscountPct] = useState(20);
  const [newCouponDesc, setNewCouponDesc] = useState('');
  const [newCouponMaxUses, setNewCouponMaxUses] = useState(100);

  // Load all admin data
  const loadAdminData = async () => {
    setLoading(true);
    try {
      const [tutorsData, txData, coursesData, annData, statsData, settingsData, enrollmentsData, couponsData] =
        await Promise.all([
          api.tutors.getAll('admin'),
          api.payments.getHistory(),
          api.courses.getAll(),
          api.announcements.getAll(),
          api.admin.getStats(),
          api.admin.getSettings(),
          api.enrollments.getAll(),
          api.coupons.getAll(),
        ]);

      setTutors(tutorsData);
      setTransactions(txData);
      setCourses(coursesData);
      setAnnouncements(annData);
      setAdminStats(statsData);
      setSettings(settingsData);
      setEnrollments(enrollmentsData);
      setCoupons(couponsData);
      if (coursesData.length > 0 && !allocCourseId) {
        setAllocCourseId(coursesData[0].id);
      }
    } catch (err) {
      console.error('Failed to load admin data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAdminData();
  }, []);

  // Handle Tutor Approval / Rejection
  const handleUpdateTutorStatus = async (
    tutorId: string,
    status: 'approved' | 'rejected' | 'suspended'
  ) => {
    setIsProcessingAction(true);
    try {
      const updated = await api.tutors.updateApproval(
        tutorId,
        status,
        actionNotes,
        rejectionReason
      );

      setTutors((prev) =>
        prev.map((t) => (t.id === tutorId ? { ...t, ...updated } : t))
      );

      setSelectedTutorForReview(null);
      setActionNotes('');
      setRejectionReason('');

      const newStats = await api.admin.getStats();
      setAdminStats(newStats);

      if (onRefreshAllData) onRefreshAllData();
    } catch (err: any) {
      alert('Error updating tutor status: ' + err.message);
    } finally {
      setIsProcessingAction(false);
    }
  };

  // Handle Manual Course Allocation
  const handleAllocateCourse = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!allocStudentEmail.trim() || !allocCourseId) return;

    setIsAllocating(true);
    try {
      const studentId = `stud-${allocStudentEmail.replace(/[^a-zA-Z0-9]/g, '').toLowerCase()}`;
      const result = await api.enrollments.allocate({
        studentId,
        studentName: allocStudentName.trim() || allocStudentEmail.split('@')[0],
        studentEmail: allocStudentEmail.trim(),
        courseId: allocCourseId,
        accessDurationDays: Number(allocDurationDays),
        pricePaid: Number(allocPricePaid),
      });

      setEnrollments((prev) => [result, ...prev.filter((e) => e.id !== result.id)]);
      setAllocationSuccessMsg(`✅ Successfully allocated ${allocDurationDays} days access to ${allocStudentEmail}!`);
      setAllocStudentEmail('');
      setAllocStudentName('');
      setTimeout(() => setAllocationSuccessMsg(''), 4000);
      if (onRefreshAllData) onRefreshAllData();
    } catch (err: any) {
      alert('Failed to allocate course: ' + err.message);
    } finally {
      setIsAllocating(false);
    }
  };

  // Handle Extend Enrollment
  const handleExtendEnrollment = async (enrollmentId: string, days: number) => {
    try {
      const updated = await api.enrollments.extend(enrollmentId, days);
      setEnrollments((prev) => prev.map((e) => (e.id === enrollmentId ? updated : e)));
    } catch (err: any) {
      alert('Failed to extend enrollment: ' + err.message);
    }
  };

  // Handle Revoke Enrollment
  const handleRevokeEnrollment = async (enrollmentId: string) => {
    if (!confirm('Are you sure you want to revoke this student access immediately?')) return;
    try {
      await api.enrollments.revoke(enrollmentId);
      setEnrollments((prev) =>
        prev.map((e) => (e.id === enrollmentId ? { ...e, status: 'revoked' } : e))
      );
    } catch (err: any) {
      alert('Failed to revoke: ' + err.message);
    }
  };

  // Handle Create Coupon
  const handleCreateCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCouponCode.trim()) return;

    try {
      const created = await api.coupons.create({
        code: newCouponCode,
        discountPct: Number(newCouponDiscountPct),
        description: newCouponDesc || `${newCouponDiscountPct}% Admin Promo Code`,
        maxUses: Number(newCouponMaxUses),
      });
      setCoupons((prev) => [created, ...prev]);
      setNewCouponCode('');
      setNewCouponDesc('');
    } catch (err: any) {
      alert('Failed to create coupon: ' + err.message);
    }
  };

  // Handle Toggle Coupon
  const handleToggleCoupon = async (couponId: string) => {
    try {
      const active = await api.coupons.toggle(couponId);
      setCoupons((prev) =>
        prev.map((c) => (c.id === couponId ? { ...c, active } : c))
      );
    } catch (err: any) {
      alert('Failed to toggle coupon: ' + err.message);
    }
  };

  // Handle Delete Coupon
  const handleDeleteCoupon = async (couponId: string) => {
    if (!confirm('Delete this coupon code?')) return;
    try {
      await api.coupons.delete(couponId);
      setCoupons((prev) => prev.filter((c) => c.id !== couponId));
    } catch (err: any) {
      alert('Failed to delete coupon: ' + err.message);
    }
  };

  // Handle Refund
  const handleRefundTransaction = async (txId: string) => {
    if (!confirm('Are you sure you want to process a full refund for this transaction?')) return;
    try {
      const refunded = await api.payments.refund(txId, 'Customer requested / Admin approved');
      setTransactions((prev) =>
        prev.map((t) => (t.id === txId ? { ...t, status: 'refunded' } : t))
      );
      const newStats = await api.admin.getStats();
      setAdminStats(newStats);
    } catch (err: any) {
      alert('Refund failed: ' + err.message);
    }
  };

  // Handle Publish Announcement
  const handleCreateAnnouncement = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAnnTitle.trim()) return;

    try {
      const created = await api.announcements.create({
        title: newAnnTitle,
        message: newAnnMessage,
        type: newAnnType,
      });

      setAnnouncements((prev) => [created, ...prev]);
      setNewAnnTitle('');
      setNewAnnMessage('');
      if (onRefreshAllData) onRefreshAllData();
    } catch (err: any) {
      alert('Failed to publish announcement: ' + err.message);
    }
  };

  // Filtered tutors
  const filteredTutors = tutors.filter((t) => {
    const matchesFilter =
      tutorFilter === 'all'
        ? true
        : tutorFilter === 'pending'
        ? t.approvalStatus === 'pending_approval'
        : tutorFilter === 'approved'
        ? t.approvalStatus === 'approved'
        : t.approvalStatus === 'rejected' || t.approvalStatus === 'suspended';

    const matchesSearch =
      t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.skills.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase())) ||
      t.title.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  const pendingTutorsCount = tutors.filter((t) => t.approvalStatus === 'pending_approval').length;
  const approvedTutorsCount = tutors.filter((t) => t.approvalStatus === 'approved').length;

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 border border-slate-800 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-md bg-blue-500/20 text-blue-400 font-mono text-xs font-bold border border-blue-500/30">
                SUPER ADMIN CONTROLLER
              </span>
              <span className="text-xs text-slate-400">Authenticated as Platform Owner</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
              Gainstars TechStudio Control Center
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
              Manage tutor onboarding, student course allocation with limited period access, coupon promotions, mobile app publishing, and financial ledgers.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={loadAdminData}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-semibold border border-slate-700 flex items-center gap-2 transition-colors cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Sync Live Database</span>
            </button>
          </div>
        </div>

        {/* Global KPI Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-6 border-t border-slate-800/80">
          <div className="bg-slate-800/50 p-3.5 rounded-xl border border-slate-700/50">
            <div className="text-[11px] font-semibold text-slate-400 flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-amber-400" />
              Pending Tutor Applications
            </div>
            <div className="text-xl sm:text-2xl font-black text-amber-400 mt-1">
              {pendingTutorsCount} <span className="text-xs text-slate-400 font-normal">candidates</span>
            </div>
          </div>

          <div className="bg-slate-800/50 p-3.5 rounded-xl border border-slate-700/50">
            <div className="text-[11px] font-semibold text-slate-400 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-blue-400" />
              Allocated Student Licenses
            </div>
            <div className="text-xl sm:text-2xl font-black text-blue-400 mt-1">
              {enrollments.length} <span className="text-xs text-slate-400 font-normal">enrolled</span>
            </div>
          </div>

          <div className="bg-slate-800/50 p-3.5 rounded-xl border border-slate-700/50">
            <div className="text-[11px] font-semibold text-slate-400 flex items-center gap-1.5">
              <DollarSign className="w-3.5 h-3.5 text-emerald-400" />
              Total Payment Volume
            </div>
            <div className="text-xl sm:text-2xl font-black text-white mt-1">
              ${adminStats?.totalRevenue || 4280}
            </div>
          </div>

          <div className="bg-slate-800/50 p-3.5 rounded-xl border border-slate-700/50">
            <div className="text-[11px] font-semibold text-slate-400 flex items-center gap-1.5">
              <TrendingUp className="w-3.5 h-3.5 text-purple-400" />
              Platform Net Cut
            </div>
            <div className="text-xl sm:text-2xl font-black text-purple-300 mt-1">
              ${adminStats?.platformNetRevenue || 642}
            </div>
          </div>
        </div>
      </div>

      {/* Main Tab Navigation */}
      <div className="flex items-center gap-2 border-b border-slate-200 overflow-x-auto pb-1">
        <button
          onClick={() => setActiveTab('tutors')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
            activeTab === 'tutors'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>Tutor Approvals</span>
          {pendingTutorsCount > 0 && (
            <span className="px-1.5 py-0.2 rounded-full bg-amber-400 text-slate-950 font-black text-[10px]">
              {pendingTutorsCount}
            </span>
          )}
        </button>

        <button
          onClick={() => setActiveTab('allocations')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
            activeTab === 'allocations'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
          }`}
        >
          <Clock className="w-4 h-4" />
          <span>Course Allocations & Validity</span>
          <span className="text-[10px] text-slate-400">({enrollments.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('coupons')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
            activeTab === 'coupons'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
          }`}
        >
          <Tag className="w-4 h-4" />
          <span>Coupons & Promos</span>
          <span className="text-[10px] text-slate-400">({coupons.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('mobile_app')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
            activeTab === 'mobile_app'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
          }`}
        >
          <Smartphone className="w-4 h-4" />
          <span>Mobile App Store Publishing</span>
        </button>

        <button
          onClick={() => setActiveTab('payments')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
            activeTab === 'payments'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
          }`}
        >
          <CreditCard className="w-4 h-4" />
          <span>Payment Gateway & Ledger</span>
          <span className="text-[10px] text-slate-400">({transactions.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('courses')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
            activeTab === 'courses'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>Course Catalog</span>
        </button>

        <button
          onClick={() => setActiveTab('announcements')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
            activeTab === 'announcements'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
          }`}
        >
          <Megaphone className="w-4 h-4" />
          <span>Live Broadcasts</span>
        </button>
      </div>

      {/* ---------------- TAB 1: TUTOR APPROVAL QUEUE ---------------- */}
      {activeTab === 'tutors' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white p-3.5 rounded-xl border border-slate-200 shadow-2xs">
            <div className="flex items-center gap-1.5 w-full sm:w-auto">
              <button
                onClick={() => setTutorFilter('pending')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  tutorFilter === 'pending'
                    ? 'bg-amber-100 text-amber-900 border border-amber-300'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                ⏳ Pending Review ({pendingTutorsCount})
              </button>
              <button
                onClick={() => setTutorFilter('approved')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  tutorFilter === 'approved'
                    ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                ✅ Approved Mentors ({approvedTutorsCount})
              </button>
              <button
                onClick={() => setTutorFilter('all')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  tutorFilter === 'all'
                    ? 'bg-blue-100 text-blue-900 border border-blue-300'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                All Applications ({tutors.length})
              </button>
            </div>

            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Search by tutor name or skills..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 text-xs border border-slate-200 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {filteredTutors.map((tutor) => (
              <div
                key={tutor.id}
                className={`bg-white rounded-2xl p-5 border transition-all ${
                  tutor.approvalStatus === 'pending_approval'
                    ? 'border-amber-300 bg-amber-50/20 shadow-xs'
                    : 'border-slate-200'
                }`}
              >
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <img
                      src={tutor.avatar}
                      alt={tutor.name}
                      className="w-14 h-14 rounded-2xl object-cover border-2 border-white shadow-xs shrink-0"
                    />
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h3 className="text-base font-bold text-slate-900">{tutor.name}</h3>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                            tutor.approvalStatus === 'approved'
                              ? 'bg-emerald-100 text-emerald-800'
                              : tutor.approvalStatus === 'pending_approval'
                              ? 'bg-amber-100 text-amber-800 animate-pulse'
                              : 'bg-rose-100 text-rose-800'
                          }`}
                        >
                          {tutor.approvalStatus.replace('_', ' ')}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 font-medium">{tutor.title}</p>
                      <p className="text-xs text-slate-500 line-clamp-2 max-w-xl">{tutor.bio}</p>

                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {tutor.skills.map((skill, i) => (
                          <span
                            key={i}
                            className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[10px] font-medium"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 shrink-0 pt-3 md:pt-0 border-t md:border-t-0 border-slate-100 w-full md:w-auto justify-end">
                    <div className="text-right sm:mr-2">
                      <div className="text-sm font-bold text-slate-900">${tutor.hourlyRate}/hr</div>
                      <div className="text-[10px] text-slate-400">{tutor.experienceYears}y Experience</div>
                    </div>

                    {tutor.approvalStatus === 'pending_approval' ? (
                      <div className="flex items-center gap-2 w-full sm:w-auto">
                        <button
                          onClick={() => handleUpdateTutorStatus(tutor.id, 'approved')}
                          className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shadow-xs flex items-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <Check className="w-4 h-4" />
                          Approve Mentor
                        </button>
                        <button
                          onClick={() => setSelectedTutorForReview(tutor)}
                          className="px-3 py-2 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-semibold rounded-xl border border-rose-200 transition-colors cursor-pointer"
                        >
                          Reject...
                        </button>
                      </div>
                    ) : (
                      <span className="text-xs text-slate-400 flex items-center gap-1">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                        Verified Active
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ---------------- TAB 2: COURSE ALLOCATION & LIMITED ACCESS ---------------- */}
      {activeTab === 'allocations' && (
        <div className="space-y-6">
          {/* Allocation Form */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Clock className="w-5 h-5 text-blue-600" />
                  Allocate Course to Student with Limited Duration
                </h3>
                <p className="text-xs text-slate-500">
                  Grant students active access for 30, 90, 180, or 365 days. Access automatically tracks expiration.
                </p>
              </div>
            </div>

            {allocationSuccessMsg && (
              <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-800 font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>{allocationSuccessMsg}</span>
              </div>
            )}

            <form onSubmit={handleAllocateCourse} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Student Email *</label>
                <input
                  type="email"
                  required
                  placeholder="student@example.com"
                  value={allocStudentEmail}
                  onChange={(e) => setAllocStudentEmail(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Student Name</label>
                <input
                  type="text"
                  placeholder="e.g. Alex Rivera"
                  value={allocStudentName}
                  onChange={(e) => setAllocStudentName(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Select Course *</label>
                <select
                  value={allocCourseId}
                  onChange={(e) => setAllocCourseId(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden bg-white"
                >
                  {courses.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.title} ({c.price === 0 ? 'Free' : `$${c.price}`})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Access Duration</label>
                <select
                  value={allocDurationDays}
                  onChange={(e) => setAllocDurationDays(Number(e.target.value))}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden bg-white"
                >
                  <option value={30}>30 Days Access (1 Month)</option>
                  <option value={90}>90 Days Access (Standard 3 Months)</option>
                  <option value={180}>180 Days Access (6 Months Pro)</option>
                  <option value={365}>365 Days Access (1 Full Year)</option>
                </select>
              </div>

              <div className="sm:col-span-2 md:col-span-4 flex justify-end">
                <button
                  type="submit"
                  disabled={isAllocating}
                  className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-xs flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Allocate Course License</span>
                </button>
              </div>
            </form>
          </div>

          {/* Enrollments Table */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
            <div className="p-4 border-b border-slate-100 flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900">
                Active Student Course Allocations ({enrollments.length})
              </h3>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-600">
                <thead className="bg-slate-50 text-[11px] uppercase font-bold text-slate-500 border-b border-slate-200">
                  <tr>
                    <th className="p-3.5">Student</th>
                    <th className="p-3.5">Course</th>
                    <th className="p-3.5">Allocated On</th>
                    <th className="p-3.5">Expires On</th>
                    <th className="p-3.5">Status</th>
                    <th className="p-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {enrollments.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-50">
                      <td className="p-3.5">
                        <div className="font-semibold text-slate-900">{item.studentName}</div>
                        <div className="text-[11px] text-slate-400">{item.studentEmail}</div>
                      </td>
                      <td className="p-3.5">
                        <div className="font-medium text-slate-800 max-w-xs truncate">{item.courseTitle}</div>
                      </td>
                      <td className="p-3.5 text-slate-500">
                        {new Date(item.enrolledAt).toLocaleDateString()}
                      </td>
                      <td className="p-3.5 font-medium text-slate-700">
                        {new Date(item.expiresAt).toLocaleDateString()}
                      </td>
                      <td className="p-3.5">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                            item.status === 'active'
                              ? 'bg-emerald-100 text-emerald-800'
                              : item.status === 'expiring_soon'
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-rose-100 text-rose-800'
                          }`}
                        >
                          {item.status.replace('_', ' ')}
                        </span>
                      </td>
                      <td className="p-3.5 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => handleExtendEnrollment(item.id, 30)}
                            className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-md font-medium text-[11px]"
                            title="Add +30 days"
                          >
                            +30 Days
                          </button>
                          <button
                            onClick={() => handleRevokeEnrollment(item.id)}
                            className="px-2.5 py-1 bg-rose-50 hover:bg-rose-100 text-rose-700 rounded-md font-medium text-[11px]"
                          >
                            Revoke
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ---------------- TAB 3: COUPONS & DISCOUNTS ---------------- */}
      {activeTab === 'coupons' && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Create Coupon Form */}
          <div className="md:col-span-5 bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-4">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Tag className="w-4 h-4 text-blue-600" />
              Create Promo / Scholarship Code
            </h3>
            <p className="text-xs text-slate-500">
              Generate promo codes with percentage discounts applicable across all checkout tiers.
            </p>

            <form onSubmit={handleCreateCoupon} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Coupon Code *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. GAIN30, VIP100"
                  value={newCouponCode}
                  onChange={(e) => setNewCouponCode(e.target.value.toUpperCase())}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden uppercase font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Discount Percentage (%)</label>
                <input
                  type="number"
                  min={1}
                  max={100}
                  required
                  value={newCouponDiscountPct}
                  onChange={(e) => setNewCouponDiscountPct(Number(e.target.value))}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Description</label>
                <input
                  type="text"
                  placeholder="e.g. 30% Off Student Welcome Code"
                  value={newCouponDesc}
                  onChange={(e) => setNewCouponDesc(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Max Redemptions</label>
                <input
                  type="number"
                  value={newCouponMaxUses}
                  onChange={(e) => setNewCouponMaxUses(Number(e.target.value))}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs flex items-center justify-center gap-2 cursor-pointer transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Coupon Code
              </button>
            </form>
          </div>

          {/* Active Coupons List */}
          <div className="md:col-span-7 bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-4">
            <h3 className="text-base font-bold text-slate-900">Active Coupons ({coupons.length})</h3>

            <div className="space-y-3">
              {coupons.map((c) => (
                <div
                  key={c.id}
                  className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-xs px-2.5 py-0.5 rounded bg-blue-100 text-blue-800">
                        {c.code}
                      </span>
                      <span className="font-bold text-xs text-emerald-600">{c.discountPct}% OFF</span>
                      <span
                        className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                          c.active ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-600'
                        }`}
                      >
                        {c.active ? 'Active' : 'Paused'}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600">{c.description}</p>
                    <div className="text-[10px] text-slate-400">
                      Used: {c.usedCount} / {c.maxUses} times • Valid until: {c.validUntil}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleToggleCoupon(c.id)}
                      className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${
                        c.active
                          ? 'bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200'
                          : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200'
                      }`}
                    >
                      {c.active ? 'Pause' : 'Activate'}
                    </button>
                    <button
                      onClick={() => handleDeleteCoupon(c.id)}
                      className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ---------------- TAB 4: MOBILE APP PUBLISHING ---------------- */}
      {activeTab === 'mobile_app' && (
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
            <div>
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Smartphone className="w-5 h-5 text-blue-600" />
                Gainstars Mobile Application Center & Store Publishing
              </h3>
              <p className="text-xs text-slate-500">
                Manage Android APK distributions, Progressive Web App caching, and Apple App Store TestFlight releases.
              </p>
            </div>

            <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 font-bold text-xs border border-emerald-200">
              v2.4.0 Live in Production
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
              <div className="font-bold text-xs text-slate-900 flex items-center gap-2">
                <span>🤖 Google Play Store</span>
              </div>
              <p className="text-xs text-slate-600">
                AAB bundle generated for Target SDK 34 (Android 14/15) with Hermes engine.
              </p>
              <div className="text-[11px] font-mono text-blue-600 pt-1">
                Bundle ID: in.gainstars.techstudio
              </div>
            </div>

            <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
              <div className="font-bold text-xs text-slate-900 flex items-center gap-2">
                <span>🍎 Apple App Store</span>
              </div>
              <p className="text-xs text-slate-600">
                TestFlight beta invites active with live code sync and push notification support.
              </p>
              <div className="text-[11px] font-mono text-blue-600 pt-1">
                Bundle ID: in.gainstars.ios
              </div>
            </div>

            <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
              <div className="font-bold text-xs text-slate-900 flex items-center gap-2">
                <span>⚡ Progressive Web App</span>
              </div>
              <p className="text-xs text-slate-600">
                Service Worker active for instant home screen install on mobile browsers.
              </p>
              <div className="text-[11px] font-mono text-emerald-600 pt-1">
                Status: PWA Ready (100% Offline Cache)
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ---------------- TAB 5: PAYMENT GATEWAY & LEDGER ---------------- */}
      {activeTab === 'payments' && (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
              <div>
                <h3 className="text-base font-bold text-slate-900">Live Transaction Ledger</h3>
                <p className="text-xs text-slate-500">
                  Real-time Stripe & Razorpay webhook records with automatic 15% platform cut vs 85% tutor payout split.
                </p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-600">
                <thead className="bg-slate-50 text-[11px] uppercase font-bold text-slate-500 border-b border-slate-200">
                  <tr>
                    <th className="p-3.5">Invoice / Order</th>
                    <th className="p-3.5">Student</th>
                    <th className="p-3.5">Purchased Item</th>
                    <th className="p-3.5">Amount</th>
                    <th className="p-3.5">Method</th>
                    <th className="p-3.5">Tutor Payout (85%)</th>
                    <th className="p-3.5">Platform Cut (15%)</th>
                    <th className="p-3.5">Status</th>
                    <th className="p-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {transactions.map((tx) => (
                    <tr key={tx.id} className="hover:bg-slate-50">
                      <td className="p-3.5">
                        <div className="font-mono font-bold text-slate-900">{tx.invoiceNumber}</div>
                        <div className="text-[10px] text-slate-400">{tx.orderId}</div>
                      </td>
                      <td className="p-3.5">
                        <div className="font-semibold text-slate-800">{tx.userName}</div>
                        <div className="text-[10px] text-slate-400">{tx.userEmail}</div>
                      </td>
                      <td className="p-3.5">
                        <span className="font-medium text-slate-900">{tx.itemTitle}</span>
                      </td>
                      <td className="p-3.5 font-bold text-slate-900">${tx.amount}</td>
                      <td className="p-3.5">
                        <span className="capitalize font-medium text-slate-700">
                          {tx.paymentMethod} ({tx.gateway})
                        </span>
                      </td>
                      <td className="p-3.5 font-semibold text-emerald-600">
                        ${tx.tutorPayoutAmount || 0}
                      </td>
                      <td className="p-3.5 font-semibold text-purple-600">
                        ${tx.platformFee || tx.amount}
                      </td>
                      <td className="p-3.5">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                            tx.status === 'completed'
                              ? 'bg-emerald-100 text-emerald-800'
                              : tx.status === 'refunded'
                              ? 'bg-rose-100 text-rose-800'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {tx.status}
                        </span>
                      </td>
                      <td className="p-3.5 text-right">
                        {tx.status === 'completed' && (
                          <button
                            onClick={() => handleRefundTransaction(tx.id)}
                            className="text-xs text-rose-600 hover:text-rose-800 font-semibold cursor-pointer"
                          >
                            Refund
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ---------------- TAB 6: COURSE CATALOG ---------------- */}
      {activeTab === 'courses' && (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h3 className="text-base font-bold text-slate-900">Active Curriculum Offerings</h3>
                <p className="text-xs text-slate-500">
                  Manage YouTube masterclass playlists, price tiers, and certificate requirements
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {courses.map((course) => (
                <div
                  key={course.id}
                  className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex flex-col justify-between space-y-3"
                >
                  <div className="space-y-2">
                    <img
                      src={course.thumbnail}
                      alt={course.title}
                      className="w-full h-28 rounded-lg object-cover"
                    />
                    <span className="px-2 py-0.5 bg-blue-100 text-blue-800 text-[10px] font-bold rounded-md uppercase">
                      {course.category}
                    </span>
                    <h4 className="font-bold text-xs text-slate-900 line-clamp-2">{course.title}</h4>
                    <p className="text-[11px] text-slate-500 line-clamp-2">{course.subtitle}</p>
                  </div>

                  <div className="pt-2 border-t border-slate-200 flex items-center justify-between text-xs">
                    <span className="font-bold text-blue-600">
                      {course.price === 0 ? 'Free Community' : `$${course.price}`}
                    </span>
                    <span className="text-[11px] text-slate-500">
                      {course.validityDays || 90} Days Access
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ---------------- TAB 7: LIVE ANNOUNCEMENTS ---------------- */}
      {activeTab === 'announcements' && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Create Announcement Form */}
          <div className="md:col-span-5 bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-4">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Megaphone className="w-4 h-4 text-blue-600" />
              Broadcast Live Announcement
            </h3>
            <p className="text-xs text-slate-500">
              Immediately alerts all active students and tutors on the top navigation bar.
            </p>

            <form onSubmit={handleCreateAnnouncement} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Announcement Headline *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 🚀 Peeyush Pareek AMA Live on Wednesday"
                  value={newAnnTitle}
                  onChange={(e) => setNewAnnTitle(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Detailed Message
                </label>
                <textarea
                  rows={3}
                  placeholder="Additional context or links for students..."
                  value={newAnnMessage}
                  onChange={(e) => setNewAnnMessage(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Alert Type
                </label>
                <select
                  value={newAnnType}
                  onChange={(e) => setNewAnnType(e.target.value as any)}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden bg-white"
                >
                  <option value="info">ℹ️ Info (Blue)</option>
                  <option value="success">🎉 Success (Emerald)</option>
                  <option value="warning">⚠️ Notice / Warning (Amber)</option>
                  <option value="urgent">🚨 Urgent (Red)</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs flex items-center justify-center gap-2 cursor-pointer transition-colors"
              >
                <Send className="w-3.5 h-3.5" />
                Publish Global Broadcast
              </button>
            </form>
          </div>

          {/* Active Announcements List */}
          <div className="md:col-span-7 bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-4">
            <h3 className="text-base font-bold text-slate-900">
              Active Platform Broadcasts
            </h3>

            <div className="space-y-3">
              {announcements.map((ann) => (
                <div
                  key={ann.id}
                  className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 flex items-start justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span
                        className={`w-2 h-2 rounded-full ${
                          ann.type === 'success'
                            ? 'bg-emerald-500'
                            : ann.type === 'urgent'
                            ? 'bg-red-500'
                            : ann.type === 'warning'
                            ? 'bg-amber-500'
                            : 'bg-blue-500'
                        }`}
                      />
                      <h4 className="font-bold text-xs text-slate-900">{ann.title}</h4>
                    </div>
                    {ann.message && (
                      <p className="text-xs text-slate-600 pl-4">{ann.message}</p>
                    )}
                    <span className="text-[10px] text-slate-400 pl-4 font-mono">
                      {new Date(ann.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* REJECTION / FEEDBACK MODAL */}
      {selectedTutorForReview && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl border border-slate-200 space-y-4">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <XCircle className="w-5 h-5 text-red-500" />
              Reject Tutor Application: {selectedTutorForReview.name}
            </h3>
            <p className="text-xs text-slate-600">
              Provide feedback or missing credentials so the applicant can improve and reapply.
            </p>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Reason for Rejection *
              </label>
              <textarea
                rows={3}
                required
                placeholder="e.g. Please provide a working demo teaching video and updated GitHub repositories."
                value={rejectionReason}
                onChange={(e) => setRejectionReason(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
              />
            </div>

            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => setSelectedTutorForReview(null)}
                className="flex-1 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() =>
                  handleUpdateTutorStatus(selectedTutorForReview.id, 'rejected')
                }
                disabled={isProcessingAction}
                className="flex-1 py-2 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl shadow-xs cursor-pointer"
              >
                Confirm Rejection
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
