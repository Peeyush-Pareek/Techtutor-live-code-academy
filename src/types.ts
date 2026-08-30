export type UserRole = 'student' | 'tutor' | 'parent' | 'admin';

export type CourseTier = 'free' | 'premium' | 'gold' | 'vip';

export type TechCategory = 
  | 'Full Stack Web' 
  | 'Python & AI' 
  | 'Cloud & DevOps' 
  | 'Data Structures & Algorithms' 
  | 'Mobile App Dev' 
  | 'PHP & Web'
  | 'Git & DevOps'
  | 'Cybersecurity'
  | 'Blockchain & Web3';

export interface VideoChapter {
  id: string;
  title: string;
  timestamp: string; // e.g. "04:30"
  seconds: number;
  description?: string;
}

export interface VideoAnnotation {
  id: string;
  lessonId: string;
  courseId: string;
  timestamp: string; // e.g. "02:15"
  seconds: number;
  title: string;
  description: string;
  category: 'concept' | 'code_snippet' | 'pro_tip' | 'quiz_checkpoint' | 'key_takeaway' | 'user_note';
  codeSnippet?: string;
  codeLanguage?: string;
  authorName?: string;
  isUserCreated?: boolean;
  createdAt?: string;
}

export interface Lesson {
  id: string;
  title: string;
  duration: string;
  youtubeId: string; // Real YouTube video ID
  youtubeUrl: string;
  tier: CourseTier;
  description: string;
  thumbnail?: string;
  chapters: VideoChapter[];
  annotations?: VideoAnnotation[];
  starterCode?: string;
  language?: string;
  notes?: string;
}

export interface Course {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  category: TechCategory;
  tier: CourseTier;
  price: number; // in USD
  rating: number;
  reviewCount: number;
  studentsEnrolled: number;
  thumbnail: string;
  instructor: {
    id: string;
    name: string;
    avatar: string;
    title: string;
    rating: number;
    hourlyRate: number;
  };
  totalHours: string;
  lessonsCount: number;
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'All Levels';
  tags: string[];
  lessons: Lesson[];
  skillsGained: string[];
  certificateAvailable: boolean;
  playlistUrl?: string;
  playlistId?: string;
  youtubeChannelUrl?: string;
  validityDays?: number; // Duration of access allocated upon enrollment (e.g. 90, 180, 365 days)
}

export interface CourseEnrollment {
  id: string;
  studentId: string;
  studentName: string;
  studentEmail: string;
  courseId: string;
  courseTitle: string;
  courseThumbnail?: string;
  category?: TechCategory;
  enrolledAt: string;
  expiresAt: string;
  accessDurationDays: number;
  status: 'active' | 'expiring_soon' | 'expired' | 'revoked';
  pricePaid: number;
  transactionId?: string;
  progressPct?: number;
  lastAccessedAt?: string;
}

export interface CouponCode {
  id: string;
  code: string;
  discountPct: number;
  discountFixed?: number;
  active: boolean;
  description: string;
  validUntil: string;
  maxUses: number;
  usedCount: number;
}

export interface CourseAdvisorQuizInput {
  experienceLevel: 'beginner' | 'intermediate' | 'career_switcher' | 'advanced';
  careerGoal: 'web_fullstack' | 'mobile_apps' | 'ai_python' | 'dsa_interview' | 'backend_cloud' | 'cybersecurity';
  weeklyHours: number;
  learningPace: 'fast_track' | 'steady' | 'weekend_only';
  budgetPreference: 'all' | 'free' | 'paid_pro';
}

export interface CourseAdvisorRecommendation {
  courseId: string;
  courseTitle: string;
  matchScore: number; // 0 - 100%
  fitReason: string;
  suggestedPace: string;
  accessValidity: string;
  prerequisites: string[];
  keyOutcomes: string[];
  recommendedTier: CourseTier;
  sanskritName?: string;
  sanskritMotto?: string;
  sanskritMeaning?: string;
  semesterMilestones?: { week: string; milestone: string; deliverable: string }[];
  careerTrajectory?: { role: string; salaryBand: string; industryDemand: string };
  capstoneProject?: { title: string; techStack: string[]; description: string };
  course?: Course;
}

export interface TutorProfile {
  id: string;
  name: string;
  avatar: string;
  email?: string;
  title: string;
  bio: string;
  rating: number;
  reviewsCount: number;
  hourlyRate: number;
  tier: CourseTier;
  skills: string[];
  languages: string[];
  experienceYears: number;
  totalSessions: number;
  youtubeChannelUrl?: string;
  demoVideoUrl?: string;
  githubUrl?: string;
  linkedinUrl?: string;
  portfolioUrl?: string;
  availability: {
    days: string[];
    timeSlots: string[];
  };
  badges: string[];
  approvalStatus: 'approved' | 'pending_approval' | 'rejected' | 'suspended';
  appliedAt?: string;
  reviewedAt?: string;
  reviewedBy?: string;
  rejectionReason?: string;
  adminNotes?: string;
}

export type PaymentGatewayType = 'stripe' | 'razorpay' | 'direct_sandbox' | 'upi' | 'paypal';
export type PaymentMethodType = 'card' | 'upi' | 'netbanking' | 'wallet' | 'paypal';
export type PaymentStatusType = 'completed' | 'pending' | 'failed' | 'refunded';

export interface PaymentTransaction {
  id: string;
  orderId: string;
  userId: string;
  userEmail: string;
  userName: string;
  amount: number;
  currency: string;
  itemType: 'subscription' | 'tier_subscription' | 'course' | 'tutoring_session' | 'competition';
  itemId: string;
  itemTitle: string;
  paymentMethod: PaymentMethodType;
  gateway: PaymentGatewayType;
  status: PaymentStatusType;
  createdAt: string;
  receiptUrl?: string;
  invoiceNumber: string;
  cardLast4?: string;
  cardBrand?: string;
  upiId?: string;
  bankName?: string;
  taxAmount: number;
  discountAmount: number;
  couponCode?: string;
  tutorId?: string;
  tutorPayoutAmount?: number;
  platformFee?: number;
}

export interface PaymentOrderRequest {
  itemId: string;
  itemType: 'subscription' | 'tier_subscription' | 'course' | 'tutoring_session' | 'competition';
  itemTitle: string;
  amount: number;
  currency: string;
  couponCode?: string;
  studentId: string;
  studentName: string;
  studentEmail: string;
  tutorId?: string;
  bookingDetails?: {
    date: string;
    timeSlot: string;
    topic: string;
    durationMinutes: number;
  };
}

export interface PaymentOrderResponse {
  orderId: string;
  amount: number;
  currency: string;
  subtotal: number;
  discountAmount: number;
  taxAmount: number;
  totalAmount: number;
  couponValid?: boolean;
  couponDiscountPct?: number;
  keyId?: string;
  clientSecret?: string;
}

export interface PlatformAnnouncement {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'urgent';
  active: boolean;
  createdAt: string;
  linkText?: string;
  linkAction?: string;
}

export interface AdminStats {
  totalRevenue: number;
  platformNetRevenue: number;
  tutorPayoutsTotal: number;
  totalTransactionsCount: number;
  activeStudentsCount: number;
  approvedTutorsCount: number;
  pendingTutorsCount: number;
  totalCoursesCount: number;
  totalBookingsCount: number;
  activeAnnouncementsCount: number;
}

export interface BookingSession {
  id: string;
  studentId: string;
  studentName: string;
  tutorId: string;
  tutorName: string;
  tutorAvatar: string;
  topic: string;
  date: string;
  timeSlot: string;
  durationMinutes: number;
  price: number;
  status: 'upcoming' | 'completed' | 'cancelled' | 'live';
  notes?: string;
  meetingLink?: string;
  recordingAvailable?: boolean;
  recordingSummary?: string;
  rating?: number;
  reviewText?: string;
  sessionType?: '1-on-1' | 'group-masterclass' | 'code-review' | 'interview-prep';
  timeZone?: string;
  gitRepoUrl?: string;
}

export interface TutorWeeklySchedule {
  day: string; // 'Monday', 'Tuesday', etc.
  enabled: boolean;
  slots: string[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  codeSnippet?: string;
}

export interface Quiz {
  id: string;
  title: string;
  category: TechCategory;
  level: 'Easy' | 'Medium' | 'Hard';
  durationMinutes: number;
  xpReward: number;
  questions: QuizQuestion[];
}

export interface Competition {
  id: string;
  title: string;
  category: string;
  difficulty: 'Easy' | 'Medium' | 'Hard' | 'Extreme';
  description: string;
  rules: string[];
  prizePool: string;
  participantsCount: number;
  startDate: string;
  endDate: string;
  status: 'live' | 'upcoming' | 'ended';
  problemStatement: string;
  starterCode: string;
  language: string;
  testCases: { input: string; expected: string; hidden?: boolean }[];
  leaderboard: { rank: number; name: string; avatar: string; score: number; timeTaken: string }[];
}

export interface PeerReviewItem {
  id: string;
  authorName: string;
  authorAvatar: string;
  title: string;
  description: string;
  language: string;
  code: string;
  submittedAt: string;
  reviewsCount: number;
  tags: string[];
  reviews: {
    id: string;
    reviewerName: string;
    reviewerAvatar: string;
    rating: number;
    comment: string;
    timestamp: string;
  }[];
}

export interface ParentChildData {
  childName: string;
  childAvatar: string;
  grade: string;
  currentStreak: number;
  weeklyHours: number;
  coursesInProgress: number;
  certificatesEarned: number;
  recentQuizzes: { topic: string; score: number; maxScore: number; date: string }[];
  upcomingSessions: BookingSession[];
  weeklyActivity: { day: string; hours: number; problemsSolved: number }[];
  tutorFeedback: { tutorName: string; date: string; comment: string; rating: number }[];
  strengths: string[];
  areasToImprove: string[];
}

export interface PlatformCustomization {
  brandName: string;
  tagline: string;
  logoIcon: string;
  primaryColor: string; // hex
  accentColor: string; // hex
  customDomain: string;
  youtubeChannelId: string;
  tutorCommissionPct: number;
  currencySymbol: string;
  plans: {
    free: { name: string; price: number; perks: string[] };
    premium: { name: string; price: number; perks: string[] };
    gold: { name: string; price: number; perks: string[] };
    vip: { name: string; price: number; perks: string[] };
  };
}

export interface SubscriptionPlan {
  id: string;
  tier: CourseTier;
  name: string;
  priceMonthly: number;
  priceAnnual: number;
  popular?: boolean;
  badge?: string;
  features: string[];
  ctaText: string;
}

export interface CourseCompletionBadge {
  id: string;
  courseId: string;
  courseTitle: string;
  badgeName: string;
  badgeIcon: string;
  badgeColor?: string;
  description: string;
  issuedAt: string;
  credentialId: string;
  grade: string;
  instructorName: string;
  skills: string[];
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: UserRole;
  tier: CourseTier;
  studentId: string;
  joinedDate: string;
  targetTrack: string;
  starPoints: number;
  completedLessonIds: string[];
  completedCourseIds: string[];
  earnedBadges: CourseCompletionBadge[];
  isRegistered?: boolean;
  bookmarkedCourseIds?: string[];
  authToken?: string;
  phone?: string;
  bio?: string;
}

export interface FlashcardItem {
  id: string;
  category: string;
  topic: string;
  question: string;
  answer: string;
  codeExample?: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

export interface LiveClassQuestion {
  id: string;
  studentName: string;
  studentAvatar: string;
  text: string;
  codeSnippet?: string;
  upvotes: number;
  isAnswered: boolean;
  answeredBy?: string;
  answerText?: string;
  timestamp: string;
  userUpvoted?: boolean;
}

export interface LiveClassPollOption {
  id: string;
  text: string;
  votes: number;
}

export interface LiveClassPoll {
  id: string;
  question: string;
  codeSnippet?: string;
  options: LiveClassPollOption[];
  totalVotes: number;
  userVotedOptionId?: string;
  isClosed: boolean;
  correctOptionId?: string;
  explanation?: string;
}

export interface LiveClass {
  id: string;
  title: string;
  topic: string;
  category: TechCategory;
  instructorName: string;
  instructorTitle: string;
  instructorAvatar: string;
  thumbnail: string;
  youtubeId: string;
  startTime: string;
  durationMinutes: number;
  status: 'live' | 'upcoming' | 'ended';
  attendeesCount: number;
  description: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'All Levels';
  prerequisites: string[];
  scratchpadCode?: string;
  questions: LiveClassQuestion[];
  polls: LiveClassPoll[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'bot' | 'tutor' | 'system';
  senderName: string;
  senderAvatar?: string;
  text: string;
  codeSnippet?: {
    language: string;
    code: string;
  };
  timestamp: string;
}

export interface GlobalLeaderboardEntry {
  id: string;
  rank: number;
  name: string;
  avatar: string;
  country: string;
  countryFlag: string;
  tier: CourseTier;
  totalXP: number;
  weeklyHighScore: number;
  quizzesCompleted: number;
  accuracyRate: number; // e.g. 98.4
  streakDays: number;
  topTrack: string;
  badges: string[];
  isCurrentUser?: boolean;
  changeStatus?: 'up' | 'down' | 'same';
  changePositions?: number;
}

export type SupportedLanguage = 'javascript' | 'typescript' | 'python' | 'java' | 'c' | 'cpp' | 'php' | 'html';

export interface LanguageVersionOption {
  id: string;
  label: string;
  version: string;
  compilerEngine: string;
  defaultCode: string;
  fileName: string;
}

export interface CompilerConfig {
  id: SupportedLanguage;
  name: string;
  iconName: string;
  badgeColor: string;
  fileExtension: string;
  versions: LanguageVersionOption[];
}

