import {
  Course,
  TutorProfile,
  BookingSession,
  Quiz,
  Competition,
  PeerReviewItem,
  ParentChildData,
  PlatformCustomization,
  CourseCompletionBadge,
  UserProfile,
  LiveClass,
} from '../types';

export const PEEYUSH_AVATAR_URL = 'https://media.licdn.com/dms/image/v2/D5603AQEMn9oOlXio3g/profile-displayphoto-crop_800_800/B56Z1UeHcoHcAI-/0/1775238678419?e=1788998400&v=beta&t=UMc5QFQxNVoS5dQQThwF93w8DLGusbEowHTfoNKh8mI';
export const PEEYUSH_YOUTUBE_CHANNEL = 'https://www.youtube.com/@peeyushpareek6351';

export const DEFAULT_CUSTOMIZATION: PlatformCustomization = {
  brandName: 'Gainstars TechStudio',
  tagline: 'Gain the Stars of Tech • Live Mentorship, YouTube Masterclasses, Coding Sandboxes & Verified Certifications',
  logoIcon: 'Sparkles',
  primaryColor: '#2563eb', // Royal Blue
  accentColor: '#f59e0b', // Amber / Gold Star
  customDomain: 'gainstars.in',
  youtubeChannelId: '@peeyushpareek6351',
  tutorCommissionPct: 85, // 85% to tutor, 15% platform
  currencySymbol: '$',
  plans: {
    free: {
      name: 'Community Free',
      price: 0,
      perks: [
        'Access to Free YouTube Masterclasses (Mobile Dev, PHP, Git, DSA)',
        'Interactive Code Playground with In-Browser Execution',
        'Community Q&A Forum & Live Chat',
        'Standard AI Coding Mentor (24/7 instant guidance)',
      ],
    },
    premium: {
      name: 'Pro Star Developer',
      price: 29,
      perks: [
        'All Free + Premium Courses & Complete Playlists',
        'Interactive Timestamps & AI Code Summaries',
        'Unlimited AI Debugging & Project Reviews',
        'Weekly Coding Competitions & Global Leaderboard',
        'Verified Gainstars Course Badges & PDF Certificates',
      ],
    },
    gold: {
      name: 'Gold Star Mentorship',
      price: 79,
      perks: [
        'Everything in Pro Star',
        '2 Free 1-on-1 Tutoring Sessions per month with Peeyush Pareek & Team',
        'VIP Live Code Collab & Shared Whiteboard Room',
        'Universal Class Scheduler with Time Zone Sync',
        'Parent Progress Monitoring Portal with PDF exports',
      ],
    },
    vip: {
      name: 'Enterprise VIP Star',
      price: 199,
      perks: [
        'Unlimited 1-on-1 Tutoring Access with Top Rated Mentors',
        'Custom 12-Week Career Roadmap & Production Code Review',
        'Mock Technical Interviews with Senior Architects',
        'Dedicated Parent-Tutor Monthly Strategy Sync',
      ],
    },
  },
};

export const MOCK_TUTORS: TutorProfile[] = [
  {
    id: 'tutor-1',
    name: 'Peeyush Pareek',
    avatar: PEEYUSH_AVATAR_URL,
    email: 'pareek.peeyush@gainstars.in',
    title: 'Lead Instructor, Full-Stack & Systems Architect | Founder Gainstars.in',
    bio: '12+ years of professional engineering experience mentoring 100,000+ developers globally. Creator of comprehensive masterclasses on Mobile App Development, PHP Backend, Git & GitHub, Data Structures & Algorithms, and Cloud Systems.',
    rating: 4.99,
    reviewsCount: 540,
    hourlyRate: 65,
    tier: 'gold',
    skills: ['Mobile App Dev', 'PHP & Laravel', 'Git & GitHub', 'Data Structures & Algorithms', 'System Architecture', 'MySQL PDO'],
    languages: ['English', 'Hindi'],
    experienceYears: 12,
    totalSessions: 1850,
    youtubeChannelUrl: PEEYUSH_YOUTUBE_CHANNEL,
    demoVideoUrl: 'https://www.youtube.com/watch?v=_i08IOzNOek',
    githubUrl: 'https://github.com',
    linkedinUrl: 'https://linkedin.com/in/peeyushpareek',
    availability: {
      days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      timeSlots: ['09:00 AM', '11:00 AM', '02:00 PM', '04:00 PM', '07:00 PM', '09:00 PM'],
    },
    badges: ['Lead Instructor', 'Gainstars Founder', 'Top Rated Mentor 2026', 'Masterclass Author'],
    approvalStatus: 'approved',
    appliedAt: '2026-01-10T10:00:00Z',
    reviewedAt: '2026-01-10T11:00:00Z',
    reviewedBy: 'SuperAdmin',
  },
  {
    id: 'tutor-2',
    name: 'Dr. Elena Rostova',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    email: 'elena.rostova@gainstars.in',
    title: 'Ex-Google ML Engineer & CS PhD',
    bio: 'Passionate educator breaking down complex Machine Learning, Data Structures, and PyTorch concepts into intuitive step-by-step lessons.',
    rating: 4.95,
    reviewsCount: 218,
    hourlyRate: 80,
    tier: 'vip',
    skills: ['Python', 'PyTorch', 'Algorithms', 'Deep Learning', 'C++'],
    languages: ['English', 'German'],
    experienceYears: 8,
    totalSessions: 890,
    availability: {
      days: ['Tuesday', 'Wednesday', 'Friday', 'Sunday'],
      timeSlots: ['10:00 AM', '01:00 PM', '03:00 PM', '06:00 PM'],
    },
    badges: ['Algorithms Master', 'PhD Instructor'],
    approvalStatus: 'approved',
    appliedAt: '2026-02-01T08:30:00Z',
    reviewedAt: '2026-02-02T14:15:00Z',
    reviewedBy: 'SuperAdmin',
  },
  {
    id: 'tutor-3',
    name: 'Marcus Vance',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    email: 'marcus.vance@gainstars.in',
    title: 'Cloud DevOps Specialist & Kubernetes Certified',
    bio: 'AWS Hero and Cloud Architect. Helps engineers master Docker, Kubernetes, CI/CD pipelines, and microservices.',
    rating: 4.91,
    reviewsCount: 175,
    hourlyRate: 55,
    tier: 'premium',
    skills: ['AWS', 'Docker', 'Kubernetes', 'Terraform', 'Golang'],
    languages: ['English', 'Spanish'],
    experienceYears: 6,
    totalSessions: 610,
    availability: {
      days: ['Monday', 'Wednesday', 'Thursday', 'Friday'],
      timeSlots: ['08:00 AM', '12:00 PM', '05:00 PM'],
    },
    badges: ['Cloud Guru', 'Certified Architect'],
    approvalStatus: 'approved',
    appliedAt: '2026-03-12T16:00:00Z',
    reviewedAt: '2026-03-13T09:45:00Z',
    reviewedBy: 'SuperAdmin',
  },
  // Pending Tutor Applicant 1
  {
    id: 'tutor-4',
    name: 'Aria Chen',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    email: 'aria.chen.dev@gmail.com',
    title: 'Senior Frontend Architect & UI/UX Design System Lead',
    bio: 'Former Meta Senior Frontend Engineer specializing in Next.js 15, React 19 concurrent features, Tailwind CSS, and Web Animation performance.',
    rating: 4.88,
    reviewsCount: 0,
    hourlyRate: 60,
    tier: 'premium',
    skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Figma to Code', 'Web Performance'],
    languages: ['English', 'Mandarin'],
    experienceYears: 7,
    totalSessions: 0,
    youtubeChannelUrl: 'https://youtube.com',
    demoVideoUrl: 'https://www.youtube.com/watch?v=k8xVqg8_c1E',
    githubUrl: 'https://github.com/ariachen-code',
    linkedinUrl: 'https://linkedin.com/in/ariachen-dev',
    portfolioUrl: 'https://ariachen.dev',
    availability: {
      days: ['Monday', 'Tuesday', 'Thursday', 'Saturday'],
      timeSlots: ['05:00 PM', '07:00 PM', '09:00 PM'],
    },
    badges: ['Frontend Specialist', 'Applicant'],
    approvalStatus: 'pending_approval',
    appliedAt: '2026-08-22T14:30:00Z',
    adminNotes: 'Submitted demo video on React 19 transitions. Impressive portfolio and high-caliber frontend background.',
  },
  // Pending Tutor Applicant 2
  {
    id: 'tutor-5',
    name: 'Devin K. Patel',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    email: 'devin.patel.cs@outlook.com',
    title: 'Competitive Programmer & ICPC Regional Finalist',
    bio: 'Specialist in Dynamic Programming, Graph Algorithms, Binary Lifting, and LeetCode contest strategies with 2200+ rating on Codeforces.',
    rating: 4.92,
    reviewsCount: 0,
    hourlyRate: 50,
    tier: 'premium',
    skills: ['Data Structures & Algorithms', 'C++', 'Python', 'Competitive Programming', 'Graph Theory'],
    languages: ['English', 'Hindi', 'Gujarati'],
    experienceYears: 4,
    totalSessions: 0,
    demoVideoUrl: 'https://www.youtube.com/watch?v=F0fMhN9K9g8',
    githubUrl: 'https://github.com/devinpatel-algo',
    linkedinUrl: 'https://linkedin.com/in/devinkpatel',
    availability: {
      days: ['Saturday', 'Sunday', 'Wednesday'],
      timeSlots: ['02:00 PM', '04:00 PM', '06:00 PM', '08:00 PM'],
    },
    badges: ['ICPC Finalist', 'Applicant'],
    approvalStatus: 'pending_approval',
    appliedAt: '2026-08-23T09:15:00Z',
    adminNotes: 'Applied to teach weekend algorithmic problem-solving batches.',
  }
];

export const INITIAL_TRANSACTIONS: any[] = [
  {
    id: 'tx-1001',
    orderId: 'ORD-GS-89421',
    userId: 'stud-1',
    userEmail: 'alex.rivera@gainstars.in',
    userName: 'Alex Rivera',
    amount: 79,
    currency: 'USD',
    itemType: 'subscription',
    itemId: 'tier-gold',
    itemTitle: 'Gold Star Mentorship (Monthly)',
    paymentMethod: 'card',
    gateway: 'stripe',
    status: 'completed',
    createdAt: '2026-08-20T14:22:00Z',
    invoiceNumber: 'INV-2026-0089',
    cardLast4: '4242',
    cardBrand: 'Visa',
    taxAmount: 12.05,
    discountAmount: 0,
    tutorPayoutAmount: 0,
    platformFee: 79,
  },
  {
    id: 'tx-1002',
    orderId: 'ORD-GS-89422',
    userId: 'stud-1',
    userEmail: 'alex.rivera@gainstars.in',
    userName: 'Alex Rivera',
    amount: 65,
    currency: 'USD',
    itemType: 'tutoring_session',
    itemId: 'tutor-1',
    itemTitle: '1-on-1 Mentorship with Peeyush Pareek',
    paymentMethod: 'upi',
    gateway: 'razorpay',
    status: 'completed',
    createdAt: '2026-08-21T09:15:00Z',
    invoiceNumber: 'INV-2026-0090',
    upiId: 'alex.rivera@okhdfcbank',
    taxAmount: 9.91,
    discountAmount: 0,
    tutorPayoutAmount: 55.25,
    platformFee: 9.75,
  },
  {
    id: 'tx-1003',
    orderId: 'ORD-GS-89423',
    userId: 'stud-2',
    userEmail: 'priya.sharma@gmail.com',
    userName: 'Priya Sharma',
    amount: 55,
    currency: 'USD',
    itemType: 'tutoring_session',
    itemId: 'tutor-3',
    itemTitle: '1-on-1 Mentorship with Marcus Vance',
    paymentMethod: 'card',
    gateway: 'stripe',
    status: 'completed',
    createdAt: '2026-08-23T11:40:00Z',
    invoiceNumber: 'INV-2026-0091',
    cardLast4: '8812',
    cardBrand: 'Mastercard',
    taxAmount: 8.39,
    discountAmount: 0,
    tutorPayoutAmount: 46.75,
    platformFee: 8.25,
  },
];

export const INITIAL_ANNOUNCEMENTS: any[] = [
  {
    id: 'ann-1',
    title: '🚀 Gainstars Live Payment Gateway & Instant Checkout is Live!',
    message: 'Students can now seamlessly subscribe to Pro & Gold Star tiers or book 1-on-1 mentorship with instant UPI, Credit/Debit Cards, and NetBanking.',
    type: 'success',
    active: true,
    createdAt: '2026-08-24T08:00:00Z',
    linkText: 'Explore Memberships',
    linkAction: 'pricing',
  },
  {
    id: 'ann-2',
    title: '👨‍🏫 Tutor Applications Open',
    message: 'Senior engineers & educators can now apply to become certified Gainstars Mentors. Applications are verified and approved by the Admin Board.',
    type: 'info',
    active: true,
    createdAt: '2026-08-24T08:30:00Z',
    linkText: 'Apply to Teach',
    linkAction: 'tutors',
  }
];

export const MOCK_COURSES: Course[] = [
  // 1. Mobile Application Development (Peeyush Pareek YouTube Playlist)
  {
    id: 'course-mobile-app',
    title: 'Mobile Application Development Masterclass',
    subtitle: 'Build native & cross-platform Android & iOS applications from scratch with live architecture.',
    description: 'Master complete mobile application engineering with Peeyush Pareek. Covers mobile UI layout, state management, native device APIs, responsive touchscreen design, lifecycle handling, local storage, and publishing to Google Play Store and Apple App Store.',
    category: 'Mobile App Dev',
    tier: 'free',
    price: 0,
    rating: 4.98,
    reviewCount: 480,
    studentsEnrolled: 6240,
    thumbnail: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&auto=format&fit=crop&q=80',
    playlistUrl: 'https://www.youtube.com/watch?v=_i08IOzNOek&list=PLb3Y42_SJDw7MSGhlkE2Xtc52jZSfUkzP',
    playlistId: 'PLb3Y42_SJDw7MSGhlkE2Xtc52jZSfUkzP',
    youtubeChannelUrl: PEEYUSH_YOUTUBE_CHANNEL,
    instructor: {
      id: 'tutor-1',
      name: 'Peeyush Pareek',
      avatar: PEEYUSH_AVATAR_URL,
      title: 'Lead Instructor | Gainstars.in',
      rating: 4.99,
      hourlyRate: 65,
    },
    totalHours: '22.0 Hours',
    lessonsCount: 16,
    level: 'All Levels',
    tags: ['Mobile Development', 'Android', 'iOS', 'Cross-Platform', 'Mobile UI/UX', 'Native APIs'],
    certificateAvailable: true,
    skillsGained: [
      'Mobile App Architecture & Design Systems',
      'Touch Gesture & Navigation Management',
      'Async Networking & REST API Integration on Mobile',
      'Device Permissions, Camera, Geolocation & Notifications',
      'Performance Optimization & App Store Packaging',
    ],
    lessons: [
      {
        id: 'mob-1',
        title: 'Mobile App Fundamentals & Cross-Platform Architecture',
        duration: '22:15',
        youtubeId: '_i08IOzNOek',
        youtubeUrl: 'https://www.youtube.com/watch?v=_i08IOzNOek&list=PLb3Y42_SJDw7MSGhlkE2Xtc52jZSfUkzP',
        tier: 'free',
        thumbnail: 'https://images.unsplash.com/photo-1526470608268-f674ce90ebd4?w=600&auto=format&fit=crop&q=80',
        description: 'Comprehensive introduction to mobile app architecture, comparing hybrid vs cross-platform vs native runtimes and setting up the development workspace.',
        chapters: [
          { id: 'ch-m1', title: 'Course Roadmap & Mobile Landscape', timestamp: '00:00', seconds: 0 },
          { id: 'ch-m2', title: 'Understanding Mobile Lifecycles', timestamp: '04:30', seconds: 270 },
          { id: 'ch-m3', title: 'Responsive Viewports & Density Pixels', timestamp: '10:15', seconds: 615 },
          { id: 'ch-m4', title: 'Running Your First Mobile Component', timestamp: '16:40', seconds: 1000 },
        ],
        annotations: [
          {
            id: 'ann-m1-1',
            lessonId: 'mob-1',
            courseId: 'course-mobile-app',
            timestamp: '01:20',
            seconds: 80,
            title: 'Mobile Architecture Core Principle',
            description: 'UI on mobile is always a pure function of state: UI = f(State). Never manipulate native view trees directly.',
            category: 'concept',
            authorName: 'Peeyush Pareek',
          },
          {
            id: 'ann-m1-2',
            lessonId: 'mob-1',
            courseId: 'course-mobile-app',
            timestamp: '05:15',
            seconds: 315,
            title: 'Safe Area Insets & Notch Handling',
            description: 'Always use SafeAreaView or EdgeInsets to guard against status bars, dynamic islands, and home indicator gestures.',
            category: 'pro_tip',
            codeSnippet: `// Safe Area Inset Layout Pattern
<SafeAreaView className="flex-1 bg-slate-900 pt-safe pb-safe">
  <StatusBar barStyle="light-content" />
  {children}
</SafeAreaView>`,
            codeLanguage: 'tsx',
            authorName: 'Peeyush Pareek',
          },
          {
            id: 'ann-m1-3',
            lessonId: 'mob-1',
            courseId: 'course-mobile-app',
            timestamp: '11:40',
            seconds: 700,
            title: 'Density Pixels (dp) vs Physical Pixels',
            description: 'Mobile screens vary from 1.5x to 4x pixel density. 1dp = 1px on a 160dpi screen (mdpi baseline).',
            category: 'key_takeaway',
            authorName: 'Peeyush Pareek',
          },
          {
            id: 'ann-m1-4',
            lessonId: 'mob-1',
            courseId: 'course-mobile-app',
            timestamp: '17:25',
            seconds: 1045,
            title: 'Quiz Checkpoint: State Reactivity',
            description: 'Why do we avoid long-running blocking operations on the mobile UI thread (Main Thread)?',
            category: 'quiz_checkpoint',
            authorName: 'Gainstars Academic Team',
          },
        ],
        starterCode: `// Mobile App Component Starter (Cross-Platform View)
import React, { useState } from 'react';

export default function MobileAppScreen() {
  const [activeTab, setActiveTab] = useState('home');
  const [deviceInfo, setDeviceInfo] = useState({ os: 'Android / iOS', battery: '92%' });

  return (
    <div className="max-w-xs mx-auto bg-slate-900 text-white rounded-3xl p-4 shadow-2xl border-4 border-slate-700">
      {/* Mobile Status Bar */}
      <div className="flex justify-between items-center text-[10px] text-slate-400 mb-3 px-1">
        <span>09:41 AM</span>
        <span className="font-semibold">⚡ {deviceInfo.battery}</span>
      </div>

      <h2 className="text-lg font-bold text-blue-400 mb-1">Gainstars Mobile</h2>
      <p className="text-xs text-slate-300 mb-4">Instructor: Peeyush Pareek</p>

      <div className="bg-slate-800 p-3 rounded-xl mb-3 border border-slate-700">
        <div className="text-xs text-slate-400">Current Viewport</div>
        <div className="text-sm font-bold text-emerald-400">Touch Responsive Layout</div>
      </div>

      <button 
        onClick={() => alert('Mobile Action Triggered!')}
        className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 rounded-xl font-bold text-xs transition-colors"
      >
        Simulate Native Tap
      </button>
    </div>
  );
}`,
        language: 'javascript',
        notes: 'Mobile applications require adaptive styling using flexbox and safe area padding for modern bezel-less screens.',
      },
      {
        id: 'mob-2',
        title: 'Mobile Navigation Stacks, Tab Controllers & Screen Transitions',
        duration: '26:40',
        youtubeId: '_i08IOzNOek',
        youtubeUrl: 'https://www.youtube.com/watch?v=_i08IOzNOek&list=PLb3Y42_SJDw7MSGhlkE2Xtc52jZSfUkzP',
        tier: 'free',
        thumbnail: 'https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?w=600&auto=format&fit=crop&q=80',
        description: 'Implement stack navigators, bottom tab bars, modal drawer sheets, and gesture-driven transition animations.',
        chapters: [
          { id: 'ch-m5', title: 'Navigation Stack Concepts', timestamp: '00:00', seconds: 0 },
          { id: 'ch-m6', title: 'Passing Route Parameters & State', timestamp: '08:20', seconds: 500 },
          { id: 'ch-m7', title: 'Deep Linking & Notification Handlers', timestamp: '18:10', seconds: 1090 },
        ],
        annotations: [
          {
            id: 'ann-m2-1',
            lessonId: 'mob-2',
            courseId: 'course-mobile-app',
            timestamp: '02:30',
            seconds: 150,
            title: 'Stack vs Tab Navigation Pattern',
            description: 'Use Tabs for primary top-level app views and Stacks for hierarchical drill-down detail flows.',
            category: 'concept',
            authorName: 'Peeyush Pareek',
          },
          {
            id: 'ann-m2-2',
            lessonId: 'mob-2',
            courseId: 'course-mobile-app',
            timestamp: '09:45',
            seconds: 585,
            title: 'Serializable Route Parameters',
            description: 'Never pass complex functions or deep object instances across navigation routes; pass IDs only.',
            category: 'pro_tip',
            codeSnippet: `// Good Navigation Route Param Pattern
navigation.navigate('CourseDetail', { courseId: 'course-mobile-app' });`,
            codeLanguage: 'typescript',
            authorName: 'Peeyush Pareek',
          },
          {
            id: 'ann-m2-3',
            lessonId: 'mob-2',
            courseId: 'course-mobile-app',
            timestamp: '19:30',
            seconds: 1170,
            title: 'Universal Deep Linking Architecture',
            description: 'Handle gainstars://app/course/:id and https://gainstars.in/course/:id uniformly on both iOS Universal Links and Android App Links.',
            category: 'key_takeaway',
            authorName: 'Peeyush Pareek',
          },
        ],
      },
      {
        id: 'mob-3',
        title: 'Native Device APIs: Camera, Geolocation & Push Notifications',
        duration: '29:15',
        youtubeId: '_i08IOzNOek',
        youtubeUrl: 'https://www.youtube.com/watch?v=_i08IOzNOek&list=PLb3Y42_SJDw7MSGhlkE2Xtc52jZSfUkzP',
        tier: 'free',
        thumbnail: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&auto=format&fit=crop&q=80',
        description: 'Bridge native device sensors, request runtime OS permissions gracefully, and configure foreground/background push notification listeners.',
        chapters: [
          { id: 'ch-m8', title: 'OS Permission Request Handlers', timestamp: '00:00', seconds: 0 },
          { id: 'ch-m9', title: 'Camera Capture & Media Compression', timestamp: '10:15', seconds: 615 },
          { id: 'ch-m10', title: 'Background Geolocation & Push Handlers', timestamp: '20:45', seconds: 1245 },
        ],
      },
    ],
  },

  // 2. PHP Full Stack & Web Architecture (Peeyush Pareek YouTube Playlist)
  {
    id: 'course-php-fullstack',
    title: 'PHP Full-Stack & Web Architecture Masterclass',
    subtitle: 'From core PHP to object-oriented programming, MySQL PDO, secure APIs, and MVC frameworks.',
    description: 'Learn robust server-side web engineering in PHP with Peeyush Pareek. Master modern PHP 8 syntax, Object-Oriented Architecture (OOP), secure MySQL database communication via PDO, CSRF/XSS protection, session authorization, and RESTful web services.',
    category: 'PHP & Web',
    tier: 'free',
    price: 0,
    rating: 4.96,
    reviewCount: 395,
    studentsEnrolled: 5120,
    thumbnail: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&auto=format&fit=crop&q=80',
    playlistUrl: 'https://www.youtube.com/watch?v=Mr-e7RpjCio&list=PLb3Y42_SJDw4TbWkh4TVIxn0wpCcdSabI',
    playlistId: 'PLb3Y42_SJDw4TbWkh4TVIxn0wpCcdSabI',
    youtubeChannelUrl: PEEYUSH_YOUTUBE_CHANNEL,
    instructor: {
      id: 'tutor-1',
      name: 'Peeyush Pareek',
      avatar: PEEYUSH_AVATAR_URL,
      title: 'Lead Instructor | Gainstars.in',
      rating: 4.99,
      hourlyRate: 65,
    },
    totalHours: '19.5 Hours',
    lessonsCount: 15,
    level: 'All Levels',
    tags: ['PHP 8', 'MySQL', 'PDO', 'OOP', 'MVC Architecture', 'REST API', 'Backend'],
    certificateAvailable: true,
    skillsGained: [
      'PHP 8.x Object-Oriented Programming (Classes, Interfaces, Traits)',
      'Secure MySQL Database Queries with Prepared Statements & PDO',
      'User Authentication, Password Hashing & JWT/Session Security',
      'Building Custom MVC Frameworks and Router Engines',
      'Creating RESTful APIs for Mobile and Frontend Web Apps',
    ],
    lessons: [
      {
        id: 'php-1',
        title: 'Modern PHP Fundamentals, Data Types & Server Flow',
        duration: '24:18',
        youtubeId: 'Mr-e7RpjCio',
        youtubeUrl: 'https://www.youtube.com/watch?v=Mr-e7RpjCio&list=PLb3Y42_SJDw4TbWkh4TVIxn0wpCcdSabI',
        tier: 'free',
        thumbnail: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=600&auto=format&fit=crop&q=80',
        description: 'Understand how PHP executes on web servers, superglobals ($_POST, $_GET, $_SESSION), type declarations, and request lifecycle.',
        chapters: [
          { id: 'ch-p1', title: 'Introduction to Modern PHP', timestamp: '00:00', seconds: 0 },
          { id: 'ch-p2', title: 'Variables, Strict Typing & Arrays', timestamp: '06:15', seconds: 375 },
          { id: 'ch-p3', title: 'Form Processing & Sanitization', timestamp: '14:30', seconds: 870 },
          { id: 'ch-p4', title: 'Connecting to Database via PDO', timestamp: '19:45', seconds: 1185 },
        ],
        annotations: [
          {
            id: 'ann-p1-1',
            lessonId: 'php-1',
            courseId: 'course-php-fullstack',
            timestamp: '01:45',
            seconds: 105,
            title: 'PHP 8.x Type System',
            description: 'Always declare declare(strict_types=1); at the top of PHP files to enforce strict type checking across function arguments.',
            category: 'pro_tip',
            codeSnippet: `<?php
declare(strict_types=1);
function calculateTotal(float $price, int $quantity): float {
    return $price * $quantity;
}`,
            codeLanguage: 'php',
            authorName: 'Peeyush Pareek',
          },
          {
            id: 'ann-p1-2',
            lessonId: 'php-1',
            courseId: 'course-php-fullstack',
            timestamp: '15:10',
            seconds: 910,
            title: 'Preventing XSS in HTML Output',
            description: 'Always sanitize user-submitted strings before outputting with htmlspecialchars($str, ENT_QUOTES, "UTF-8").',
            category: 'concept',
            authorName: 'Peeyush Pareek',
          },
          {
            id: 'ann-p1-3',
            lessonId: 'php-1',
            courseId: 'course-php-fullstack',
            timestamp: '20:30',
            seconds: 1230,
            title: 'PDO Prepared Statements vs MySQLi',
            description: 'PDO is database-agnostic, supports named parameters, and natively secures queries against SQL injection attacks.',
            category: 'key_takeaway',
            authorName: 'Peeyush Pareek',
          },
        ],
        starterCode: `<?php
// PHP Object-Oriented Data Access Layer Example
class StudentRepository {
    private ?PDO $pdo = null;

    public function __construct(string $dsn = 'sqlite::memory:') {
        $this->pdo = new PDO($dsn, null, null, [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC
        ]);
        $this->initializeSchema();
    }

    private function initializeSchema(): void {
        $this->pdo->exec("CREATE TABLE IF NOT EXISTS students (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            track TEXT NOT NULL,
            star_points INTEGER DEFAULT 0
        )");
    }

    public function addStudent(string $name, string $track, int $points): int {
        $stmt = $this->pdo->prepare("INSERT INTO students (name, track, star_points) VALUES (:name, :track, :points)");
        $stmt->execute(['name' => $name, 'track' => $track, 'points' => $points]);
        return (int)$this->pdo->lastInsertId();
    }

    public function getAllStudents(): array {
        return $this->pdo->query("SELECT * FROM students ORDER BY star_points DESC")->fetchAll();
    }
}

// Instantiate and test
$repo = new StudentRepository();
$repo->addStudent('Alex Rivera', 'Full Stack & Mobile Dev', 250);
$repo->addStudent('Priya Sharma', 'PHP & Cloud Architecture', 380);

header('Content-Type: application/json');
echo json_encode(['status' => 'success', 'data' => $repo->getAllStudents()], JSON_PRETTY_PRINT);
?>`,
        language: 'php',
        notes: 'Always use PDO prepared statements with parameterized inputs to eliminate SQL Injection vulnerabilities.',
      },
      {
        id: 'php-2',
        title: 'Building a Secure RESTful API with JSON Responses & Authentication',
        duration: '28:50',
        youtubeId: 'Mr-e7RpjCio',
        youtubeUrl: 'https://www.youtube.com/watch?v=Mr-e7RpjCio&list=PLb3Y42_SJDw4TbWkh4TVIxn0wpCcdSabI',
        tier: 'free',
        thumbnail: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=600&auto=format&fit=crop&q=80',
        description: 'Design RESTful API endpoints in PHP, handle HTTP verb routing (GET, POST, PUT, DELETE), header tokens, and JSON payloads.',
        chapters: [
          { id: 'ch-p5', title: 'HTTP Headers & REST Standards', timestamp: '00:00', seconds: 0 },
          { id: 'ch-p6', title: 'Token-Based Auth Middleware', timestamp: '09:40', seconds: 580 },
          { id: 'ch-p7', title: 'Error Codes & JSON Responses', timestamp: '20:15', seconds: 1215 },
        ],
      },
      {
        id: 'php-3',
        title: 'Production MVC Architecture, Router Engines & Session Security',
        duration: '32:10',
        youtubeId: 'Mr-e7RpjCio',
        youtubeUrl: 'https://www.youtube.com/watch?v=Mr-e7RpjCio&list=PLb3Y42_SJDw4TbWkh4TVIxn0wpCcdSabI',
        tier: 'free',
        thumbnail: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=600&auto=format&fit=crop&q=80',
        description: 'Architect a clean Model-View-Controller backend with PSR-4 autoloading, controller dispatching, and secure session management.',
        chapters: [
          { id: 'ch-p8', title: 'PSR-4 Namespaces & Autoloader', timestamp: '00:00', seconds: 0 },
          { id: 'ch-p9', title: 'Dynamic Regex Route Dispatcher', timestamp: '11:20', seconds: 680 },
          { id: 'ch-p10', title: 'CSRF Tokens & Session Protection', timestamp: '22:15', seconds: 1335 },
        ],
      },
    ],
  },

  // 3. Git & GitHub Version Control & Engineering Workflows (Peeyush Pareek YouTube Playlist)
  {
    id: 'course-git-github',
    title: 'Git and GitHub: Complete Version Control & Collaboration Masterclass',
    subtitle: 'From core Git commands to complex branching, merge conflict resolution, pull requests, and CI/CD pipelines.',
    description: 'Master essential version control workflows used by top engineering teams worldwide with Peeyush Pareek. Learn Git internals, local staging vs commit mechanics, branch strategies (GitFlow, Trunk-based), interactive rebasing, resolving tricky merge conflicts, GitHub Pull Request reviews, and automating workflows with GitHub Actions.',
    category: 'Git & DevOps',
    tier: 'free',
    price: 0,
    rating: 4.99,
    reviewCount: 620,
    studentsEnrolled: 8940,
    thumbnail: 'https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?w=800&auto=format&fit=crop&q=80',
    playlistUrl: 'https://www.youtube.com/watch?v=DsZnxZR_WMI&list=PLb3Y42_SJDw5OjbnEv3-uDcWDcVzW80it',
    playlistId: 'PLb3Y42_SJDw5OjbnEv3-uDcWDcVzW80it',
    youtubeChannelUrl: PEEYUSH_YOUTUBE_CHANNEL,
    instructor: {
      id: 'tutor-1',
      name: 'Peeyush Pareek',
      avatar: PEEYUSH_AVATAR_URL,
      title: 'Lead Instructor | Gainstars.in',
      rating: 4.99,
      hourlyRate: 65,
    },
    totalHours: '14.5 Hours',
    lessonsCount: 12,
    level: 'All Levels',
    tags: ['Git', 'GitHub', 'Version Control', 'Merge Conflicts', 'Pull Requests', 'CI/CD', 'DevOps'],
    certificateAvailable: true,
    skillsGained: [
      'Git DAG Internals (Blobs, Trees, Commits, Tags)',
      'Branching Strategies & Production-Ready GitFlow',
      'Resolving Merge Conflicts Confidently without Data Loss',
      'Interactive Rebasing, Squashing & Cherry-Picking Commits',
      'GitHub Actions Automation & Automated Testing on PRs',
    ],
    lessons: [
      {
        id: 'git-1',
        title: 'Git Foundations: Init, Staging Area, Commits & History Inspection',
        duration: '18:45',
        youtubeId: 'DsZnxZR_WMI',
        youtubeUrl: 'https://www.youtube.com/watch?v=DsZnxZR_WMI&list=PLb3Y42_SJDw5OjbnEv3-uDcWDcVzW80it',
        tier: 'free',
        thumbnail: 'https://images.unsplash.com/photo-1556075798-4825dfaaf498?w=600&auto=format&fit=crop&q=80',
        description: 'Understand the three stages of Git (Working Directory, Staging Area, Commit History) and essential daily command mastery.',
        chapters: [
          { id: 'ch-g1', title: 'Why Version Control Matters', timestamp: '00:00', seconds: 0 },
          { id: 'ch-g2', title: 'git init, add, and atomic commits', timestamp: '04:10', seconds: 250 },
          { id: 'ch-g3', title: 'Visualizing log graphs & diffs', timestamp: '10:20', seconds: 620 },
          { id: 'ch-g4', title: 'Connecting to GitHub Remote Repository', timestamp: '14:50', seconds: 890 },
        ],
        annotations: [
          {
            id: 'ann-g1-1',
            lessonId: 'git-1',
            courseId: 'course-git-github',
            timestamp: '02:15',
            seconds: 135,
            title: 'Git DAG Content Addressable Storage',
            description: 'Git stores files as SHA-1/SHA-256 hashed blob objects. Commits point to snapshot trees, not delta differences.',
            category: 'concept',
            authorName: 'Peeyush Pareek',
          },
          {
            id: 'ann-g1-2',
            lessonId: 'git-1',
            courseId: 'course-git-github',
            timestamp: '05:30',
            seconds: 330,
            title: 'Atomic Commits Best Practice',
            description: 'Each commit should represent a single logical unit of change. Avoid bundling unrelated feature changes into one massive commit.',
            category: 'pro_tip',
            codeSnippet: `git add -p  # Interactive patch staging!`,
            codeLanguage: 'bash',
            authorName: 'Peeyush Pareek',
          },
          {
            id: 'ann-g1-3',
            lessonId: 'git-1',
            courseId: 'course-git-github',
            timestamp: '15:20',
            seconds: 920,
            title: 'SSH vs HTTPS Authentication on GitHub',
            description: 'SSH key pairs (ed25519) allow passwordless and secure cryptographically signed Git pushes.',
            category: 'key_takeaway',
            authorName: 'Peeyush Pareek',
          },
        ],
        starterCode: `# Essential Git Workflow Cheat Sheet & Practice Script
# 1. Initialize repository and check status
git init
git status

# 2. Stage changes selectively
git add src/App.tsx src/components/GainstarsLogo.tsx

# 3. Create a conventional commit
git commit -m "feat(branding): add Gainstars vector logo and responsive dock"

# 4. Create and switch to a feature branch
git checkout -b feature/class-scheduler

# 5. Push to GitHub with upstream tracking
git push -u origin feature/class-scheduler

# 6. View clean formatted graph
git log --oneline --graph --all --decorate`,
        language: 'bash',
        notes: 'Keep commits atomic and write clear conventional commit messages (feat, fix, docs, refactor, test).',
      },
      {
        id: 'git-2',
        title: 'Advanced Branching, Merge Conflict Resolution & GitHub Pull Requests',
        duration: '27:30',
        youtubeId: 'DsZnxZR_WMI',
        youtubeUrl: 'https://www.youtube.com/watch?v=DsZnxZR_WMI&list=PLb3Y42_SJDw5OjbnEv3-uDcWDcVzW80it',
        tier: 'free',
        thumbnail: 'https://images.unsplash.com/photo-1607799279861-4dd421887fb3?w=600&auto=format&fit=crop&q=80',
        description: 'Step-by-step masterclass on handling branch divergences, resolving merge conflicts, and conducting professional code reviews.',
        chapters: [
          { id: 'ch-g5', title: 'Branching Models Explained', timestamp: '00:00', seconds: 0 },
          { id: 'ch-g6', title: 'Simulating and Resolving Merge Conflicts', timestamp: '08:45', seconds: 525 },
          { id: 'ch-g7', title: 'Pull Request Reviews & Branch Protection Rules', timestamp: '18:30', seconds: 1110 },
        ],
      },
      {
        id: 'git-3',
        title: 'Interactive Rebase, Cherry-Picking & GitHub Actions CI/CD',
        duration: '34:00',
        youtubeId: 'DsZnxZR_WMI',
        youtubeUrl: 'https://www.youtube.com/watch?v=DsZnxZR_WMI&list=PLb3Y42_SJDw5OjbnEv3-uDcWDcVzW80it',
        tier: 'free',
        thumbnail: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=600&auto=format&fit=crop&q=80',
        description: 'Clean up commit histories with git rebase -i, cherry-pick hotfixes across branches, and automate test suites using GitHub Actions.',
        chapters: [
          { id: 'ch-g8', title: 'Interactive Rebase & Squash Commits', timestamp: '00:00', seconds: 0 },
          { id: 'ch-g9', title: 'git cherry-pick and git bisect', timestamp: '12:40', seconds: 760 },
          { id: 'ch-g10', title: 'Writing GitHub Actions Workflow YAML', timestamp: '23:10', seconds: 1390 },
        ],
      },
    ],
  },

  // 4. Programming and Data Structures (DSA Mastery) (Peeyush Pareek YouTube Playlist)
  {
    id: 'course-dsa-mastery',
    title: 'Programming & Data Structures (DSA Mastery)',
    subtitle: 'From Big-O complexity to Arrays, Linked Lists, Stacks, Queues, Trees, Graphs, and DP.',
    description: 'Master core computer science algorithms and problem solving with Peeyush Pareek. Step-by-step mathematical and visual breakdowns of Time & Space Complexity (Big-O), memory models, Linear Data Structures, Binary Search Trees, Heap Priority Queues, Graph Traversals (BFS/DFS), Dynamic Programming, and technical interview patterns.',
    category: 'Data Structures & Algorithms',
    tier: 'free',
    price: 0,
    rating: 4.99,
    reviewCount: 840,
    studentsEnrolled: 11500,
    thumbnail: 'https://images.unsplash.com/photo-1516116211227-bbc13c49e29a?w=800&auto=format&fit=crop&q=80',
    playlistUrl: 'https://www.youtube.com/watch?v=m68d4sWPa7k&list=PLb3Y42_SJDw69FuwrsZ1yNXH38UN7VAoN',
    playlistId: 'PLb3Y42_SJDw69FuwrsZ1yNXH38UN7VAoN',
    youtubeChannelUrl: PEEYUSH_YOUTUBE_CHANNEL,
    instructor: {
      id: 'tutor-1',
      name: 'Peeyush Pareek',
      avatar: PEEYUSH_AVATAR_URL,
      title: 'Lead Instructor | Gainstars.in',
      rating: 4.99,
      hourlyRate: 65,
    },
    totalHours: '28.0 Hours',
    lessonsCount: 20,
    level: 'All Levels',
    tags: ['Data Structures', 'Algorithms', 'DSA', 'Big-O', 'LeetCode', 'Interview Prep', 'Problem Solving'],
    certificateAvailable: true,
    skillsGained: [
      'Asymptotic Time & Space Complexity Analysis (Big-O)',
      'Linear Data Structures (Dynamic Arrays, Singly/Doubly Linked Lists, Stacks, Queues)',
      'Non-Linear Structures (Binary Trees, BST, Heaps, Trie, Graphs)',
      'Sorting & Searching Algorithms (Binary Search, MergeSort, QuickSort)',
      'Dynamic Programming, Memoization & Tabulation Patterns',
    ],
    lessons: [
      {
        id: 'dsa-1',
        title: 'Asymptotic Analysis & Big-O Time/Space Complexity Deep-Dive',
        duration: '25:30',
        youtubeId: 'm68d4sWPa7k',
        youtubeUrl: 'https://www.youtube.com/watch?v=m68d4sWPa7k&list=PLb3Y42_SJDw69FuwrsZ1yNXH38UN7VAoN',
        tier: 'free',
        thumbnail: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=600&auto=format&fit=crop&q=80',
        description: 'Understand how algorithmic efficiency scales with input size N: O(1), O(log N), O(N), O(N log N), O(N^2), and how to optimize bottlenecks.',
        chapters: [
          { id: 'ch-d1', title: 'Why Complexity Analysis Matters', timestamp: '00:00', seconds: 0 },
          { id: 'ch-d2', title: 'Best, Average & Worst Case Scenarios', timestamp: '05:40', seconds: 340 },
          { id: 'ch-d3', title: 'Analyzing Loops & Nested Iterations', timestamp: '12:15', seconds: 735 },
          { id: 'ch-d4', title: 'Space Complexity & Call Stack Frames', timestamp: '19:00', seconds: 1140 },
        ],
        annotations: [
          {
            id: 'ann-d1-1',
            lessonId: 'dsa-1',
            courseId: 'course-dsa-mastery',
            timestamp: '03:10',
            seconds: 190,
            title: 'Big-O Growth Rates Chart',
            description: 'Order of growth: O(1) < O(log N) < O(N) < O(N log N) < O(N^2) < O(2^N) < O(N!). Strive for logarithmic or linear when N > 10^5.',
            category: 'concept',
            authorName: 'Peeyush Pareek',
          },
          {
            id: 'ann-d1-2',
            lessonId: 'dsa-1',
            courseId: 'course-dsa-mastery',
            timestamp: '13:00',
            seconds: 780,
            title: 'Common Trap: Nested Loops with Dependent Bounds',
            description: '1 + 2 + ... + N = N(N+1)/2 = O(N^2). Do not assume single-level execution if the inner loop depends on outer loop index.',
            category: 'pro_tip',
            codeSnippet: `// O(N^2) Triangular Loop
for (let i = 0; i < N; i++) {
  for (let j = i + 1; j < N; j++) {
    // operations
  }
}`,
            codeLanguage: 'javascript',
            authorName: 'Peeyush Pareek',
          },
          {
            id: 'ann-d1-3',
            lessonId: 'dsa-1',
            courseId: 'course-dsa-mastery',
            timestamp: '20:15',
            seconds: 1215,
            title: 'Recursive Call Stack Space',
            description: 'Recursive depth of N frames consumes O(N) auxiliary space on the call stack unless tail-call optimized.',
            category: 'key_takeaway',
            authorName: 'Peeyush Pareek',
          },
        ],
        starterCode: `// DSA Challenge: Two Sum with O(N) Time Complexity
/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
function twoSum(nums, target) {
  const seenMap = new Map(); // Store value -> index

  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (seenMap.has(complement)) {
      return [seenMap.get(complement), i];
    }
    seenMap.set(nums[i], i);
  }

  return [];
}

// Test Runner
console.log("Two Sum result:", twoSum([2, 7, 11, 15], 9)); // Expected: [0, 1]
console.log("Two Sum result:", twoSum([3, 2, 4], 6));       // Expected: [1, 2]
`,
        language: 'javascript',
        notes: 'Using a Hash Map achieves O(N) linear time and O(N) space, avoiding the brute-force O(N^2) double loop.',
      },
      {
        id: 'dsa-2',
        title: 'Linked Lists, Stacks, Queues & Monotonic Stack Patterns',
        duration: '31:20',
        youtubeId: 'm68d4sWPa7k',
        youtubeUrl: 'https://www.youtube.com/watch?v=m68d4sWPa7k&list=PLb3Y42_SJDw69FuwrsZ1yNXH38UN7VAoN',
        tier: 'free',
        thumbnail: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=600&auto=format&fit=crop&q=80',
        description: 'Master pointer manipulation, reversing linked lists, stack evaluations, and sliding window queue patterns.',
        chapters: [
          { id: 'ch-d5', title: 'Linked List Node Pointers', timestamp: '00:00', seconds: 0 },
          { id: 'ch-d6', title: 'Fast & Slow Pointer Cycle Detection', timestamp: '09:20', seconds: 560 },
          { id: 'ch-d7', title: 'Stack Valid Parentheses Pattern', timestamp: '20:10', seconds: 1210 },
        ],
      },
      {
        id: 'dsa-3',
        title: 'Binary Trees, BST, Heaps & Graph Traversals (BFS / DFS)',
        duration: '36:45',
        youtubeId: 'm68d4sWPa7k',
        youtubeUrl: 'https://www.youtube.com/watch?v=m68d4sWPa7k&list=PLb3Y42_SJDw69FuwrsZ1yNXH38UN7VAoN',
        tier: 'free',
        thumbnail: 'https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=600&auto=format&fit=crop&q=80',
        description: 'Master binary search tree validations, priority heap structures, and graph adjacency matrix/list BFS and DFS traversals.',
        chapters: [
          { id: 'ch-d8', title: 'BST Inorder, Preorder & Postorder Traversal', timestamp: '00:00', seconds: 0 },
          { id: 'ch-d9', title: 'Min/Max Heap Priority Queue Operations', timestamp: '14:30', seconds: 870 },
          { id: 'ch-d10', title: 'Graph BFS & DFS Island Matrix Problems', timestamp: '25:10', seconds: 1510 },
        ],
      },
    ],
  },
];

export const MOCK_COMPLETION_BADGES: CourseCompletionBadge[] = [
  {
    id: 'badge-mobile-app',
    courseId: 'course-mobile-app',
    courseTitle: 'Mobile Application Development Masterclass',
    badgeName: 'Certified Mobile App Architect',
    badgeIcon: 'Smartphone',
    badgeColor: 'from-blue-600 to-indigo-700',
    description: 'Demonstrated mastery of cross-platform mobile development, touch navigation, native APIs, and deployment pipelines.',
    issuedAt: 'Aug 18, 2026',
    credentialId: 'GS-CERT-2026-MAD-1049',
    grade: 'A+ (99% Score)',
    instructorName: 'Peeyush Pareek',
    skills: ['Mobile App Dev', 'Android', 'iOS', 'UI/UX Design', 'Device Permissions', 'App Store Publishing'],
  },
  {
    id: 'badge-php-fullstack',
    courseId: 'course-php-fullstack',
    courseTitle: 'PHP Full-Stack & Web Architecture Masterclass',
    badgeName: 'PHP Full-Stack & MVC Specialist',
    badgeIcon: 'Server',
    badgeColor: 'from-purple-600 to-indigo-800',
    description: 'Mastered PHP 8.x OOP design patterns, secure MySQL PDO connectivity, REST APIs, and production MVC architecture.',
    issuedAt: 'Aug 12, 2026',
    credentialId: 'GS-CERT-2026-PHP-8832',
    grade: 'Honor Roll (98% Score)',
    instructorName: 'Peeyush Pareek',
    skills: ['PHP 8.x', 'MySQL PDO', 'OOP Design', 'MVC Architecture', 'REST APIs', 'Web Security'],
  },
  {
    id: 'badge-git-github',
    courseId: 'course-git-github',
    courseTitle: 'Git and GitHub: Complete Version Control & Collaboration Masterclass',
    badgeName: 'Git & GitHub Workflow Pro',
    badgeIcon: 'GitBranch',
    badgeColor: 'from-amber-500 to-orange-600',
    description: 'Demonstrated excellence in Git branching models, conflict resolution, GitHub PR code reviews, and CI/CD pipelines.',
    issuedAt: 'Aug 06, 2026',
    credentialId: 'GS-CERT-2026-GIT-5521',
    grade: 'A+ (100% Score)',
    instructorName: 'Peeyush Pareek',
    skills: ['Git Internals', 'Branching Strategies', 'Merge Conflict Resolution', 'GitHub Actions', 'Code Review'],
  },
  {
    id: 'badge-dsa-mastery',
    courseId: 'course-dsa-mastery',
    courseTitle: 'Programming & Data Structures (DSA Mastery)',
    badgeName: 'Algorithmic Master & DSA Champion',
    badgeIcon: 'Trophy',
    badgeColor: 'from-emerald-600 to-teal-700',
    description: 'Mastered core algorithmic problem solving, Big-O complexity analysis, Trees, Graphs, Dynamic Programming, and technical coding interviews.',
    issuedAt: 'Jul 28, 2026',
    credentialId: 'GS-CERT-2026-DSA-9944',
    grade: 'A+ (97% Score)',
    instructorName: 'Peeyush Pareek',
    skills: ['Big-O Analysis', 'Data Structures', 'Algorithms', 'Dynamic Programming', 'Graph Theory', 'Trees & Heaps'],
  },
];

export const INITIAL_STUDENT_PROFILE: UserProfile = {
  id: 'stud-alex-1',
  name: 'Alex Rivera',
  email: 'alex.rivera@gainstars.in',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  role: 'student',
  tier: 'gold',
  studentId: 'GS-STU-88204',
  joinedDate: 'June 2026',
  targetTrack: 'Full Stack & Mobile App Track',
  starPoints: 2450,
  completedLessonIds: ['mob-1', 'mob-2', 'php-1', 'git-1', 'dsa-1'],
  completedCourseIds: ['course-mobile-app', 'course-git-github'],
  earnedBadges: MOCK_COMPLETION_BADGES,
};

export const MOCK_LIVE_CLASSES: LiveClass[] = [
  {
    id: 'live-class-1',
    title: '🔴 LIVE Masterclass: Mobile App Architecture & Full-Stack Backend Integration with Peeyush Pareek',
    topic: 'Cross-Platform Mobile Architecture, PHP REST APIs & Real-time State',
    category: 'Mobile App Dev',
    instructorName: 'Peeyush Pareek',
    instructorTitle: 'Lead Instructor & Systems Architect | Gainstars.in',
    instructorAvatar: PEEYUSH_AVATAR_URL,
    thumbnail: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&auto=format&fit=crop&q=80',
    youtubeId: '_i08IOzNOek',
    startTime: 'NOW LIVE &bull; Started 15m ago',
    durationMinutes: 90,
    status: 'live',
    attendeesCount: 540,
    description: 'Join Gainstars Lead Instructor Peeyush Pareek in this hands-on live broadcast lecture. We are architecting a complete mobile application frontend communicating with modern PHP APIs, with live Q&A, chat discussion, and interactive student polls.',
    level: 'All Levels',
    prerequisites: ['Basic programming knowledge', 'Interest in mobile & backend development'],
    scratchpadCode: `// Gainstars Live Class Scratchpad with Peeyush Pareek
// Topic: Connecting Mobile App with Backend API
async function fetchCourseData(studentId) {
  console.log("📱 Fetching Gainstars courses for student:", studentId);
  try {
    const response = await fetch('/api/courses');
    const data = await response.json();
    console.log("✅ Received Courses:", data);
    return data;
  } catch (error) {
    console.error("❌ Connection error:", error);
  }
}

fetchCourseData('GS-STU-88204');`,
    questions: [
      {
        id: 'q-1',
        studentName: 'Kenji Sato',
        studentAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&auto=format&fit=crop&q=80',
        text: 'How do you handle offline data caching when a mobile device temporarily loses network connectivity?',
        upvotes: 42,
        isAnswered: true,
        answeredBy: 'Peeyush Pareek',
        answerText: 'Great question Kenji! We use an optimistic local SQLite/Room database layer that queues write mutations and synchronizes with the PHP backend when the connection restores.',
        timestamp: '10m ago',
        userUpvoted: true,
      },
      {
        id: 'q-2',
        studentName: 'Sofia Rodriguez',
        studentAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&auto=format&fit=crop&q=80',
        text: 'In Git, what is the best way to clean up several small local commits before submitting a Pull Request?',
        upvotes: 28,
        isAnswered: true,
        answeredBy: 'Peeyush Pareek',
        answerText: 'Use `git rebase -i HEAD~N` and mark the extra commits with `squash` (or `s`) to combine them into one clean atomic commit with a descriptive message.',
        timestamp: '6m ago',
        userUpvoted: true,
      },
      {
        id: 'q-3',
        studentName: 'Priya Sharma',
        studentAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=80&auto=format&fit=crop&q=80',
        text: 'What is the time complexity of searching in a balanced Binary Search Tree vs an unsorted array?',
        upvotes: 22,
        isAnswered: false,
        timestamp: '2m ago',
        userUpvoted: false,
      },
    ],
    polls: [
      {
        id: 'poll-1',
        question: 'Which mobile development ecosystem are you focusing on mastering?',
        options: [
          { id: 'opt-1', text: 'Cross-Platform Mobile Apps (Flutter / React Native)', votes: 248 },
          { id: 'opt-2', text: 'Native Android (Kotlin / Jetpack Compose)', votes: 142 },
          { id: 'opt-3', text: 'Native iOS (Swift / SwiftUI)', votes: 98 },
          { id: 'opt-4', text: 'Progressive Web Apps (PWA)', votes: 52 },
        ],
        totalVotes: 540,
        userVotedOptionId: 'opt-1',
        isClosed: false,
        correctOptionId: 'opt-1',
        explanation: 'Cross-platform mobile frameworks allow 1 unified codebase targeting Android, iOS, and Web simultaneously.',
      },
      {
        id: 'poll-2',
        question: 'In modern Git, which command safely incorporates upstream changes without creating an extra merge commit?',
        options: [
          { id: 'p2-opt-1', text: 'git pull --rebase', votes: 312 },
          { id: 'p2-opt-2', text: 'git push --force', votes: 18 },
          { id: 'p2-opt-3', text: 'git reset --hard', votes: 12 },
          { id: 'p2-opt-4', text: 'git branch -D', votes: 8 },
        ],
        totalVotes: 350,
        isClosed: false,
        correctOptionId: 'p2-opt-1',
        explanation: '`git pull --rebase` replays your local commits on top of the fetched remote branch for a clean linear commit graph.',
      },
    ],
  },
  {
    id: 'live-class-2',
    title: '⚡ Git & GitHub Engineering Masterclass: Mastering Merge Conflicts & Actions CI/CD',
    topic: 'Git Internals, Branching Strategies & DevOps Automation',
    category: 'Git & DevOps',
    instructorName: 'Peeyush Pareek',
    instructorTitle: 'Lead Instructor | Gainstars.in',
    instructorAvatar: PEEYUSH_AVATAR_URL,
    thumbnail: 'https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?w=800&auto=format&fit=crop&q=80',
    youtubeId: 'DsZnxZR_WMI',
    startTime: 'Today @ 06:00 PM (In 3 hours)',
    durationMinutes: 75,
    status: 'upcoming',
    attendeesCount: 780,
    description: 'Master professional Git workflows with Peeyush Pareek. Learn how to resolve tricky merge conflicts, use git cherry-pick, configure branch protection, and automate tests with GitHub Actions.',
    level: 'All Levels',
    prerequisites: ['Basic command line familiarity'],
    questions: [],
    polls: [],
  },
  {
    id: 'live-class-3',
    title: '🧠 DSA Live Sprint: LeetCode Hard Dynamic Programming & Graph Optimization',
    topic: 'Algorithmic Problem Solving & FAANG Technical Interviews',
    category: 'Data Structures & Algorithms',
    instructorName: 'Peeyush Pareek',
    instructorTitle: 'Lead Instructor | Gainstars.in',
    instructorAvatar: PEEYUSH_AVATAR_URL,
    thumbnail: 'https://images.unsplash.com/photo-1516116211227-bbc13c49e29a?w=800&auto=format&fit=crop&q=80',
    youtubeId: 'm68d4sWPa7k',
    startTime: 'Tomorrow @ 11:00 AM',
    durationMinutes: 90,
    status: 'upcoming',
    attendeesCount: 1040,
    description: 'Deep dive into 2D Dynamic Programming state transitions, Dijkstra shortest paths, and topological sorting with live whiteboard breakdowns by Peeyush Pareek.',
    level: 'Advanced',
    prerequisites: ['Data Structures Fundamentals', 'Recursion & Trees'],
    questions: [],
    polls: [],
  },
  {
    id: 'live-class-4',
    title: '🚀 PHP 8.4 REST Architecture, Microservices & High-Throughput Scaling',
    topic: 'Backend Architecture, Database Optimization & Nginx Load Balancing',
    category: 'PHP & Web',
    instructorName: 'Peeyush Pareek',
    instructorTitle: 'Lead Instructor | Gainstars.in',
    instructorAvatar: PEEYUSH_AVATAR_URL,
    thumbnail: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&auto=format&fit=crop&q=80',
    youtubeId: 'Mr-e7RpjCio',
    startTime: 'Friday @ 05:00 PM',
    durationMinutes: 80,
    status: 'upcoming',
    attendeesCount: 620,
    description: 'Scale PHP applications to handle thousands of requests per second. Master Redis caching, Swoole / RoadRunner async PHP, and database connection pooling.',
    level: 'Intermediate',
    prerequisites: ['PHP OOP', 'SQL Database Basics'],
    questions: [],
    polls: [],
  },
];

export const MOCK_QUIZZES: Quiz[] = [
  {
    id: 'quiz-mobile-dev',
    title: 'Mobile Application Architecture & Lifecycles Quiz',
    category: 'Mobile App Dev',
    level: 'Medium',
    durationMinutes: 15,
    xpReward: 300,
    questions: [
      {
        id: 'q-m1',
        question: 'What is the primary benefit of declarative UI frameworks (Flutter / React Native / Jetpack Compose) in mobile development?',
        options: [
          'UI automatically updates in response to state changes without manual DOM/view mutations',
          'It eliminates the need for unit testing',
          'It runs code directly on the GPU without CPU usage',
          'It bypasses mobile operating system permissions',
        ],
        correctIndex: 0,
        explanation: 'Declarative mobile UI frameworks compute visual layouts as pure functions of state: UI = f(state).',
      },
      {
        id: 'q-m2',
        question: 'Why is handling the Mobile Activity/App lifecycle crucial on Android and iOS devices?',
        options: [
          'Because the OS can kill backgrounded apps to reclaim memory at any time',
          'Because smartphones only execute code when the screen is tapped',
          'Because WiFi stops functioning after 5 minutes',
          'Because phones cannot store JSON data in RAM',
        ],
        correctIndex: 0,
        explanation: 'Mobile operating systems terminate background tasks to preserve battery and RAM. Apps must persist state during `onPause`/`onStop`.',
      },
    ],
  },
  {
    id: 'quiz-php-backend',
    title: 'PHP 8 OOP & Database Security Quiz',
    category: 'PHP & Web',
    level: 'Medium',
    durationMinutes: 15,
    xpReward: 250,
    questions: [
      {
        id: 'q-p1',
        question: 'Which PHP data abstraction layer provides secure prepared statements across multiple SQL engines?',
        options: ['PDO (PHP Data Objects)', 'mysql_connect()', 'file_get_contents()', 'eval()'],
        correctIndex: 0,
        explanation: 'PDO provides a consistent interface with parameter binding to prevent SQL injection vulnerabilities.',
      },
      {
        id: 'q-p2',
        question: 'In PHP 8, what does constructor property promotion allow you to do?',
        options: [
          'Declare and assign class properties directly inside the constructor parameter list',
          'Run constructors asynchronously',
          'Make all properties public automatically',
          'Convert PHP classes into JavaScript functions',
        ],
        correctIndex: 0,
        explanation: 'Constructor property promotion allows defining visibility modifiers (public, private, protected) directly in the parameter signature.',
      },
    ],
  },
  {
    id: 'quiz-git-github',
    title: 'Git Version Control & Branching Strategy Quiz',
    category: 'Git & DevOps',
    level: 'Medium',
    durationMinutes: 15,
    xpReward: 250,
    questions: [
      {
        id: 'q-g1',
        question: 'What is the purpose of `git stash`?',
        options: [
          'Temporarily shelves uncommitted changes so you can switch branches with a clean working directory',
          'Permanently deletes the repository history',
          'Pushes code to GitHub without a password',
          'Replaces the main branch with a backup copy',
        ],
        correctIndex: 0,
        explanation: '`git stash` takes your uncommitted modifications (staged and unstaged) and saves them on a local stack for later retrieval with `git stash pop`.',
      },
    ],
  },
];

export const MOCK_COMPETITIONS: Competition[] = [
  {
    id: 'comp-1',
    title: 'Gainstars Global Algorithm Clash: The Real-Time Stream Optimizer',
    category: 'Data Structures & Algorithms',
    difficulty: 'Hard',
    description: 'Design an algorithm that processes a continuous stream of student transactions and computes the top K star learners in real-time.',
    rules: [
      'Submissions are scored on time complexity, memory footprint, and test case accuracy.',
      'Plagiarism checks are automatically run against the codebase.',
      'Curated by Lead Instructor Peeyush Pareek.',
    ],
    prizePool: '$1,500 + 1-on-1 Mentorship VIP Pass with Peeyush Pareek',
    participantsCount: 512,
    startDate: '2026-08-15',
    endDate: '2026-08-25',
    status: 'live',
    problemStatement: `Implement \`findTopKSpenders(stream, k, windowSize)\` that processes an array of \`{ id, amount, timestamp }\` and returns the top K user IDs with the highest moving window sum.`,
    language: 'javascript',
    starterCode: `/**
 * @param {Array<{id: string, amount: number, timestamp: number}>} stream
 * @param {number} k
 * @param {number} windowSize
 * @return {Array<string>}
 */
function findTopKSpenders(stream, k, windowSize) {
  // Your optimal O(N log K) solution here
  const spendingMap = new Map();
  
  for (const item of stream) {
    spendingMap.set(item.id, (spendingMap.get(item.id) || 0) + item.amount);
  }
  
  return Array.from(spendingMap.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, k)
    .map(entry => entry[0]);
}

// Test runner
console.log("Output:", findTopKSpenders([
  { id: 'user_A', amount: 100, timestamp: 1 },
  { id: 'user_B', amount: 250, timestamp: 2 },
  { id: 'user_A', amount: 300, timestamp: 3 },
], 2, 10));
`,
    testCases: [
      { input: 'stream = 3 items, k = 2', expected: "['user_A', 'user_B']" },
      { input: 'stream = 1000 items, k = 5', expected: 'Top 5 heavy spenders computed in < 12ms' },
    ],
    leaderboard: [
      { rank: 1, name: 'Siddharth Roy', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80', score: 985, timeTaken: '14m 22s' },
      { rank: 2, name: 'Samantha Wu', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80', score: 960, timeTaken: '18m 05s' },
      { rank: 3, name: 'Lucas Silva', avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=100&auto=format&fit=crop&q=80', score: 940, timeTaken: '21m 40s' },
      { rank: 4, name: 'Alex Rivera (You)', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80', score: 890, timeTaken: '26m 10s' },
    ],
  },
];

export const MOCK_PARENT_DATA: ParentChildData = {
  childName: 'Alex Rivera',
  childAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  grade: 'Junior Developer Track @ Gainstars',
  currentStreak: 16,
  weeklyHours: 14.5,
  coursesInProgress: 4,
  certificatesEarned: 3,
  recentQuizzes: [
    { topic: 'Mobile App Architecture & Touch Lifecycles', score: 98, maxScore: 100, date: 'Yesterday' },
    { topic: 'PHP 8 OOP & Database Security', score: 95, maxScore: 100, date: '3 days ago' },
    { topic: 'Git Version Control & Branching', score: 100, maxScore: 100, date: 'Last week' },
  ],
  upcomingSessions: [
    {
      id: 'book-101',
      studentId: 'stud-1',
      studentName: 'Alex Rivera',
      tutorId: 'tutor-1',
      tutorName: 'Peeyush Pareek',
      tutorAvatar: PEEYUSH_AVATAR_URL,
      topic: 'Mobile App State Architecture & PHP Backend API Review',
      date: '2026-08-20',
      timeSlot: '04:00 PM - 05:00 PM',
      durationMinutes: 60,
      price: 65,
      status: 'upcoming',
      notes: 'Parent notified via SMS & Email. 1-on-1 live session with Peeyush Pareek.',
    },
  ],
  weeklyActivity: [
    { day: 'Mon', hours: 2.4, problemsSolved: 5 },
    { day: 'Tue', hours: 2.1, problemsSolved: 4 },
    { day: 'Wed', hours: 3.0, problemsSolved: 7 },
    { day: 'Thu', hours: 1.8, problemsSolved: 3 },
    { day: 'Fri', hours: 2.5, problemsSolved: 6 },
    { day: 'Sat', hours: 1.9, problemsSolved: 4 },
    { day: 'Sun', hours: 1.5, problemsSolved: 2 },
  ],
  tutorFeedback: [
    {
      tutorName: 'Peeyush Pareek (Lead Instructor | Gainstars.in)',
      date: 'Aug 16, 2026',
      comment: 'Alex demonstrated great progress in mobile app layouts and PHP database queries. Very proactive in debugging code and reviewing Git branches!',
      rating: 5,
    },
  ],
  strengths: ['Mobile Architecture', 'PHP & MySQL PDO', 'Git & Branching Workflows', 'Fast Algorithmic Reasoning'],
  areasToImprove: ['Complex Dynamic Programming edge cases', 'Mobile native push notification configuration'],
};

export const MOCK_PEER_REVIEWS: PeerReviewItem[] = [
  {
    id: 'peer-1',
    authorName: 'Alex Rivera',
    authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
    title: 'Mobile App Custom Touch Debounce Hook',
    description: 'Built a type-safe mobile touch debounce hook to prevent double tap race conditions.',
    language: 'typescript',
    submittedAt: '2 hours ago',
    reviewsCount: 3,
    tags: ['Mobile Dev', 'React Native', 'Custom Hooks', 'Performance'],
    code: `import { useRef, useEffect, useCallback } from 'react';

export function useDebouncedCallback<T extends (...args: any[]) => any>(
  callback: T,
  delay: number
) {
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const callbackRef = useRef(callback);
  callbackRef.current = callback;

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  return useCallback((...args: Parameters<T>) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => {
      callbackRef.current(...args);
    }, delay);
  }, [delay]);
}`,
    reviews: [
      {
        id: 'rev-1',
        reviewerName: 'Peeyush Pareek (Instructor)',
        reviewerAvatar: PEEYUSH_AVATAR_URL,
        rating: 5,
        comment: 'Clean implementation! This pattern guarantees no double-submits on mobile touch buttons.',
        timestamp: '1 hour ago',
      },
    ],
  },
];

export const INITIAL_ENROLLMENTS: import('../types').CourseEnrollment[] = [
  {
    id: 'enr-101',
    studentId: 'stud-1',
    studentName: 'Alex Rivera',
    studentEmail: 'alex.rivera@gainstars.in',
    courseId: 'course-mobile-app',
    courseTitle: 'Mobile Application Development Masterclass',
    courseThumbnail: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&auto=format&fit=crop&q=80',
    category: 'Mobile App Dev',
    enrolledAt: '2026-08-01T00:00:00Z',
    expiresAt: '2026-11-01T00:00:00Z', // 90 days validity
    accessDurationDays: 90,
    status: 'active',
    pricePaid: 0,
    progressPct: 65,
    lastAccessedAt: '2026-08-24T08:00:00Z',
  },
  {
    id: 'enr-102',
    studentId: 'stud-1',
    studentName: 'Alex Rivera',
    studentEmail: 'alex.rivera@gainstars.in',
    courseId: 'course-php-backend',
    courseTitle: 'PHP Full-Stack & Web Architecture Masterclass',
    courseThumbnail: 'https://images.unsplash.com/photo-1599507593499-a3f7f7d97f66?w=600&auto=format&fit=crop&q=80',
    category: 'PHP & Web',
    enrolledAt: '2026-08-10T00:00:00Z',
    expiresAt: '2026-11-10T00:00:00Z',
    accessDurationDays: 90,
    status: 'active',
    pricePaid: 29,
    progressPct: 40,
    lastAccessedAt: '2026-08-23T14:30:00Z',
  },
  {
    id: 'enr-103',
    studentId: 'stud-1',
    studentName: 'Alex Rivera',
    studentEmail: 'alex.rivera@gainstars.in',
    courseId: 'course-git-github',
    courseTitle: 'Git and GitHub Engineering Masterclass',
    courseThumbnail: 'https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?w=600&auto=format&fit=crop&q=80',
    category: 'Git & DevOps',
    enrolledAt: '2026-06-01T00:00:00Z',
    expiresAt: '2026-08-30T00:00:00Z', // Expiring in 6 days!
    accessDurationDays: 90,
    status: 'expiring_soon',
    pricePaid: 0,
    progressPct: 85,
    lastAccessedAt: '2026-08-22T19:00:00Z',
  },
  {
    id: 'enr-104',
    studentId: 'stud-2',
    studentName: 'Priya Sharma',
    studentEmail: 'priya.sharma@gmail.com',
    courseId: 'course-dsa-mastery',
    courseTitle: 'Programming and Data Structures (DSA Mastery)',
    courseThumbnail: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=600&auto=format&fit=crop&q=80',
    category: 'Data Structures & Algorithms',
    enrolledAt: '2026-04-01T00:00:00Z',
    expiresAt: '2026-07-01T00:00:00Z', // Expired
    accessDurationDays: 90,
    status: 'expired',
    pricePaid: 39,
    progressPct: 100,
    lastAccessedAt: '2026-07-01T00:00:00Z',
  },
];

export const INITIAL_COUPONS: import('../types').CouponCode[] = [
  {
    id: 'coup-1',
    code: 'GAIN20',
    discountPct: 20,
    active: true,
    description: '20% Off all Course Enrollments & Memberships',
    validUntil: '2026-12-31',
    maxUses: 500,
    usedCount: 142,
  },
  {
    id: 'coup-2',
    code: 'STARS50',
    discountPct: 50,
    active: true,
    description: '50% Flash Discount for Students & New Registrations',
    validUntil: '2026-09-30',
    maxUses: 200,
    usedCount: 88,
  },
  {
    id: 'coup-3',
    code: 'VIP100',
    discountPct: 100,
    active: true,
    description: '100% Scholarship Waiver (Admin / Demo Access)',
    validUntil: '2026-12-31',
    maxUses: 50,
    usedCount: 12,
  },
];

export const MOCK_GLOBAL_LEADERBOARD: import('../types').GlobalLeaderboardEntry[] = [
  {
    id: 'lead-1',
    rank: 1,
    name: 'Aarav Mehta',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=120&auto=format&fit=crop&q=80',
    country: 'India',
    countryFlag: '🇮🇳',
    tier: 'vip',
    totalXP: 5840,
    weeklyHighScore: 1420,
    quizzesCompleted: 64,
    accuracyRate: 99.2,
    streakDays: 28,
    topTrack: 'Data Structures & Algorithms',
    badges: ['Grandmaster', 'Algorithm Titan', 'Weekly Champion'],
    changeStatus: 'same',
    changePositions: 0,
  },
  {
    id: 'lead-2',
    rank: 2,
    name: 'Elena Rostova',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&auto=format&fit=crop&q=80',
    country: 'Germany',
    countryFlag: '🇩🇪',
    tier: 'gold',
    totalXP: 5210,
    weeklyHighScore: 1290,
    quizzesCompleted: 58,
    accuracyRate: 98.4,
    streakDays: 22,
    topTrack: 'Mobile App Dev',
    badges: ['Mobile Architect', 'Bug Hunter', 'Speed Demon'],
    changeStatus: 'up',
    changePositions: 1,
  },
  {
    id: 'lead-3',
    rank: 3,
    name: 'Kenji Takahashi',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80',
    country: 'Japan',
    countryFlag: '🇯🇵',
    tier: 'vip',
    totalXP: 4980,
    weeklyHighScore: 1180,
    quizzesCompleted: 52,
    accuracyRate: 97.6,
    streakDays: 19,
    topTrack: 'PHP & Web',
    badges: ['Backend Maestro', 'PDO Security Specialist'],
    changeStatus: 'down',
    changePositions: 1,
  },
  {
    id: 'lead-4',
    rank: 4,
    name: 'Alex Rivera (You)',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80',
    country: 'United States',
    countryFlag: '🇺🇸',
    tier: 'premium',
    totalXP: 4420,
    weeklyHighScore: 990,
    quizzesCompleted: 46,
    accuracyRate: 96.8,
    streakDays: 16,
    topTrack: 'Mobile App Dev',
    badges: ['Rising Star', 'Quiz Gladiator', 'Git Expert'],
    isCurrentUser: true,
    changeStatus: 'up',
    changePositions: 2,
  },
  {
    id: 'lead-5',
    rank: 5,
    name: 'Priya Sharma',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120&auto=format&fit=crop&q=80',
    country: 'India',
    countryFlag: '🇮🇳',
    tier: 'gold',
    totalXP: 4150,
    weeklyHighScore: 920,
    quizzesCompleted: 44,
    accuracyRate: 96.1,
    streakDays: 14,
    topTrack: 'Git & DevOps',
    badges: ['Git Rebase Ninja', 'CI/CD Champion'],
    changeStatus: 'same',
    changePositions: 0,
  },
  {
    id: 'lead-6',
    rank: 6,
    name: 'Mateo Rossi',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&auto=format&fit=crop&q=80',
    country: 'Italy',
    countryFlag: '🇮🇹',
    tier: 'premium',
    totalXP: 3890,
    weeklyHighScore: 860,
    quizzesCompleted: 39,
    accuracyRate: 95.3,
    streakDays: 11,
    topTrack: 'Data Structures & Algorithms',
    badges: ['Tree & Graph Master'],
    changeStatus: 'up',
    changePositions: 3,
  },
  {
    id: 'lead-7',
    rank: 7,
    name: 'Chloe Dubois',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&auto=format&fit=crop&q=80',
    country: 'France',
    countryFlag: '🇫🇷',
    tier: 'free',
    totalXP: 3620,
    weeklyHighScore: 790,
    quizzesCompleted: 36,
    accuracyRate: 94.7,
    streakDays: 9,
    topTrack: 'PHP & Web',
    badges: ['MySQL Master'],
    changeStatus: 'down',
    changePositions: 1,
  },
  {
    id: 'lead-8',
    rank: 8,
    name: 'Liam Chen',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=120&auto=format&fit=crop&q=80',
    country: 'Singapore',
    countryFlag: '🇸🇬',
    tier: 'gold',
    totalXP: 3340,
    weeklyHighScore: 740,
    quizzesCompleted: 33,
    accuracyRate: 93.9,
    streakDays: 8,
    topTrack: 'Mobile App Dev',
    badges: ['Cross-Platform Builder'],
    changeStatus: 'same',
    changePositions: 0,
  },
];

