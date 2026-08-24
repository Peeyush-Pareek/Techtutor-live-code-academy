import {
  Course,
  TutorProfile,
  BookingSession,
  PaymentTransaction,
  PaymentOrderRequest,
  PaymentOrderResponse,
  PlatformAnnouncement,
  AdminStats,
  PlatformCustomization,
  CourseEnrollment,
  CouponCode,
} from '../src/types';
import {
  MOCK_COURSES,
  MOCK_TUTORS,
  DEFAULT_CUSTOMIZATION,
  INITIAL_TRANSACTIONS,
  INITIAL_ANNOUNCEMENTS,
  INITIAL_ENROLLMENTS,
  INITIAL_COUPONS,
} from '../src/data/mockData';

class BackendDataStore {
  private courses: Course[] = [...MOCK_COURSES];
  private tutors: TutorProfile[] = [...MOCK_TUTORS];
  private transactions: PaymentTransaction[] = [...INITIAL_TRANSACTIONS];
  private announcements: PlatformAnnouncement[] = [...INITIAL_ANNOUNCEMENTS];
  private platformSettings: PlatformCustomization = { ...DEFAULT_CUSTOMIZATION };
  private enrollments: CourseEnrollment[] = [...INITIAL_ENROLLMENTS];
  private coupons: CouponCode[] = [...INITIAL_COUPONS];
  private bookings: BookingSession[] = [
    {
      id: 'book-1',
      studentId: 'stud-1',
      studentName: 'Alex Rivera',
      tutorId: 'tutor-1',
      tutorName: 'Peeyush Pareek',
      tutorAvatar: 'https://media.licdn.com/dms/image/v2/D5603AQEMn9oOlXio3g/profile-displayphoto-crop_800_800/B56Z1UeHcoHcAI-/0/1775238678419?e=1788998400&v=beta&t=UMc5QFQxNVoS5dQQThwF93w8DLGusbEowHTfoNKh8mI',
      topic: 'React 19 Server Actions & Optimistic State',
      date: '2026-08-26',
      timeSlot: '04:00 PM - 05:00 PM',
      durationMinutes: 60,
      price: 65,
      status: 'upcoming',
      notes: 'Focus on full-stack data flow and error handling.',
      meetingLink: 'https://learn.gainstars.in/room/live-demo',
      sessionType: '1-on-1',
      timeZone: 'IST (UTC +05:30)',
    },
  ];

  // --- Course APIs ---
  public getCourses(): Course[] {
    return this.courses;
  }

  public getCourseById(id: string): Course | undefined {
    return this.courses.find((c) => c.id === id);
  }

  public createCourse(courseData: Partial<Course>): Course {
    const newCourse: Course = {
      id: courseData.id || `course-${Date.now()}`,
      title: courseData.title || 'New Course',
      subtitle: courseData.subtitle || 'Learn cutting edge technology',
      description: courseData.description || 'Master software engineering with Gainstars.',
      category: courseData.category || 'Full Stack Web',
      tier: courseData.tier || 'premium',
      price: typeof courseData.price === 'number' ? courseData.price : 49,
      rating: 5.0,
      reviewCount: 0,
      studentsEnrolled: 1,
      thumbnail: courseData.thumbnail || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&auto=format&fit=crop&q=80',
      instructor: courseData.instructor || {
        id: 'tutor-1',
        name: 'Peeyush Pareek',
        avatar: 'https://media.licdn.com/dms/image/v2/D5603AQEMn9oOlXio3g/profile-displayphoto-crop_800_800/B56Z1UeHcoHcAI-/0/1775238678419?e=1788998400&v=beta&t=UMc5QFQxNVoS5dQQThwF93w8DLGusbEowHTfoNKh8mI',
        title: 'Lead Instructor | Gainstars.in',
        rating: 4.99,
        hourlyRate: 65,
      },
      totalHours: courseData.totalHours || '10.0 Hours',
      lessonsCount: courseData.lessons?.length || 5,
      level: courseData.level || 'All Levels',
      tags: courseData.tags || ['Web Dev', 'Full Stack'],
      lessons: courseData.lessons || [],
      skillsGained: courseData.skillsGained || ['Software Architecture'],
      certificateAvailable: true,
      playlistUrl: courseData.playlistUrl,
      playlistId: courseData.playlistId,
    };

    this.courses.unshift(newCourse);
    return newCourse;
  }

  public updateCourse(id: string, updates: Partial<Course>): Course | null {
    const index = this.courses.findIndex((c) => c.id === id);
    if (index === -1) return null;
    this.courses[index] = { ...this.courses[index], ...updates };
    return this.courses[index];
  }

  public deleteCourse(id: string): boolean {
    const prevLen = this.courses.length;
    this.courses = this.courses.filter((c) => c.id !== id);
    return this.courses.length < prevLen;
  }

  // --- Tutor APIs & Admin Approval ---
  public getTutors(includeAll = false): TutorProfile[] {
    if (includeAll) {
      return this.tutors;
    }
    return this.tutors.filter((t) => t.approvalStatus === 'approved');
  }

  public getTutorById(id: string): TutorProfile | undefined {
    return this.tutors.find((t) => t.id === id);
  }

  public applyTutor(data: {
    name: string;
    email: string;
    avatar?: string;
    title: string;
    bio: string;
    hourlyRate: number;
    skills: string[];
    languages?: string[];
    experienceYears: number;
    demoVideoUrl?: string;
    githubUrl?: string;
    linkedinUrl?: string;
    portfolioUrl?: string;
  }): TutorProfile {
    const newTutor: TutorProfile = {
      id: `tutor-${Date.now()}`,
      name: data.name,
      email: data.email,
      avatar: data.avatar || `https://images.unsplash.com/photo-${1534528741775 + (this.tutors.length % 10)}?w=150&auto=format&fit=crop&q=80`,
      title: data.title,
      bio: data.bio,
      rating: 5.0,
      reviewsCount: 0,
      hourlyRate: Number(data.hourlyRate) || 45,
      tier: 'premium',
      skills: data.skills && data.skills.length > 0 ? data.skills : ['Web Development', 'JavaScript'],
      languages: data.languages || ['English'],
      experienceYears: Number(data.experienceYears) || 2,
      totalSessions: 0,
      demoVideoUrl: data.demoVideoUrl,
      githubUrl: data.githubUrl,
      linkedinUrl: data.linkedinUrl,
      portfolioUrl: data.portfolioUrl,
      availability: {
        days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        timeSlots: ['10:00 AM', '02:00 PM', '06:00 PM'],
      },
      badges: ['Applicant', 'Pending Review'],
      approvalStatus: 'pending_approval',
      appliedAt: new Date().toISOString(),
      adminNotes: 'Application submitted via Gainstars Tutor Onboarding Portal.',
    };

    this.tutors.push(newTutor);
    return newTutor;
  }

  public updateTutorApprovalStatus(
    id: string,
    status: 'approved' | 'rejected' | 'suspended',
    adminNotes?: string,
    rejectionReason?: string,
    reviewedBy: string = 'Gainstars Admin Board'
  ): TutorProfile | null {
    const tutor = this.tutors.find((t) => t.id === id);
    if (!tutor) return null;

    tutor.approvalStatus = status;
    tutor.reviewedAt = new Date().toISOString();
    tutor.reviewedBy = reviewedBy;
    if (adminNotes) tutor.adminNotes = adminNotes;
    if (rejectionReason) tutor.rejectionReason = rejectionReason;

    if (status === 'approved') {
      tutor.badges = Array.from(new Set([...tutor.badges.filter((b) => b !== 'Pending Review' && b !== 'Applicant'), 'Verified Mentor']));
    }

    return tutor;
  }

  // --- Payment Gateway APIs ---
  public createPaymentOrder(req: PaymentOrderRequest): PaymentOrderResponse {
    let subtotal = Number(req.amount) || 0;
    let discountAmount = 0;
    let couponValid = false;
    let couponDiscountPct = 0;

    const coupon = (req.couponCode || '').trim().toUpperCase();
    if (coupon === 'GAIN20') {
      couponDiscountPct = 20;
      discountAmount = Math.round((subtotal * 0.20) * 100) / 100;
      couponValid = true;
    } else if (coupon === 'STARS50') {
      couponDiscountPct = 50;
      discountAmount = Math.round((subtotal * 0.50) * 100) / 100;
      couponValid = true;
    } else if (coupon === 'VIP100') {
      couponDiscountPct = 100;
      discountAmount = subtotal;
      couponValid = true;
    }

    const discountedSubtotal = Math.max(0, subtotal - discountAmount);
    // 18% standard educational technology GST / Tax
    const taxAmount = Math.round((discountedSubtotal * 0.18) * 100) / 100;
    const totalAmount = Math.round((discountedSubtotal + taxAmount) * 100) / 100;

    const orderId = `ORD-GS-${Math.floor(100000 + Math.random() * 900000)}`;

    return {
      orderId,
      amount: totalAmount,
      currency: req.currency || 'USD',
      subtotal,
      discountAmount,
      taxAmount,
      totalAmount,
      couponValid,
      couponDiscountPct,
      keyId: process.env.RAZORPAY_KEY_ID || 'rzp_test_gainstars_live_2026',
      clientSecret: `pi_gs_sec_${Math.random().toString(36).substring(2, 15)}`,
    };
  }

  public verifyPayment(payload: {
    orderId: string;
    paymentMethod: 'card' | 'upi' | 'netbanking' | 'wallet' | 'paypal';
    gateway?: 'stripe' | 'razorpay' | 'direct_sandbox' | 'upi' | 'paypal';
    itemType: 'subscription' | 'tier_subscription' | 'course' | 'tutoring_session' | 'competition';
    itemId: string;
    itemTitle: string;
    amount: number;
    currency?: string;
    studentId: string;
    studentName: string;
    studentEmail: string;
    cardLast4?: string;
    cardBrand?: string;
    upiId?: string;
    bankName?: string;
    discountAmount?: number;
    taxAmount?: number;
    couponCode?: string;
    tutorId?: string;
    bookingDetails?: {
      date: string;
      timeSlot: string;
      topic: string;
      durationMinutes: number;
    };
  }): PaymentTransaction {
    const invoiceNum = `INV-2026-${String(this.transactions.length + 92).padStart(4, '0')}`;
    const totalPaid = Number(payload.amount);
    
    // Commission calculation (85% to tutor if tutoring session, 100% to platform for subscriptions/courses)
    let tutorPayout = 0;
    let platformFee = totalPaid;
    if (payload.itemType === 'tutoring_session' && payload.tutorId) {
      tutorPayout = Math.round((totalPaid * 0.85) * 100) / 100;
      platformFee = Math.round((totalPaid * 0.15) * 100) / 100;
    }

    const tx: PaymentTransaction = {
      id: `tx-${Date.now()}`,
      orderId: payload.orderId || `ORD-GS-${Date.now()}`,
      userId: payload.studentId || 'stud-1',
      userEmail: payload.studentEmail || 'student@gainstars.in',
      userName: payload.studentName || 'Gainstars Student',
      amount: totalPaid,
      currency: payload.currency || 'USD',
      itemType: payload.itemType,
      itemId: payload.itemId,
      itemTitle: payload.itemTitle,
      paymentMethod: payload.paymentMethod || 'card',
      gateway: payload.gateway || (payload.paymentMethod === 'upi' ? 'razorpay' : 'stripe'),
      status: 'completed',
      createdAt: new Date().toISOString(),
      invoiceNumber: invoiceNum,
      cardLast4: payload.cardLast4 || (payload.paymentMethod === 'card' ? '4242' : undefined),
      cardBrand: payload.cardBrand || (payload.paymentMethod === 'card' ? 'Visa' : undefined),
      upiId: payload.upiId,
      bankName: payload.bankName,
      taxAmount: payload.taxAmount || 0,
      discountAmount: payload.discountAmount || 0,
      couponCode: payload.couponCode,
      tutorPayoutAmount: tutorPayout,
      platformFee: platformFee,
      receiptUrl: `/api/payments/invoice/${invoiceNum}`,
    };

    this.transactions.unshift(tx);

    // If payment was for a course or membership subscription, allocate course access with limited duration!
    if (payload.itemType === 'course') {
      const course = this.courses.find((c) => c.id === payload.itemId);
      const validityDays = course?.validityDays || 90; // Default 90 days validity period
      this.allocateCourse({
        studentId: payload.studentId || 'stud-1',
        studentName: payload.studentName || 'Student',
        studentEmail: payload.studentEmail || 'student@gainstars.in',
        courseId: payload.itemId,
        courseTitle: payload.itemTitle,
        courseThumbnail: course?.thumbnail,
        category: course?.category,
        accessDurationDays: validityDays,
        pricePaid: totalPaid,
        transactionId: tx.id,
      });
    } else if (payload.itemType === 'subscription' || payload.itemType === 'tier_subscription') {
      // Allocate all premium courses with duration based on plan (e.g. 30 days for monthly, 365 for annual)
      const durationDays = payload.itemId.includes('vip') ? 180 : 90;
      this.courses.forEach((c) => {
        this.allocateCourse({
          studentId: payload.studentId || 'stud-1',
          studentName: payload.studentName || 'Student',
          studentEmail: payload.studentEmail || 'student@gainstars.in',
          courseId: c.id,
          courseTitle: c.title,
          courseThumbnail: c.thumbnail,
          category: c.category,
          accessDurationDays: durationDays,
          pricePaid: totalPaid,
          transactionId: tx.id,
        });
      });
    }

    // If this payment was for a tutoring booking, automatically create the confirmed booking
    if (payload.itemType === 'tutoring_session' && payload.bookingDetails) {
      const tutor = this.tutors.find((t) => t.id === payload.tutorId) || this.tutors[0];
      const newBooking: BookingSession = {
        id: `book-${Date.now()}`,
        studentId: payload.studentId || 'stud-1',
        studentName: payload.studentName || 'Student',
        tutorId: tutor.id,
        tutorName: tutor.name,
        tutorAvatar: tutor.avatar,
        topic: payload.bookingDetails.topic || payload.itemTitle,
        date: payload.bookingDetails.date,
        timeSlot: payload.bookingDetails.timeSlot,
        durationMinutes: payload.bookingDetails.durationMinutes || 60,
        price: totalPaid,
        status: 'upcoming',
        meetingLink: `https://learn.gainstars.in/room/session-${Date.now().toString(36)}`,
        sessionType: '1-on-1',
        timeZone: 'IST (UTC +05:30)',
      };
      this.bookings.unshift(newBooking);
    }

    return tx;
  }

  // --- Course Enrollment & Limited Period Access APIs ---
  public getEnrollments(studentId?: string): CourseEnrollment[] {
    const now = new Date();
    // Update live statuses based on current date
    this.enrollments.forEach((e) => {
      const expiry = new Date(e.expiresAt);
      const diffDays = Math.ceil((expiry.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
      if (diffDays <= 0) {
        e.status = 'expired';
      } else if (diffDays <= 7) {
        e.status = 'expiring_soon';
      } else {
        e.status = 'active';
      }
    });

    if (studentId) {
      return this.enrollments.filter((e) => e.studentId === studentId);
    }
    return this.enrollments;
  }

  public allocateCourse(params: {
    studentId: string;
    studentName: string;
    studentEmail: string;
    courseId: string;
    courseTitle: string;
    courseThumbnail?: string;
    category?: any;
    accessDurationDays: number;
    pricePaid: number;
    transactionId?: string;
  }): CourseEnrollment {
    const existingIndex = this.enrollments.findIndex(
      (e) => e.studentId === params.studentId && e.courseId === params.courseId
    );

    const now = new Date();
    const expires = new Date(now.getTime() + params.accessDurationDays * 24 * 60 * 60 * 1000);

    const enrollment: CourseEnrollment = {
      id: existingIndex >= 0 ? this.enrollments[existingIndex].id : `enr-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      studentId: params.studentId,
      studentName: params.studentName,
      studentEmail: params.studentEmail,
      courseId: params.courseId,
      courseTitle: params.courseTitle,
      courseThumbnail: params.courseThumbnail || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&auto=format&fit=crop&q=80',
      category: params.category,
      enrolledAt: now.toISOString(),
      expiresAt: expires.toISOString(),
      accessDurationDays: params.accessDurationDays,
      status: 'active',
      pricePaid: params.pricePaid,
      transactionId: params.transactionId,
      progressPct: existingIndex >= 0 ? this.enrollments[existingIndex].progressPct : 0,
      lastAccessedAt: now.toISOString(),
    };

    if (existingIndex >= 0) {
      this.enrollments[existingIndex] = enrollment;
    } else {
      this.enrollments.unshift(enrollment);
    }

    return enrollment;
  }

  public extendEnrollment(enrollmentId: string, additionalDays: number): CourseEnrollment | null {
    const item = this.enrollments.find((e) => e.id === enrollmentId);
    if (!item) return null;

    const currentExpiry = new Date(item.expiresAt);
    const baseDate = currentExpiry.getTime() > Date.now() ? currentExpiry : new Date();
    const newExpiry = new Date(baseDate.getTime() + additionalDays * 24 * 60 * 60 * 1000);

    item.expiresAt = newExpiry.toISOString();
    item.accessDurationDays += additionalDays;
    item.status = 'active';

    return item;
  }

  public revokeEnrollment(enrollmentId: string): boolean {
    const item = this.enrollments.find((e) => e.id === enrollmentId);
    if (!item) return false;
    item.status = 'revoked';
    item.expiresAt = new Date().toISOString();
    return true;
  }

  // --- Coupons Management APIs ---
  public getCoupons(): CouponCode[] {
    return this.coupons;
  }

  public createCoupon(data: Partial<CouponCode>): CouponCode {
    const newCoupon: CouponCode = {
      id: `coup-${Date.now()}`,
      code: (data.code || 'STAR20').trim().toUpperCase(),
      discountPct: Number(data.discountPct) || 20,
      discountFixed: data.discountFixed,
      active: data.active !== false,
      description: data.description || 'Promotional Discount Code',
      validUntil: data.validUntil || '2026-12-31',
      maxUses: Number(data.maxUses) || 100,
      usedCount: 0,
    };
    this.coupons.unshift(newCoupon);
    return newCoupon;
  }

  public toggleCoupon(id: string): boolean {
    const c = this.coupons.find((item) => item.id === id);
    if (!c) return false;
    c.active = !c.active;
    return c.active;
  }

  public deleteCoupon(id: string): boolean {
    const prev = this.coupons.length;
    this.coupons = this.coupons.filter((c) => c.id !== id);
    return this.coupons.length < prev;
  }

  public getTransactions(): PaymentTransaction[] {
    return this.transactions;
  }

  public refundTransaction(id: string, reason?: string): PaymentTransaction | null {
    const tx = this.transactions.find((t) => t.id === id);
    if (!tx) return null;
    tx.status = 'refunded';
    return tx;
  }

  // --- Bookings APIs ---
  public getBookings(): BookingSession[] {
    return this.bookings;
  }

  public createBooking(booking: BookingSession): BookingSession {
    this.bookings.unshift(booking);
    return booking;
  }

  public updateBookingStatus(id: string, status: BookingSession['status']): BookingSession | null {
    const b = this.bookings.find((item) => item.id === id);
    if (!b) return null;
    b.status = status;
    return b;
  }

  // --- Announcements APIs ---
  public getAnnouncements(): PlatformAnnouncement[] {
    return this.announcements.filter((a) => a.active);
  }

  public createAnnouncement(ann: Partial<PlatformAnnouncement>): PlatformAnnouncement {
    const newAnn: PlatformAnnouncement = {
      id: `ann-${Date.now()}`,
      title: ann.title || 'Platform Update',
      message: ann.message || '',
      type: ann.type || 'info',
      active: true,
      createdAt: new Date().toISOString(),
      linkText: ann.linkText,
      linkAction: ann.linkAction,
    };
    this.announcements.unshift(newAnn);
    return newAnn;
  }

  public toggleAnnouncement(id: string): boolean {
    const a = this.announcements.find((item) => item.id === id);
    if (!a) return false;
    a.active = !a.active;
    return a.active;
  }

  // --- Admin Analytics Stats ---
  public getAdminStats(): AdminStats {
    const totalRev = this.transactions
      .filter((t) => t.status === 'completed')
      .reduce((sum, t) => sum + t.amount, 0);

    const platformNet = this.transactions
      .filter((t) => t.status === 'completed')
      .reduce((sum, t) => sum + (t.platformFee || t.amount), 0);

    const tutorPayouts = this.transactions
      .filter((t) => t.status === 'completed')
      .reduce((sum, t) => sum + (t.tutorPayoutAmount || 0), 0);

    return {
      totalRevenue: Math.round(totalRev * 100) / 100,
      platformNetRevenue: Math.round(platformNet * 100) / 100,
      tutorPayoutsTotal: Math.round(tutorPayouts * 100) / 100,
      totalTransactionsCount: this.transactions.length,
      activeStudentsCount: 1420,
      approvedTutorsCount: this.tutors.filter((t) => t.approvalStatus === 'approved').length,
      pendingTutorsCount: this.tutors.filter((t) => t.approvalStatus === 'pending_approval').length,
      totalCoursesCount: this.courses.length,
      totalBookingsCount: this.bookings.length,
      activeAnnouncementsCount: this.announcements.filter((a) => a.active).length,
    };
  }

  // --- Platform Customization ---
  public getSettings(): PlatformCustomization {
    return this.platformSettings;
  }

  public updateSettings(settings: Partial<PlatformCustomization>): PlatformCustomization {
    this.platformSettings = { ...this.platformSettings, ...settings };
    return this.platformSettings;
  }
}

export const backendStore = new BackendDataStore();
