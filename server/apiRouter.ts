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
// AI Course Selection & Career Track Advisor
// ----------------------------------------------------
apiRouter.post('/ai/course-advisor', (req: Request, res: Response) => {
  try {
    const { experienceLevel, careerGoal, weeklyHours, learningPace, budgetPreference } = req.body;
    const courses = backendStore.getCourses();

    // Map goal to primary match
    let topCourseId = 'course-mobile-app';
    let fitReason = 'High demand mobile engineering curriculum with cross-platform masterclass';
    let suggestedPace = '3-4 hours per week';
    let prerequisites = ['Basic computer literacy'];
    let keyOutcomes = ['Build and ship mobile apps to App Store & Google Play', 'Master touch gestures and device APIs'];

    if (careerGoal === 'mobile_apps') {
      topCourseId = 'course-mobile-app';
      fitReason = 'Master native & cross-platform Android and iOS development with real-world architecture.';
      prerequisites = ['Basic programming logic'];
      keyOutcomes = ['Build & deploy 3 full-featured mobile apps', 'Integrate push notifications & payment APIs'];
    } else if (careerGoal === 'backend_cloud' || careerGoal === 'web_fullstack') {
      topCourseId = 'course-php-backend';
      fitReason = 'Comprehensive backend mastery covering PHP 8, MySQL PDO, OOP architecture, and REST APIs.';
      prerequisites = ['HTML/CSS basics'];
      keyOutcomes = ['Design secure relational databases', 'Build scalable REST APIs with authentication'];
    } else if (careerGoal === 'dsa_interview') {
      topCourseId = 'course-dsa-mastery';
      fitReason = 'Crack Tier-1 FAANG technical interviews with 75+ curated algorithmic problem patterns.';
      prerequisites = ['Any basic programming language (C++, Java, Python, JS)'];
      keyOutcomes = ['Master Trees, Graphs, Dynamic Programming', 'Solve LeetCode Medium/Hard in under 25 mins'];
    } else {
      topCourseId = 'course-git-github';
      fitReason = 'Essential engineering workflow foundation for every professional software engineer.';
      prerequisites = ['None (Beginner Friendly)'];
      keyOutcomes = ['Master Git branches, PRs, merge conflict resolution', 'Setup CI/CD pipelines'];
    }

    const matchedCourse = courses.find((c) => c.id === topCourseId) || courses[0];

    res.json({
      success: true,
      recommendation: {
        courseId: matchedCourse.id,
        courseTitle: matchedCourse.title,
        matchScore: 97,
        fitReason,
        suggestedPace: `${weeklyHours || 5} hrs/week (${learningPace === 'fast_track' ? 'Fast Track 6-week completion' : 'Steady 12-week roadmap'})`,
        accessValidity: `${matchedCourse.validityDays || 90} Days Access (${matchedCourse.tier.toUpperCase()} Tier)`,
        prerequisites,
        keyOutcomes,
        recommendedTier: matchedCourse.tier,
        course: matchedCourse,
      },
    });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

