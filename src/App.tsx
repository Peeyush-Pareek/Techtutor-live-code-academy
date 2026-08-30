import React, { useState, useEffect } from 'react';
import {
  UserRole,
  CourseTier,
  Course,
  Lesson,
  BookingSession,
  UserProfile,
  CourseCompletionBadge,
  PaymentOrderRequest,
  PaymentTransaction,
  PlatformAnnouncement,
} from './types';
import {
  MOCK_COURSES,
  MOCK_COMPLETION_BADGES,
  INITIAL_STUDENT_PROFILE,
  PEEYUSH_AVATAR_URL,
} from './data/mockData';
import { Navbar } from './components/Navbar';
import { CourseCatalogView } from './components/CourseCatalogView';
import { CoursePlayerModal } from './components/CoursePlayerModal';
import { CodePlayground } from './components/CodePlayground';
import { ClassSchedulerView } from './components/ClassSchedulerView';
import { TutorBookingView } from './components/TutorBookingView';
import { TutorEarningsPortal } from './components/TutorEarningsPortal';
import { ParentPortalView } from './components/ParentPortalView';
import { QuizArenaView } from './components/QuizArenaView';
import { CompetitionsView } from './components/CompetitionsView';
import { StudentAnalyticsDashboard } from './components/StudentAnalyticsDashboard';
import { LiveClassView } from './components/LiveClassView';
import { LiveSessionRoom } from './components/LiveSessionRoom';
import { PricingTierModal } from './components/PricingTierModal';
import { AIAssistantBotModal } from './components/AIAssistantBotModal';
import { UserProfileModal } from './components/UserProfileModal';
import { CertificateModal } from './components/CertificateModal';
import { AuthModal } from './components/AuthModal';
import { ExportPublishModal } from './components/ExportPublishModal';
import { PaymentGatewayModal } from './components/PaymentGatewayModal';
import { TutorApplicationModal } from './components/TutorApplicationModal';
import { AdminPortalView } from './components/AdminPortalView';
import { MobileNavDock } from './components/MobileNavDock';
import { AICourseAdvisorModal } from './components/AICourseAdvisorModal';
import { MobileAppModal } from './components/MobileAppModal';
import { MyEnrollmentsModal } from './components/MyEnrollmentsModal';
import { DigitalPresenceHubModal } from './components/DigitalPresenceHubModal';
import { api } from './services/api';
import {
  Bot,
  Sparkles,
  Play,
  Calendar,
  Code2,
  Trophy,
  Award,
  Video,
  ShieldCheck,
  Star,
  CheckCircle2,
  Megaphone,
  X,
  CreditCard,
  UserPlus,
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function App() {
  // Navigation & Role State
  const [activeTab, setActiveTab] = useState<string>('courses');
  const [userRole, setUserRole] = useState<UserRole>('student');
  const [userTier, setUserTier] = useState<CourseTier>('gold');

  // User Profile & Registration State
  const [currentUser, setCurrentUser] = useState<UserProfile>(INITIAL_STUDENT_PROFILE);

  // Gamification & Badges State
  const [earnedBadges, setEarnedBadges] = useState<CourseCompletionBadge[]>(MOCK_COMPLETION_BADGES);
  const [completedLessonIds, setCompletedLessonIds] = useState<string[]>([
    'react-1',
    'react-2',
    'react-3',
    'react-4',
    'py-1',
    'py-2',
    'py-3',
    'py-4',
    'dsa-1',
    'dsa-2',
  ]);

  // Active Interactive Player & Session State
  const [selectedCourseForVideo, setSelectedCourseForVideo] = useState<Course | null>(null);
  const [selectedLessonForVideo, setSelectedLessonForVideo] = useState<Lesson | null>(null);
  const [activeLiveSession, setActiveLiveSession] = useState<BookingSession | null>(null);

  // Certificate Modal State
  const [selectedBadgeForCertificate, setSelectedBadgeForCertificate] = useState<CourseCompletionBadge | null>(null);

  // Playground preloaded code
  const [playgroundCode, setPlaygroundCode] = useState<string | undefined>(undefined);
  const [playgroundLang, setPlaygroundLang] = useState<string>('javascript');

  // Scheduled bookings state
  const [bookings, setBookings] = useState<BookingSession[]>([
    {
      id: 'book-1',
      studentId: 'stud-1',
      studentName: 'Alex Rivera',
      tutorId: 'tutor-1',
      tutorName: 'Peeyush Pareek',
      tutorAvatar: PEEYUSH_AVATAR_URL,
      topic: 'Mobile App Architecture & PHP Backend API Review',
      date: '2026-08-20',
      timeSlot: '04:00 PM - 05:00 PM',
      durationMinutes: 60,
      price: 65,
      status: 'upcoming',
      notes: 'Focus on cross-platform data flow, offline caching and error resilience.',
      meetingLink: 'https://learn.gainstars.in/room/live-demo',
      sessionType: '1-on-1',
      timeZone: 'IST (UTC +05:30)',
    },
  ]);

  // Modals state
  const [isPricingModalOpen, setIsPricingModalOpen] = useState(false);
  const [isAiBotOpen, setIsAiBotOpen] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [isCourseAdvisorOpen, setIsCourseAdvisorOpen] = useState(false);
  const [isMobileAppModalOpen, setIsMobileAppModalOpen] = useState(false);
  const [isMyEnrollmentsOpen, setIsMyEnrollmentsOpen] = useState(false);
  const [isDigitalPresenceOpen, setIsDigitalPresenceOpen] = useState(false);

  // Payment & Tutor Application Modals
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [currentPaymentOrder, setCurrentPaymentOrder] = useState<PaymentOrderRequest | null>(null);
  const [isTutorApplicationModalOpen, setIsTutorApplicationModalOpen] = useState(false);

  // Live Broadcast Announcements
  const [announcements, setAnnouncements] = useState<PlatformAnnouncement[]>([]);
  const [isAnnouncementBannerVisible, setIsAnnouncementBannerVisible] = useState(true);

  // Toast Notification State
  const [toastMessage, setToastMessage] = useState<{ title: string; subtitle: string } | null>(null);

  useEffect(() => {
    // Fetch live announcements from backend
    api.announcements.getAll().then((data) => {
      setAnnouncements(data);
    }).catch(console.error);
  }, []);

  const showNotificationToast = (title: string, subtitle: string) => {
    setToastMessage({ title, subtitle });
    setTimeout(() => setToastMessage(null), 4500);
  };

  // Switch role handler with auto tab redirect
  const handleChangeRole = (newRole: UserRole) => {
    setUserRole(newRole);
    if (newRole === 'tutor') {
      setActiveTab('scheduler');
    } else if (newRole === 'parent') {
      setActiveTab('parent-portal');
    } else if (newRole === 'admin') {
      setActiveTab('admin-portal');
    } else {
      setActiveTab('courses');
    }
  };

  // Open Payment Gateway for any product/service
  const handleOpenPayment = (orderReq: PaymentOrderRequest) => {
    setCurrentPaymentOrder(orderReq);
    setIsPaymentModalOpen(true);
  };

  // Handle Successful Payment
  const handlePaymentSuccess = (transaction: PaymentTransaction) => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
    });

    if (transaction.itemType === 'tier_subscription') {
      const targetTier = (transaction.itemId.replace('tier-', '') as CourseTier) || 'gold';
      setUserTier(targetTier);
      setCurrentUser((prev) => ({ ...prev, tier: targetTier }));
      showNotificationToast(
        'Subscription Activated!',
        `Your Gainstars ${targetTier.toUpperCase()} membership is now active.`
      );
    } else if (transaction.itemType === 'tutoring_session') {
      // Create session booking
      const newBooking: BookingSession = {
        id: `book-${Date.now()}`,
        studentId: currentUser.studentId || 'stud-1',
        studentName: currentUser.name || 'Alex Rivera',
        tutorId: transaction.tutorId || 'tutor-1',
        tutorName: transaction.itemTitle.split(':')[1]?.split('(')[0]?.trim() || 'Tech Mentor',
        tutorAvatar: PEEYUSH_AVATAR_URL,
        topic: transaction.itemTitle,
        date: '2026-08-26',
        timeSlot: '04:00 PM - 05:00 PM',
        durationMinutes: 60,
        price: transaction.amount,
        status: 'upcoming',
        notes: `Paid via ${transaction.paymentMethod.toUpperCase()} (Ref: ${transaction.id})`,
        meetingLink: `https://learn.gainstars.in/room/live-${Date.now()}`,
      };

      setBookings((prev) => [newBooking, ...prev]);
      showNotificationToast(
        'Session Booked & Paid!',
        `Receipt: ${transaction.invoiceNumber}. Calendar invite sent.`
      );
    } else {
      showNotificationToast(
        'Payment Complete!',
        `Receipt: ${transaction.invoiceNumber} recorded.`
      );
    }
  };

  // Launch Video Lesson Player
  const handleSelectCourseLesson = (course: Course, lesson: Lesson) => {
    setSelectedCourseForVideo(course);
    setSelectedLessonForVideo(lesson);
  };

  // Launch Code Sandbox with starter code
  const handleOpenPlaygroundWithCode = (code: string, lang: string) => {
    setPlaygroundCode(code);
    setPlaygroundLang(lang);
    setActiveTab('sandbox');
  };

  // Launch 1-on-1 Live Room
  const handleLaunchLiveRoom = (session: BookingSession) => {
    setActiveLiveSession(session);
  };

  // Add new booking
  const handleBookSession = (newBooking: BookingSession) => {
    setBookings((prev) => [newBooking, ...prev]);
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.6 },
    });
    showNotificationToast(
      '📅 Class Scheduled Successfully!',
      `${newBooking.topic} on ${newBooking.date} with ${newBooking.tutorName}`
    );
  };

  // Toggle Lesson Completion
  const handleToggleLessonCompleted = (lessonId: string, courseId: string) => {
    let updatedCompleted: string[] = [];
    if (completedLessonIds.includes(lessonId)) {
      updatedCompleted = completedLessonIds.filter((id) => id !== lessonId);
    } else {
      updatedCompleted = [...completedLessonIds, lessonId];
    }
    setCompletedLessonIds(updatedCompleted);

    // Check if course is now 100% completed
    const targetCourse = MOCK_COURSES.find((c) => c.id === courseId);
    if (targetCourse) {
      const allDone = targetCourse.lessons.every((l) =>
        updatedCompleted.includes(l.id)
      );

      if (allDone) {
        // Award Badge if not already awarded
        const existing = earnedBadges.find((b) => b.courseId === courseId);
        if (!existing) {
          const newBadge: CourseCompletionBadge = {
            id: `badge-${courseId}`,
            courseId: courseId,
            courseTitle: targetCourse.title,
            badgeName: `${targetCourse.category} Star Graduate`,
            badgeIcon: 'Sparkles',
            issuedAt: 'Aug 18, 2026',
            credentialId: `GS-CERT-${Math.floor(100000 + Math.random() * 900000)}`,
            grade: 'A+ (98%)',
            instructorName: targetCourse.instructor.name,
            skills: [targetCourse.category, 'Hands-on Projects', 'Code Review'],
            description: `Successfully mastered all curriculum modules and coding projects for ${targetCourse.title}.`,
          };

          setEarnedBadges((prev) => [newBadge, ...prev]);
          setCurrentUser((prev) => ({
            ...prev,
            starPoints: prev.starPoints + 500,
          }));

          showNotificationToast(
            `🏆 Course Completion Badge Unlocked!`,
            `Congratulations! You finished "${targetCourse.title}" and earned +500 Star XP.`
          );

          try {
            confetti({
              particleCount: 120,
              spread: 90,
              origin: { y: 0.5 },
            });
          } catch (e) {}
        }
      }
    }
  };

  // Handle viewing certificate from CoursePlayerModal or Analytics
  const handleClaimOrViewBadge = (courseOrBadge: Course | CourseCompletionBadge) => {
    if ('badgeName' in courseOrBadge) {
      setSelectedBadgeForCertificate(courseOrBadge as CourseCompletionBadge);
    } else {
      const course = courseOrBadge as Course;
      const found = earnedBadges.find((b) => b.courseId === course.id);
      if (found) {
        setSelectedBadgeForCertificate(found);
      } else {
        // Create instant certificate
        const newBadge: CourseCompletionBadge = {
          id: `badge-${course.id}`,
          courseId: course.id,
          courseTitle: course.title,
          badgeName: `${course.category} Star Master`,
          badgeIcon: 'Trophy',
          issuedAt: 'Aug 18, 2026',
          credentialId: `GS-CERT-${Math.floor(100000 + Math.random() * 900000)}`,
          grade: 'A+ (100%)',
          instructorName: course.instructor.name,
          skills: [course.category, 'Code Production', 'Algorithmic Mastery'],
          description: `Demonstrated outstanding excellence in all modules of ${course.title}.`,
        };
        setEarnedBadges((prev) => [newBadge, ...prev]);
        setSelectedBadgeForCertificate(newBadge);
      }
    }
  };

  // If in an active live tutoring session, show full-screen live room!
  if (activeLiveSession) {
    return (
      <LiveSessionRoom
        session={activeLiveSession}
        onLeaveSession={() => setActiveLiveSession(null)}
      />
    );
  }

  const activeAnnouncement = announcements[0];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col antialiased selection:bg-blue-600 selection:text-white font-sans pb-20 lg:pb-8">
      {/* Platform Live Broadcast Banner */}
      {activeAnnouncement && isAnnouncementBannerVisible && (
        <div className="bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-800 text-white px-4 py-2 text-xs flex items-center justify-between shadow-md">
          <div className="flex items-center gap-2 max-w-5xl mx-auto truncate">
            <span className="p-1 rounded bg-white/20 text-white">
              <Megaphone className="w-3.5 h-3.5" />
            </span>
            <span className="font-black text-amber-300 uppercase tracking-wider text-[10px]">
              Live Notice:
            </span>
            <span className="font-bold truncate">{activeAnnouncement.title}</span>
            {activeAnnouncement.message && (
              <span className="hidden sm:inline text-blue-100 truncate text-[11px]">
                &bull; {activeAnnouncement.message}
              </span>
            )}
          </div>
          <button
            onClick={() => setIsAnnouncementBannerVisible(false)}
            className="text-blue-200 hover:text-white p-1 rounded cursor-pointer shrink-0 ml-2"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Top Main Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        userRole={userRole}
        setUserRole={handleChangeRole}
        userTier={userTier}
        currentUser={currentUser}
        onOpenPricing={() => setIsPricingModalOpen(true)}
        onOpenAIBot={() => setIsAiBotOpen(true)}
        onOpenProfile={() => setIsProfileModalOpen(true)}
        onOpenAuthModal={() => setIsAuthModalOpen(true)}
        onOpenExportPublish={() => setIsExportModalOpen(true)}
        onOpenMobileAppModal={() => setIsMobileAppModalOpen(true)}
        onOpenAICourseAdvisor={() => setIsCourseAdvisorOpen(true)}
        onOpenMyEnrollments={() => setIsMyEnrollmentsOpen(true)}
        onOpenDigitalPresence={() => setIsDigitalPresenceOpen(true)}
        upcomingSessionsCount={bookings.filter((b) => b.status === 'upcoming').length}
      />

      {/* Main Content View Switcher */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6">
        {activeTab === 'courses' && (
          <CourseCatalogView
            userTier={userTier}
            onOpenPricing={() => setIsPricingModalOpen(true)}
            onSelectCourseLesson={handleSelectCourseLesson}
            onOpenPlaygroundWithCode={handleOpenPlaygroundWithCode}
            onOpenTutoring={() => setActiveTab('scheduler')}
            onOpenAICourseAdvisor={() => setIsCourseAdvisorOpen(true)}
            onOpenMobileAppModal={() => setIsMobileAppModalOpen(true)}
          />
        )}

        {activeTab === 'live-class' && (
          <LiveClassView
            userTier={userTier}
            onOpenPlaygroundWithCode={handleOpenPlaygroundWithCode}
            onOpenPricing={() => setIsPricingModalOpen(true)}
          />
        )}

        {(activeTab === 'scheduler' || activeTab === 'tutoring') && (
          <ClassSchedulerView
            userRole={userRole}
            userTier={userTier}
            existingBookings={bookings}
            onBookSession={handleBookSession}
            onLaunchLiveRoom={handleLaunchLiveRoom}
            onOpenPricing={() => setIsPricingModalOpen(true)}
            onOpenTutorApplication={() => setIsTutorApplicationModalOpen(true)}
            onOpenPayment={handleOpenPayment}
          />
        )}

        {activeTab === 'admin-portal' && (
          <AdminPortalView
            onRefreshAllData={() => {
              api.announcements.getAll().then(setAnnouncements).catch(console.error);
            }}
          />
        )}

        {activeTab === 'sandbox' && (
          <CodePlayground
            initialCode={playgroundCode}
            initialLang={playgroundLang}
          />
        )}

        {activeTab === 'quizzes' && <QuizArenaView />}

        {activeTab === 'competitions' && <CompetitionsView />}

        {activeTab === 'analytics' && (
          <StudentAnalyticsDashboard
            userTier={userTier}
            currentUser={currentUser}
            earnedBadges={earnedBadges}
            onOpenPlayground={() => setActiveTab('sandbox')}
            onOpenTutoring={() => setActiveTab('scheduler')}
            onOpenPricing={() => setIsPricingModalOpen(true)}
            onSelectCourse={(course) => {
              if (course.lessons[0]) {
                handleSelectCourseLesson(course, course.lessons[0]);
              }
            }}
            onViewBadgeCertificate={(badge) => setSelectedBadgeForCertificate(badge)}
          />
        )}

        {activeTab === 'tutor-portal' && (
          <TutorEarningsPortal
            onLaunchLiveRoom={handleLaunchLiveRoom}
            onOpenTutorApplication={() => setIsTutorApplicationModalOpen(true)}
          />
        )}

        {activeTab === 'parent-portal' && (
          <ParentPortalView
            onScheduleSessionForChild={() => {
              setUserRole('student');
              setActiveTab('scheduler');
            }}
          />
        )}
      </main>

      {/* Floating Notification Toast */}
      {toastMessage && (
        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 bg-slate-900 text-white px-5 py-3 rounded-2xl shadow-2xl border border-slate-700 flex items-center gap-3 animate-in fade-in slide-in-from-bottom-4 duration-300 max-w-md w-[92%] sm:w-auto">
          <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
            <Trophy className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs font-bold text-amber-400">
              {toastMessage.title}
            </div>
            <div className="text-[11px] text-slate-300">
              {toastMessage.subtitle}
            </div>
          </div>
        </div>
      )}

      {/* Floating AI Tutor Assistant FAB Button */}
      <div className="fixed bottom-20 right-4 lg:bottom-6 lg:right-6 z-30 flex items-center gap-3">
        <button
          id="fab-ai-mentor-btn"
          onClick={() => setIsAiBotOpen(true)}
          className="group p-3 sm:px-4 sm:py-3 rounded-2xl bg-gradient-to-r from-slate-950 via-slate-900 to-amber-950 hover:from-slate-900 hover:to-amber-900 text-white font-bold text-xs shadow-2xl flex items-center gap-2.5 transition-all hover:scale-105 border border-amber-500/40 cursor-pointer ring-1 ring-amber-500/20"
        >
          <div className="relative">
            <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
          </div>
          <span className="hidden sm:inline tracking-tight font-serif">
            Ask VidyaMarg AI Mentor (विद्यामार्ग)
          </span>
        </button>
      </div>

      {/* Cross-Platform Mobile Bottom Navigation Dock */}
      <MobileNavDock
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        userRole={userRole}
        onOpenProfile={() => setIsProfileModalOpen(true)}
        onOpenAIBot={() => setIsAiBotOpen(true)}
      />

      {/* Course Video Player Modal */}
      {selectedCourseForVideo && selectedLessonForVideo && (
        <CoursePlayerModal
          course={selectedCourseForVideo}
          activeLesson={selectedLessonForVideo}
          onSelectLesson={(lesson) => setSelectedLessonForVideo(lesson)}
          onClose={() => {
            setSelectedCourseForVideo(null);
            setSelectedLessonForVideo(null);
          }}
          onOpenPlaygroundWithCode={handleOpenPlaygroundWithCode}
          userTier={userTier}
          onOpenPricing={() => {
            setSelectedCourseForVideo(null);
            setSelectedLessonForVideo(null);
            setIsPricingModalOpen(true);
          }}
          completedLessonIds={completedLessonIds}
          onToggleLessonCompleted={handleToggleLessonCompleted}
          onClaimBadge={handleClaimOrViewBadge}
          studentId={currentUser.studentId || 'stud-1'}
          studentName={currentUser.name || 'Alex Rivera'}
        />
      )}

      {/* Certificate of Completion Modal */}
      <CertificateModal
        badge={selectedBadgeForCertificate}
        studentName={currentUser.name}
        studentId={currentUser.studentId}
        isOpen={Boolean(selectedBadgeForCertificate)}
        onClose={() => setSelectedBadgeForCertificate(null)}
      />

      {/* Student Registration / Email Sign In Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        currentUser={currentUser}
        onAuthSuccess={(updatedUser) => {
          setCurrentUser(updatedUser);
          showNotificationToast(
            `Welcome, ${updatedUser.name}!`,
            `Logged in with ID: ${updatedUser.studentId}`
          );
        }}
      />

      {/* Pricing & Membership Modal */}
      {isPricingModalOpen && (
        <PricingTierModal
          currentTier={userTier}
          onUpgradeTier={(newTier) => {
            handleOpenPayment({
              itemId: `tier-${newTier}`,
              itemType: 'tier_subscription',
              itemTitle: `Gainstars ${newTier.toUpperCase()} Membership Plan`,
              amount: newTier === 'vip' ? 79 : newTier === 'gold' ? 49 : 29,
              currency: 'USD',
              studentId: currentUser.studentId || 'stud-1',
              studentName: currentUser.name || 'Alex Rivera',
              studentEmail: currentUser.email || 'alex.rivera@gainstars.in',
            });
            setIsPricingModalOpen(false);
          }}
          onClose={() => setIsPricingModalOpen(false)}
        />
      )}

      {/* Payment Gateway Modal */}
      {currentPaymentOrder && (
        <PaymentGatewayModal
          isOpen={isPaymentModalOpen}
          onClose={() => {
            setIsPaymentModalOpen(false);
            setCurrentPaymentOrder(null);
          }}
          orderRequest={currentPaymentOrder}
          onPaymentSuccess={handlePaymentSuccess}
        />
      )}

      {/* Tutor Application Modal */}
      <TutorApplicationModal
        isOpen={isTutorApplicationModalOpen}
        onClose={() => setIsTutorApplicationModalOpen(false)}
        onApplicationSubmitted={() => {
          showNotificationToast(
            'Application Submitted!',
            'The Gainstars Admin Board will review your profile shortly.'
          );
        }}
      />

      {/* AI Assistant Chat Modal */}
      <AIAssistantBotModal
        isOpen={isAiBotOpen}
        onClose={() => setIsAiBotOpen(false)}
        onOpenCourseAdvisor={() => setIsCourseAdvisorOpen(true)}
      />

      {/* User Profile & Gainstars Credentials Modal */}
      <UserProfileModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        userRole={userRole}
        onChangeRole={handleChangeRole}
        userTier={userTier}
        currentUser={currentUser}
        earnedBadges={earnedBadges}
        onOpenPricing={() => {
          setIsProfileModalOpen(false);
          setIsPricingModalOpen(true);
        }}
        onOpenAuthModal={() => {
          setIsProfileModalOpen(false);
          setIsAuthModalOpen(true);
        }}
        onViewBadgeCertificate={(badge) => {
          setIsProfileModalOpen(false);
          setSelectedBadgeForCertificate(badge);
        }}
      />

      {/* Export & Publish Suite Modal */}
      <ExportPublishModal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
      />

      {/* AI Course & Career Advisor Modal */}
      <AICourseAdvisorModal
        isOpen={isCourseAdvisorOpen}
        onClose={() => setIsCourseAdvisorOpen(false)}
        courses={MOCK_COURSES}
        onSelectCourse={(course) => {
          setIsCourseAdvisorOpen(false);
          if (course.lessons[0]) {
            handleSelectCourseLesson(course, course.lessons[0]);
          }
        }}
        onEnrollCourse={(course) => {
          setIsCourseAdvisorOpen(false);
          handleOpenPayment({
            itemId: course.id,
            itemType: 'tier_subscription',
            itemTitle: `Enrollment: ${course.title} (90-Day License)`,
            amount: course.tier === 'vip' ? 79 : course.tier === 'gold' ? 49 : 29,
            currency: 'USD',
            studentId: currentUser.studentId || 'stud-1',
            studentName: currentUser.name || 'Alex Rivera',
            studentEmail: currentUser.email || 'alex.rivera@gainstars.in',
          });
        }}
      />

      {/* Mobile App Download & Deployment Modal */}
      <MobileAppModal
        isOpen={isMobileAppModalOpen}
        onClose={() => setIsMobileAppModalOpen(false)}
        isAdmin={userRole === 'admin'}
      />

      {/* Student Course Enrollments & Duration Modal */}
      <MyEnrollmentsModal
        isOpen={isMyEnrollmentsOpen}
        onClose={() => setIsMyEnrollmentsOpen(false)}
        courses={MOCK_COURSES}
        onOpenCourse={(course) => {
          setIsMyEnrollmentsOpen(false);
          if (course.lessons[0]) {
            handleSelectCourseLesson(course, course.lessons[0]);
          }
        }}
        onRenewCourse={(course) => {
          setIsMyEnrollmentsOpen(false);
          handleOpenPayment({
            itemId: course.id,
            itemType: 'tier_subscription',
            itemTitle: `License Renewal: ${course.title} (+90 Days)`,
            amount: 29,
            currency: 'USD',
            studentId: currentUser.studentId || 'stud-1',
            studentName: currentUser.name || 'Alex Rivera',
            studentEmail: currentUser.email || 'alex.rivera@gainstars.in',
          });
        }}
      />

      {/* Standalone Digital Presence, Social Share & Embed Hub */}
      {isDigitalPresenceOpen && (
        <DigitalPresenceHubModal
          course={MOCK_COURSES[0]}
          activeLesson={MOCK_COURSES[0].lessons[0]}
          onClose={() => setIsDigitalPresenceOpen(false)}
          studentName={currentUser.name || 'Alex Rivera'}
        />
      )}
    </div>
  );
}
