import express, { Router, Request, Response } from 'express';
import { backendStore } from './dataStore';

export const apiRouter = Router();

apiRouter.use(express.json());

// ----------------------------------------------------
// Health Check
// ----------------------------------------------------
apiRouter.get('/health', (req: Request, res: Response) => {
  res.json({
    status: 'ok',
    service: 'Gainstars TechStudio Backend API',
    version: '2.5.0',
    timestamp: new Date().toISOString(),
    gateways: {
      stripe: Boolean(process.env.STRIPE_SECRET_KEY),
      razorpay: Boolean(process.env.RAZORPAY_KEY_ID),
      sandboxDirect: true,
      upiInstant: true,
    },
  });
});

// ----------------------------------------------------
// Courses API (CRUD & Updates)
// ----------------------------------------------------
apiRouter.get('/courses', (req: Request, res: Response) => {
  try {
    const courses = backendStore.getCourses();
    res.json({ success: true, count: courses.length, data: courses });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

apiRouter.get('/courses/:id', (req: Request, res: Response) => {
  const course = backendStore.getCourseById(req.params.id);
  if (!course) {
    return res.status(404).json({ success: false, error: 'Course not found' });
  }
  res.json({ success: true, data: course });
});

apiRouter.post('/courses', (req: Request, res: Response) => {
  try {
    const course = backendStore.createCourse(req.body);
    res.status(201).json({ success: true, message: 'Course created successfully', data: course });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

apiRouter.put('/courses/:id', (req: Request, res: Response) => {
  try {
    const updated = backendStore.updateCourse(req.params.id, req.body);
    if (!updated) {
      return res.status(404).json({ success: false, error: 'Course not found' });
    }
    res.json({ success: true, message: 'Course updated', data: updated });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

apiRouter.delete('/courses/:id', (req: Request, res: Response) => {
  const deleted = backendStore.deleteCourse(req.params.id);
  if (!deleted) {
    return res.status(404).json({ success: false, error: 'Course not found' });
  }
  res.json({ success: true, message: 'Course deleted' });
});

// ----------------------------------------------------
// Tutors API & Admin Approval Workflow
// ----------------------------------------------------
// Public endpoint gets ONLY approved tutors unless all=true (for admin)
apiRouter.get('/tutors', (req: Request, res: Response) => {
  try {
    const includeAll = req.query.all === 'true' || req.query.role === 'admin';
    const tutors = backendStore.getTutors(includeAll);
    res.json({
      success: true,
      count: tutors.length,
      approvedCount: tutors.filter((t) => t.approvalStatus === 'approved').length,
      pendingCount: tutors.filter((t) => t.approvalStatus === 'pending_approval').length,
      data: tutors,
    });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

apiRouter.get('/tutors/:id', (req: Request, res: Response) => {
  const tutor = backendStore.getTutorById(req.params.id);
  if (!tutor) {
    return res.status(404).json({ success: false, error: 'Tutor not found' });
  }
  res.json({ success: true, data: tutor });
});

// Prospective tutors submit an application
apiRouter.post('/tutors/apply', (req: Request, res: Response) => {
  try {
    const { name, email, title, bio, hourlyRate, skills, experienceYears, demoVideoUrl, githubUrl, linkedinUrl, portfolioUrl } = req.body;
    
    if (!name || !email || !title) {
      return res.status(400).json({ success: false, error: 'Name, email, and title are required' });
    }

    const application = backendStore.applyTutor({
      name,
      email,
      title,
      bio: bio || 'Gainstars Mentor Applicant',
      hourlyRate: Number(hourlyRate) || 45,
      skills: Array.isArray(skills) ? skills : [skills || 'Software Engineering'],
      experienceYears: Number(experienceYears) || 2,
      demoVideoUrl,
      githubUrl,
      linkedinUrl,
      portfolioUrl,
    });

    res.status(201).json({
      success: true,
      message: 'Tutor application submitted successfully! Our Admin board will review your credentials within 24 hours.',
      data: application,
    });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Admin approves, rejects, or suspends a tutor
apiRouter.put('/tutors/:id/approval', (req: Request, res: Response) => {
  try {
    const { status, adminNotes, rejectionReason, reviewedBy } = req.body;
    if (!['approved', 'rejected', 'suspended', 'pending_approval'].includes(status)) {
      return res.status(400).json({ success: false, error: 'Invalid approval status value' });
    }

    const updated = backendStore.updateTutorApprovalStatus(
      req.params.id,
      status,
      adminNotes,
      rejectionReason,
      reviewedBy || 'Gainstars Admin Board'
    );

    if (!updated) {
      return res.status(404).json({ success: false, error: 'Tutor not found' });
    }

    res.json({
      success: true,
      message: `Tutor ${updated.name} status updated to '${status}'.`,
      data: updated,
    });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ----------------------------------------------------
// Payment Gateway APIs
// ----------------------------------------------------
// 1. Create Payment Order
apiRouter.post('/payments/create-order', (req: Request, res: Response) => {
  try {
    const { itemId, itemType, itemTitle, amount, currency, couponCode, studentId, studentName, studentEmail, tutorId, bookingDetails } = req.body;

    if (!itemId || !itemType || typeof amount !== 'number') {
      return res.status(400).json({ success: false, error: 'itemId, itemType, and valid amount are required' });
    }

    const order = backendStore.createPaymentOrder({
      itemId,
      itemType,
      itemTitle: itemTitle || 'Gainstars Order',
      amount,
      currency: currency || 'USD',
      couponCode,
      studentId: studentId || 'stud-1',
      studentName: studentName || 'Student',
      studentEmail: studentEmail || 'student@gainstars.in',
      tutorId,
      bookingDetails,
    });

    res.json({
      success: true,
      message: 'Payment order initialized',
      data: order,
    });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// 2. Verify & Process Payment
apiRouter.post('/payments/verify', (req: Request, res: Response) => {
  try {
    const {
      orderId,
      paymentMethod,
      gateway,
      itemType,
      itemId,
      itemTitle,
      amount,
      currency,
      studentId,
      studentName,
      studentEmail,
      cardLast4,
      cardBrand,
      upiId,
      bankName,
      discountAmount,
      taxAmount,
      couponCode,
      tutorId,
      bookingDetails,
    } = req.body;

    if (!orderId || !itemType || typeof amount !== 'number') {
      return res.status(400).json({ success: false, error: 'Missing required payment verification parameters' });
    }

    const transaction = backendStore.verifyPayment({
      orderId,
      paymentMethod: paymentMethod || 'card',
      gateway: gateway || (paymentMethod === 'upi' ? 'razorpay' : 'stripe'),
      itemType,
      itemId,
      itemTitle: itemTitle || 'Gainstars Purchase',
      amount,
      currency: currency || 'USD',
      studentId: studentId || 'stud-1',
      studentName: studentName || 'Gainstars Student',
      studentEmail: studentEmail || 'student@gainstars.in',
      cardLast4,
      cardBrand,
      upiId,
      bankName,
      discountAmount,
      taxAmount,
      couponCode,
      tutorId,
      bookingDetails,
    });

    res.json({
      success: true,
      message: 'Payment processed and verified successfully!',
      data: {
        transaction,
        receipt: {
          invoiceNumber: transaction.invoiceNumber,
          paidAt: transaction.createdAt,
          amount: transaction.amount,
          currency: transaction.currency,
          itemTitle: transaction.itemTitle,
          customerName: transaction.userName,
          customerEmail: transaction.userEmail,
        },
      },
    });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// 3. Transactions List / Payment History
apiRouter.get('/payments/history', (req: Request, res: Response) => {
  try {
    const transactions = backendStore.getTransactions();
    const userId = req.query.userId as string;
    
    const filtered = userId
      ? transactions.filter((t) => t.userId === userId)
      : transactions;

    res.json({
      success: true,
      count: filtered.length,
      data: filtered,
    });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// 4. Payment Refund
apiRouter.post('/payments/refund', (req: Request, res: Response) => {
  try {
    const { transactionId, reason } = req.body;
    if (!transactionId) {
      return res.status(400).json({ success: false, error: 'transactionId is required' });
    }

    const refunded = backendStore.refundTransaction(transactionId, reason);
    if (!refunded) {
      return res.status(404).json({ success: false, error: 'Transaction not found' });
    }

    res.json({
      success: true,
      message: `Transaction ${transactionId} refunded successfully.`,
      data: refunded,
    });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ----------------------------------------------------
// Bookings API
// ----------------------------------------------------
apiRouter.get('/bookings', (req: Request, res: Response) => {
  try {
    const bookings = backendStore.getBookings();
    res.json({ success: true, count: bookings.length, data: bookings });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

apiRouter.post('/bookings', (req: Request, res: Response) => {
  try {
    const booking = backendStore.createBooking(req.body);
    res.status(201).json({ success: true, message: 'Session booked successfully', data: booking });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

apiRouter.put('/bookings/:id/status', (req: Request, res: Response) => {
  try {
    const { status } = req.body;
    const updated = backendStore.updateBookingStatus(req.params.id, status);
    if (!updated) {
      return res.status(404).json({ success: false, error: 'Booking not found' });
    }
    res.json({ success: true, message: 'Booking status updated', data: updated });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ----------------------------------------------------
// Platform Announcements & Broadcasts
// ----------------------------------------------------
apiRouter.get('/announcements', (req: Request, res: Response) => {
  try {
    const announcements = backendStore.getAnnouncements();
    res.json({ success: true, count: announcements.length, data: announcements });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

apiRouter.post('/announcements', (req: Request, res: Response) => {
  try {
    const ann = backendStore.createAnnouncement(req.body);
    res.status(201).json({ success: true, message: 'Announcement published', data: ann });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

apiRouter.put('/announcements/:id/toggle', (req: Request, res: Response) => {
  try {
    const active = backendStore.toggleAnnouncement(req.params.id);
    res.json({ success: true, message: `Announcement ${active ? 'activated' : 'deactivated'}` });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ----------------------------------------------------
// Admin Management & Analytics Stats
// ----------------------------------------------------
apiRouter.get('/admin/stats', (req: Request, res: Response) => {
  try {
    const stats = backendStore.getAdminStats();
    res.json({ success: true, data: stats });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

apiRouter.get('/admin/settings', (req: Request, res: Response) => {
  try {
    const settings = backendStore.getSettings();
    res.json({ success: true, data: settings });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

apiRouter.put('/admin/settings', (req: Request, res: Response) => {
  try {
    const updated = backendStore.updateSettings(req.body);
    res.json({ success: true, message: 'Platform settings updated', data: updated });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ----------------------------------------------------
// Student Course Enrollments & Limited Period Access
// ----------------------------------------------------
apiRouter.get('/enrollments', (req: Request, res: Response) => {
  try {
    const studentId = req.query.studentId as string;
    const enrollments = backendStore.getEnrollments(studentId);
    res.json({
      success: true,
      count: enrollments.length,
      activeCount: enrollments.filter((e) => e.status === 'active').length,
      expiringCount: enrollments.filter((e) => e.status === 'expiring_soon').length,
      expiredCount: enrollments.filter((e) => e.status === 'expired').length,
      data: enrollments,
    });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Admin manual course allocation with duration
apiRouter.post('/enrollments/allocate', (req: Request, res: Response) => {
  try {
    const { studentId, studentName, studentEmail, courseId, accessDurationDays, pricePaid } = req.body;
    if (!studentId || !courseId) {
      return res.status(400).json({ success: false, error: 'studentId and courseId are required' });
    }

    const course = backendStore.getCourseById(courseId);
    if (!course) {
      return res.status(404).json({ success: false, error: 'Course not found' });
    }

    const enrollment = backendStore.allocateCourse({
      studentId,
      studentName: studentName || 'Student',
      studentEmail: studentEmail || 'student@gainstars.in',
      courseId,
      courseTitle: course.title,
      courseThumbnail: course.thumbnail,
      category: course.category,
      accessDurationDays: Number(accessDurationDays) || course.validityDays || 90,
      pricePaid: Number(pricePaid) || 0,
      transactionId: `ADMIN-ALLOC-${Date.now()}`,
    });

    res.status(201).json({
      success: true,
      message: `Course '${course.title}' successfully allocated to ${enrollment.studentName} for ${enrollment.accessDurationDays} days.`,
      data: enrollment,
    });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Extend enrollment duration
apiRouter.post('/enrollments/:id/extend', (req: Request, res: Response) => {
  try {
    const { additionalDays } = req.body;
    const days = Number(additionalDays) || 30;
    const updated = backendStore.extendEnrollment(req.params.id, days);
    if (!updated) {
      return res.status(404).json({ success: false, error: 'Enrollment record not found' });
    }
    res.json({
      success: true,
      message: `Access extended by ${days} days until ${new Date(updated.expiresAt).toLocaleDateString()}.`,
      data: updated,
    });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Revoke access
apiRouter.post('/enrollments/:id/revoke', (req: Request, res: Response) => {
  try {
    const success = backendStore.revokeEnrollment(req.params.id);
    if (!success) {
      return res.status(404).json({ success: false, error: 'Enrollment not found' });
    }
    res.json({ success: true, message: 'Course access revoked.' });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ----------------------------------------------------
// Promo & Coupon Code Management
// ----------------------------------------------------
apiRouter.get('/coupons', (req: Request, res: Response) => {
  try {
    const coupons = backendStore.getCoupons();
    res.json({ success: true, count: coupons.length, data: coupons });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

apiRouter.post('/coupons', (req: Request, res: Response) => {
  try {
    const coupon = backendStore.createCoupon(req.body);
    res.status(201).json({ success: true, message: 'Coupon created', data: coupon });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

apiRouter.put('/coupons/:id/toggle', (req: Request, res: Response) => {
  try {
    const active = backendStore.toggleCoupon(req.params.id);
    res.json({ success: true, message: `Coupon ${active ? 'activated' : 'deactivated'}` });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

apiRouter.delete('/coupons/:id', (req: Request, res: Response) => {
  try {
    const deleted = backendStore.deleteCoupon(req.params.id);
    res.json({ success: deleted, message: deleted ? 'Coupon deleted' : 'Coupon not found' });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ----------------------------------------------------
// VidyaMarg AI (विद्यामार्ग) - Sanskrit-Inspired Course & Career Guide
// ----------------------------------------------------
apiRouter.post('/ai/course-advisor', (req: Request, res: Response) => {
  try {
    const { experienceLevel, careerGoal, weeklyHours, learningPace, budgetPreference } = req.body;
    const courses = backendStore.getCourses();

    // Default Sanskrit Path Metadata
    let topCourseId = 'course-mobile-app';
    let sanskritName = 'चलदूरवाणी शिल्प (Chala-Duravani Shilpa)';
    let sanskritMotto = 'विद्या ददाति विनयं विनयाद्याति पात्रताम्';
    let sanskritMeaning = 'True knowledge grants humility; from humility comes capability and career excellence.';
    let fitReason = 'Master cross-platform mobile engineering with native Android & iOS system lifecycles and App Store release pipelines.';
    let suggestedPace = '4-6 hours per week';
    let prerequisites = ['Basic programming logic and computer literacy'];
    let keyOutcomes = [
      'Build and publish 3 production-grade mobile applications for Google Play & iOS App Store',
      'Master responsive touch viewports, safe area insets, and offline SQLite synchronization',
      'Integrate device hardware APIs (Camera, Biometrics, Geolocation, Push Notifications)',
      'Prepare for Senior Mobile Developer technical interview loops',
    ];
    let semesterMilestones = [
      { week: 'Weeks 1-3', milestone: 'Mobile Architecture & Declarative UI', deliverable: 'Cross-platform responsive layout & navigation stacks' },
      { week: 'Weeks 4-6', milestone: 'State Management & Async Networking', deliverable: 'REST API integration with offline-first data caching' },
      { week: 'Weeks 7-9', milestone: 'Device APIs & Native Bridge Modules', deliverable: 'Push notifications, camera capture, and secure biometric login' },
      { week: 'Weeks 10-12', milestone: 'Publishing, CI/CD & Capstone Release', deliverable: 'Signed release bundle (APK/AAB/IPA) shipped to App Store' },
    ];
    let careerTrajectory = {
      role: 'Cross-Platform Mobile Engineer / Lead App Architect',
      salaryBand: '$95,000 - $155,000 / ₹14 - ₹32 LPA',
      industryDemand: 'High (Mobile commerce, fintech, healthcare & SaaS apps)',
    };
    let capstoneProject = {
      title: 'Gainstars Mobile Pulse — Offline-First Social Learning App',
      techStack: ['React Native / Kotlin', 'SQLite Offline Sync', 'WebSockets', 'Push Notifications'],
      description: 'A complete mobile application featuring video lesson caching, live synchronized chat, and in-app code editor.',
    };

    if (careerGoal === 'mobile_apps') {
      topCourseId = 'course-mobile-app';
      sanskritName = 'चलदूरवाणी शिल्प (Chala-Duravani Shilpa)';
      fitReason = "Peeyush Pareek's Mobile Application Development Masterclass is the definitive track for crafting native & cross-platform Android & iOS apps with real-world architecture.";
    } else if (careerGoal === 'backend_cloud' || careerGoal === 'web_fullstack') {
      topCourseId = 'course-php-fullstack';
      sanskritName = 'पृष्ठभाग वास्तुविद्या (Prishthabhaga Vastu - Backend Systems)';
      sanskritMotto = 'सुसंरचितं कर्म सिद्धिप्रदम्';
      sanskritMeaning = 'A well-structured system is the true foundation of everlasting scalability.';
      fitReason = "Peeyush Pareek's PHP Full-Stack & Web Architecture Masterclass delivers production-scale PHP 8.3 OOP, secure PDO database architecture, and RESTful microservices.";
      prerequisites = ['Basic HTML/CSS and fundamentals of web requests'];
      keyOutcomes = [
        'Architect secure MySQL databases with index optimization and PDO prepared statements',
        'Build scalable RESTful APIs with JWT authentication, rate limiting, and CSRF/XSS defense',
        'Implement MVC architecture with custom routing and containerized Docker deployment',
        'Master backend security best practices for enterprise web platforms',
      ];
      semesterMilestones = [
        { week: 'Weeks 1-3', milestone: 'Modern PHP 8 OOP & Type Systems', deliverable: 'Class hierarchies, interfaces, and strict type validation' },
        { week: 'Weeks 4-6', milestone: 'Secure PDO Database Architecture', deliverable: 'Relational schema design, indexes, and SQL injection defense' },
        { week: 'Weeks 7-9', milestone: 'RESTful API Engineering & Auth', deliverable: 'Token authentication, CORS, and endpoint rate limiters' },
        { week: 'Weeks 10-12', milestone: 'MVC Framework & Production Deployment', deliverable: 'Full-stack enterprise application hosted on Linux VPS' },
      ];
      careerTrajectory = {
        role: 'Full-Stack Web Architect / Senior PHP Backend Engineer',
        salaryBand: '$90,000 - $145,000 / ₹12 - ₹28 LPA',
        industryDemand: 'Very High (Enterprise ERPs, financial portals, high-traffic SaaS)',
      };
      capstoneProject = {
        title: 'Gainstars Core — Enterprise Course & Payment Gateway Portal',
        techStack: ['PHP 8.3 OOP', 'MySQL PDO', 'Docker', 'Stripe/Razorpay API', 'Tailwind CSS'],
        description: 'Multi-tenant educational management system with role-based access control (RBAC), automated invoicing, and secure webhooks.',
      };
    } else if (careerGoal === 'dsa_interview') {
      topCourseId = 'course-dsa-mastery';
      sanskritName = 'तर्कशास्त्र व कलनविधि (Tarkashastra & Kalanavidhi - Logic & Algorithms)';
      sanskritMotto = 'अभ्यासात् साध्यते सर्वम्';
      sanskritMeaning = 'Through disciplined practice, every complex algorithmic challenge is conquered.';
      fitReason = "Peeyush Pareek's Programming and Data Structures (DSA Mastery) masterclass prepares you to crack Tier-1 FAANG/Unicorn technical interviews with 75+ curated algorithmic patterns.";
      prerequisites = ['Any basic programming language (TypeScript, C++, Java, or Python)'];
      keyOutcomes = [
        'Master Big-O asymptotic analysis (Time & Space complexity guarantees)',
        'Solve dynamic programming, graph traversals (BFS/DFS), and binary search tree problems in under 25 minutes',
        'Acquire pattern recognition for sliding window, two pointers, backtracking, and monotonic stacks',
        'Achieve confidence for Top Tech technical coding rounds',
      ];
      semesterMilestones = [
        { week: 'Weeks 1-3', milestone: 'Linear Structures & Complexity Analysis', deliverable: 'Arrays, Two Pointers, Sliding Window, Linked Lists' },
        { week: 'Weeks 4-6', milestone: 'Trees, Heaps & Recursion Trees', deliverable: 'Binary Search Trees, Tries, Priority Queues' },
        { week: 'Weeks 7-9', milestone: 'Graph Theory & Shortest Path', deliverable: 'BFS/DFS, Topological Sort, Dijkstra, Union-Find' },
        { week: 'Weeks 10-12', milestone: 'Dynamic Programming & Mock Interviews', deliverable: '1D/2D DP optimization, Bit Manipulation, FAANG contest mocks' },
      ];
      careerTrajectory = {
        role: 'Software Development Engineer (SDE I / SDE II at FAANG & Tier-1 Tech)',
        salaryBand: '$110,000 - $185,000 / ₹18 - ₹45 LPA',
        industryDemand: 'Highest (Global product engineering, cloud infra, fintech)',
      };
      capstoneProject = {
        title: 'Algorithmic Visualizer & High-Concurrency Matchmaking Engine',
        techStack: ['TypeScript', 'C++', 'Graph Algorithms', 'D3.js / WebGL'],
        description: 'Interactive execution visualizer stepping through Dijkstra, A*, and DP state matrices in real time.',
      };
    } else if (careerGoal === 'ai_python') {
      topCourseId = 'course-python-ai';
      sanskritName = 'कृत्रिम बुद्धिमत्ता (Kritrima Buddhimatta - AI Engineering)';
      sanskritMotto = 'प्रज्ञा प्रतिष्ठा लोकानाम्';
      sanskritMeaning = 'Wisdom and intelligence are the true foundation of the world.';
      fitReason = 'Master modern Python syntax, PyTorch neural networks, and Gemini AI agentic workflows from ground zero.';
      prerequisites = ['Basic mathematical logic and programming fundamentals'];
      keyOutcomes = [
        'Build and fine-tune machine learning models with PyTorch & Scikit-Learn',
        'Integrate Google Gemini API with multimodal vision, tool calling, and streaming',
        'Deploy intelligent agents and RAG pipelines for production systems',
      ];
      semesterMilestones = [
        { week: 'Weeks 1-3', milestone: 'Pythonic Mastery & Scientific Computing', deliverable: 'NumPy, Pandas, vectorized matrix operations' },
        { week: 'Weeks 4-6', milestone: 'Neural Networks & Deep Learning', deliverable: 'PyTorch classification and computer vision models' },
        { week: 'Weeks 7-9', milestone: 'Generative AI & LLM Engineering', deliverable: 'Gemini 2.5 Flash agents, structured outputs & RAG vector search' },
        { week: 'Weeks 10-12', milestone: 'Production AI Deployment & Capstone', deliverable: 'Cloud Run deployed multi-agent AI system' },
      ];
      careerTrajectory = {
        role: 'AI / Machine Learning Engineer & LLM Solutions Architect',
        salaryBand: '$115,000 - $175,000 / ₹16 - ₹38 LPA',
        industryDemand: 'Exponential Growth (AI agents, automation, enterprise intelligence)',
      };
      capstoneProject = {
        title: 'Astra AI Autonomous Code Tutor & Live Debugger',
        techStack: ['Python 3.12', 'Gemini API', 'FastAPI', 'Vector Embeddings', 'React 19'],
        description: 'Intelligent multi-agent assistant that analyzes student code errors and generates custom study cheat-sheets.',
      };
    } else {
      topCourseId = 'course-git-github';
      sanskritName = 'प्रसंस्करण संकलन (Prasanskarana Sankalana - DevOps)';
      sanskritMotto = 'संहतिः कार्यसाधिका';
      sanskritMeaning = 'Collaboration and united execution accomplish the greatest works.';
      fitReason = "Peeyush Pareek's Git & GitHub Engineering Masterclass is the universal foundation for modern software teamwork, merge conflict mastery, and automated CI/CD.";
      prerequisites = ['None (Complete Beginner Friendly)'];
      keyOutcomes = [
        'Master Git branching strategies, interactive rebasing, and cherry-picking',
        'Resolve complex multi-file merge conflicts without breaking production',
        'Create automated GitHub Actions workflows for testing and deployment',
      ];
      semesterMilestones = [
        { week: 'Weeks 1-2', milestone: 'Git Core Plumbing & Tree Architecture', deliverable: 'Commits, blobs, trees, staging mechanics' },
        { week: 'Weeks 3-4', milestone: 'Branching & Remote Synchronization', deliverable: 'Feature branch workflows, pull requests, code reviews' },
        { week: 'Weeks 5-6', milestone: 'Interactive Rebasing & Conflict Resolution', deliverable: 'Squashing, rebase onto main, conflict debugging' },
        { week: 'Weeks 7-8', milestone: 'GitHub Actions & CI/CD Pipelines', deliverable: 'Automated lint, build & deployment workflows' },
      ];
      careerTrajectory = {
        role: 'DevOps Engineer / Release Manager / Software Engineer',
        salaryBand: '$85,000 - $140,000 / ₹10 - ₹24 LPA',
        industryDemand: 'Universal (Every tech team requires expert version control)',
      };
      capstoneProject = {
        title: 'Zero-Downtime Multi-Branch CI/CD Release Pipeline',
        techStack: ['Git', 'GitHub Actions', 'Docker', 'Bash Scripting'],
        description: 'Automated CI/CD suite running semantic versioning, pull request automated testing, and container deployment.',
      };
    }

    const matchedCourse = courses.find((c) => c.id === topCourseId) || courses[0];

    const hours = Number(weeklyHours) || 6;
    const paceText = learningPace === 'fast_track' ? 'Fast Track (6-8 Weeks)' : learningPace === 'weekend_only' ? 'Weekend Intensive (14 Weeks)' : 'Steady Pace (10-12 Weeks)';

    res.json({
      success: true,
      recommendation: {
        courseId: matchedCourse.id,
        courseTitle: matchedCourse.title,
        matchScore: 98,
        sanskritName,
        sanskritMotto,
        sanskritMeaning,
        fitReason,
        suggestedPace: `${hours} Hours/Week • ${paceText}`,
        accessValidity: `${matchedCourse.validityDays || 90} Days Access Included (${matchedCourse.tier.toUpperCase()} Tier)`,
        prerequisites,
        keyOutcomes,
        recommendedTier: matchedCourse.tier,
        semesterMilestones,
        careerTrajectory,
        capstoneProject,
        course: matchedCourse,
      },
    });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ----------------------------------------------------
// Free Database Auth & Registration APIs
// ----------------------------------------------------
apiRouter.post('/auth/register', (req: Request, res: Response) => {
  try {
    const { name, email, password, role, targetTrack, experienceLevel, phone } = req.body;
    if (!name || !email) {
      return res.status(400).json({ success: false, error: 'Full name and email are required.' });
    }

    const user = backendStore.registerUser({
      name,
      email,
      password: password || 'gainstars123',
      role: role || 'student',
      targetTrack: targetTrack || 'Full Stack Web & AI',
      experienceLevel,
      phone,
    });

    res.status(201).json({
      success: true,
      message: `Welcome to Gainstars Academy! Your student ID is ${user.studentId}.`,
      data: user,
    });
  } catch (err: any) {
    res.status(400).json({ success: false, error: err.message });
  }
});

apiRouter.post('/auth/login', (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    if (!email) {
      return res.status(400).json({ success: false, error: 'Email is required.' });
    }

    const user = backendStore.loginUser(email, password);
    res.json({
      success: true,
      message: `Successfully logged in as ${user.name}`,
      data: user,
    });
  } catch (err: any) {
    res.status(401).json({ success: false, error: err.message });
  }
});

apiRouter.get('/auth/users', (req: Request, res: Response) => {
  try {
    const users = backendStore.getUsers();
    res.json({
      success: true,
      count: users.length,
      data: users.map((u) => ({
        id: u.id,
        studentId: u.studentId,
        name: u.name,
        email: u.email,
        role: u.role,
        tier: u.tier,
        starPoints: u.starPoints,
        joinedDate: u.joinedDate,
        targetTrack: u.targetTrack,
        isRegistered: u.isRegistered,
      })),
    });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

apiRouter.put('/auth/profile', (req: Request, res: Response) => {
  try {
    const { id, ...updates } = req.body;
    if (!id) {
      return res.status(400).json({ success: false, error: 'User ID is required.' });
    }
    const updated = backendStore.updateUserProfile(id, updates);
    if (!updated) {
      return res.status(404).json({ success: false, error: 'User not found.' });
    }
    res.json({ success: true, message: 'Profile updated successfully', data: updated });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ----------------------------------------------------
// Video Annotations & Bookmarks APIs
// ----------------------------------------------------
apiRouter.get('/video-annotations/:lessonId', (req: Request, res: Response) => {
  try {
    const annotations = backendStore.getVideoAnnotations(req.params.lessonId);
    res.json({ success: true, count: annotations.length, data: annotations });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

apiRouter.post('/video-annotations', (req: Request, res: Response) => {
  try {
    const { lessonId, courseId, timestamp, seconds, title, description, category, codeSnippet, authorName } = req.body;
    if (!lessonId || !title) {
      return res.status(400).json({ success: false, error: 'lessonId and title are required' });
    }
    const annotation = backendStore.addVideoAnnotation({
      id: `ann-${Date.now()}`,
      lessonId,
      courseId: courseId || '',
      timestamp: timestamp || '00:00',
      seconds: Number(seconds) || 0,
      title,
      description: description || '',
      category: category || 'user_note',
      codeSnippet,
      authorName: authorName || 'Student',
      isUserCreated: true,
    });
    res.status(201).json({ success: true, message: 'Annotation added', data: annotation });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ----------------------------------------------------
// Video Notes Storage
// ----------------------------------------------------
apiRouter.post('/notes/save', (req: Request, res: Response) => {
  try {
    const { studentId, lessonId, noteText } = req.body;
    if (!studentId || !lessonId) {
      return res.status(400).json({ success: false, error: 'studentId and lessonId are required' });
    }
    backendStore.saveUserLessonNote(studentId, lessonId, noteText || '');
    res.json({ success: true, message: 'Note saved successfully to database.' });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

apiRouter.get('/notes/:studentId/:lessonId', (req: Request, res: Response) => {
  try {
    const note = backendStore.getUserLessonNote(req.params.studentId, req.params.lessonId);
    res.json({ success: true, note });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});


