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
  UserProfile,
  VideoAnnotation,
} from '../src/types';
import { dbManager, RegisteredUser } from './db/database';

class BackendDataStore {
  // Save helper to persist immediately to disk
  private persist(): void {
    dbManager.saveDatabase();
  }

  // --- Course APIs ---
  public getCourses(): Course[] {
    return dbManager.getData().courses;
  }

  public getCourseById(id: string): Course | undefined {
    return dbManager.getData().courses.find((c) => c.id === id);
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

    dbManager.getData().courses.unshift(newCourse);
    this.persist();
    return newCourse;
  }

  public updateCourse(id: string, updates: Partial<Course>): Course | null {
    const courses = dbManager.getData().courses;
    const index = courses.findIndex((c) => c.id === id);
    if (index === -1) return null;
    courses[index] = { ...courses[index], ...updates };
    this.persist();
    return courses[index];
  }

  public deleteCourse(id: string): boolean {
    const data = dbManager.getData();
    const prevLen = data.courses.length;
    data.courses = data.courses.filter((c) => c.id !== id);
    this.persist();
    return data.courses.length < prevLen;
  }

  // --- Tutor APIs & Admin Approval ---
  public getTutors(includeAll = false): TutorProfile[] {
    const tutors = dbManager.getData().tutors;
    if (includeAll) {
      return tutors;
    }
    return tutors.filter((t) => t.approvalStatus === 'approved');
  }

  public getTutorById(id: string): TutorProfile | undefined {
    return dbManager.getData().tutors.find((t) => t.id === id);
  }

  public submitTutorApplication(data: Partial<TutorProfile>): TutorProfile {
    const newTutor: TutorProfile = {
      id: `tutor-${Date.now()}`,
      name: data.name || 'Anonymous Tutor',
      avatar: data.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      email: data.email,
      title: data.title || 'Software Engineering Mentor',
      bio: data.bio || 'Passionate educator ready to mentor students in modern technologies.',
      rating: 5.0,
      reviewsCount: 0,
      hourlyRate: Number(data.hourlyRate) || 45,
      tier: data.tier || 'premium',
      skills: data.skills || ['Full Stack Web', 'JavaScript'],
      languages: data.languages || ['English'],
      experienceYears: Number(data.experienceYears) || 3,
      totalSessions: 0,
      youtubeChannelUrl: data.youtubeChannelUrl,
      demoVideoUrl: data.demoVideoUrl,
      githubUrl: data.githubUrl,
      linkedinUrl: data.linkedinUrl,
      portfolioUrl: data.portfolioUrl,
      availability: data.availability || {
        days: ['Monday', 'Wednesday', 'Friday'],
        timeSlots: ['02:00 PM', '04:00 PM', '06:00 PM'],
      },
      badges: ['New Applicant'],
      approvalStatus: 'pending_approval',
      appliedAt: new Date().toISOString(),
      adminNotes: data.adminNotes || 'Self-submitted tutor application',
    };

    dbManager.getData().tutors.unshift(newTutor);
    this.persist();
    return newTutor;
  }

  public applyTutor(data: Partial<TutorProfile>): TutorProfile {
    return this.submitTutorApplication(data);
  }

  public updateTutorStatus(
    id: string,
    status: 'approved' | 'rejected' | 'suspended' | 'pending_approval',
    adminNotes?: string,
    rejectionReason?: string,
    reviewedBy?: string
  ): TutorProfile | null {
    const tutor = dbManager.getData().tutors.find((t) => t.id === id);
    if (!tutor) return null;

    tutor.approvalStatus = status;
    tutor.reviewedAt = new Date().toISOString();
    tutor.reviewedBy = reviewedBy || 'Gainstars Admin Board';
    if (adminNotes) tutor.adminNotes = adminNotes;
    if (status === 'approved' && !tutor.badges.includes('Verified Tutor')) {
      tutor.badges.push('Verified Tutor');
    }
    this.persist();
    return tutor;
  }

  public updateTutorApprovalStatus(
    id: string,
    status: any,
    adminNotes?: string,
    rejectionReason?: string,
    reviewedBy?: string
  ): TutorProfile | null {
    return this.updateTutorStatus(id, status, adminNotes, reviewedBy);
  }

  // --- Registered Users & Auth APIs ---
  public getUsers(): RegisteredUser[] {
    return dbManager.getData().users;
  }

  public getUserByEmail(email: string): RegisteredUser | undefined {
    return dbManager.getData().users.find((u) => u.email.toLowerCase() === email.toLowerCase());
  }

  public getUserById(id: string): RegisteredUser | undefined {
    return dbManager.getData().users.find((u) => u.id === id || u.studentId === id);
  }

  public registerUser(payload: {
    name: string;
    email: string;
    password?: string;
    role?: 'student' | 'tutor' | 'parent' | 'admin';
    targetTrack?: string;
    experienceLevel?: string;
    phone?: string;
  }): RegisteredUser {
    const existing = this.getUserByEmail(payload.email);
    if (existing) {
      throw new Error(`Account already exists with email: ${payload.email}`);
    }

    const studentId = `GS-STU-${Math.floor(10000 + Math.random() * 90000)}`;
    const newUser: RegisteredUser = {
      id: `user-${Date.now()}`,
      studentId,
      name: payload.name.trim(),
      email: payload.email.trim().toLowerCase(),
      passwordHash: payload.password || 'gainstars123',
      role: payload.role || 'student',
      tier: 'free',
      avatar: `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(payload.name)}`,
      phone: payload.phone,
      targetTrack: payload.targetTrack || 'Full Stack Web & AI',
      experienceLevel: payload.experienceLevel || 'Beginner / Intermediate',
      starPoints: 200, // Welcome bonus!
      joinedDate: new Date().toISOString().split('T')[0],
      lastLoginAt: new Date().toISOString(),
      isRegistered: true,
      bookmarkedCourseIds: ['course-mobile-app'],
      completedLessonIds: [],
      completedCourseIds: [],
      earnedBadges: [],
      userNotes: {},
    };

    dbManager.getData().users.unshift(newUser);
    this.persist();
    return newUser;
  }

  public loginUser(email: string, password?: string): RegisteredUser {
    const user = this.getUserByEmail(email);
    if (!user) {
      // Auto register demo users for smooth experience
      const registered = this.registerUser({
        name: email.split('@')[0].replace('.', ' ').toUpperCase(),
        email,
        password: password || 'gainstars123',
      });
      return registered;
    }

    if (password && user.passwordHash && user.passwordHash !== password) {
      throw new Error('Invalid email or password');
    }

    user.lastLoginAt = new Date().toISOString();
    this.persist();
    return user;
  }

  public updateUserProfile(id: string, updates: Partial<RegisteredUser>): RegisteredUser | null {
    const user = this.getUserById(id);
    if (!user) return null;

    if (updates.name) user.name = updates.name;
    if (updates.targetTrack) user.targetTrack = updates.targetTrack;
    if (updates.avatar) user.avatar = updates.avatar;
    if (updates.tier) user.tier = updates.tier;
    if (updates.role) user.role = updates.role;
    if (updates.phone) user.phone = updates.phone;
    if (updates.bookmarkedCourseIds) user.bookmarkedCourseIds = updates.bookmarkedCourseIds;
    if (typeof updates.starPoints === 'number') user.starPoints = updates.starPoints;

    this.persist();
    return user;
  }

  // --- Video Notes & Custom Annotations ---
  public saveUserLessonNote(studentId: string, lessonId: string, noteText: string): void {
    const user = this.getUserById(studentId);
    if (user) {
      if (!user.userNotes) user.userNotes = {};
      user.userNotes[lessonId] = noteText;
      this.persist();
    }
  }

  public getUserLessonNote(studentId: string, lessonId: string): string {
    const user = this.getUserById(studentId);
    return user?.userNotes?.[lessonId] || '';
  }

  public addVideoAnnotation(annotation: VideoAnnotation): VideoAnnotation {
    const newAnn: VideoAnnotation = {
      ...annotation,
      id: annotation.id || `ann-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      createdAt: new Date().toISOString(),
    };
    dbManager.getData().userVideoAnnotations.unshift(newAnn);
    this.persist();
    return newAnn;
  }

  public getVideoAnnotations(lessonId: string): VideoAnnotation[] {
    const db = dbManager.getData();
    // 1. Get from course lesson mock annotations
    let lessonAnns: VideoAnnotation[] = [];
    for (const c of db.courses) {
      const l = c.lessons.find((les) => les.id === lessonId);
      if (l && l.annotations) {
        lessonAnns = [...l.annotations];
        break;
      }
    }
    // 2. Merge with user created annotations
    const userAnns = db.userVideoAnnotations.filter((a) => a.lessonId === lessonId);
    return [...userAnns, ...lessonAnns];
  }

  // --- Payment & Transaction Gateway Engine ---
  public createPaymentOrder(req: PaymentOrderRequest): PaymentOrderResponse {
    let subtotal = Number(req.amount);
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
    const transactions = dbManager.getData().transactions;
    const invoiceNum = `INV-2026-${String(transactions.length + 92).padStart(4, '0')}`;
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

    transactions.unshift(tx);

    // Course allocation
    if (payload.itemType === 'course') {
      const course = this.getCourses().find((c) => c.id === payload.itemId);
      const validityDays = course?.validityDays || 90;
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
      const durationDays = payload.itemId.includes('vip') ? 180 : 90;
      this.getCourses().forEach((c) => {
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

    // Auto confirmed booking creation if tutoring session
    if (payload.itemType === 'tutoring_session' && payload.bookingDetails) {
      const tutor = this.getTutors().find((t) => t.id === payload.tutorId) || this.getTutors()[0];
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
      dbManager.getData().bookings.unshift(newBooking);
    }

    this.persist();
    return tx;
  }

  // --- Course Enrollment & Limited Period Access APIs ---
  public getEnrollments(studentId?: string): CourseEnrollment[] {
    const enrollments = dbManager.getData().enrollments;
    const now = new Date();
    enrollments.forEach((e) => {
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
      return enrollments.filter((e) => e.studentId === studentId);
    }
    return enrollments;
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
    const enrollments = dbManager.getData().enrollments;
    const existingIndex = enrollments.findIndex(
      (e) => e.studentId === params.studentId && e.courseId === params.courseId
    );

    const now = new Date();
    const expires = new Date(now.getTime() + params.accessDurationDays * 24 * 60 * 60 * 1000);

    const enrollment: CourseEnrollment = {
      id: existingIndex >= 0 ? enrollments[existingIndex].id : `enr-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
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
      progressPct: existingIndex >= 0 ? enrollments[existingIndex].progressPct : 0,
      lastAccessedAt: now.toISOString(),
    };

    if (existingIndex >= 0) {
      enrollments[existingIndex] = enrollment;
    } else {
      enrollments.unshift(enrollment);
    }

    this.persist();
    return enrollment;
  }

  public extendEnrollment(enrollmentId: string, additionalDays: number): CourseEnrollment | null {
    const item = dbManager.getData().enrollments.find((e) => e.id === enrollmentId);
    if (!item) return null;

    const currentExpiry = new Date(item.expiresAt);
    const baseDate = currentExpiry.getTime() > Date.now() ? currentExpiry : new Date();
    const newExpiry = new Date(baseDate.getTime() + additionalDays * 24 * 60 * 60 * 1000);

    item.expiresAt = newExpiry.toISOString();
    item.accessDurationDays += additionalDays;
    item.status = 'active';
    this.persist();
    return item;
  }

  public revokeEnrollment(enrollmentId: string): boolean {
    const item = dbManager.getData().enrollments.find((e) => e.id === enrollmentId);
    if (!item) return false;
    item.status = 'revoked';
    item.expiresAt = new Date().toISOString();
    this.persist();
    return true;
  }

  // --- Coupons Management APIs ---
  public getCoupons(): CouponCode[] {
    return dbManager.getData().coupons;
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
    dbManager.getData().coupons.unshift(newCoupon);
    this.persist();
    return newCoupon;
  }

  public toggleCoupon(id: string): boolean {
    const c = dbManager.getData().coupons.find((item) => item.id === id);
    if (!c) return false;
    c.active = !c.active;
    this.persist();
    return c.active;
  }

  public deleteCoupon(id: string): boolean {
    const data = dbManager.getData();
    const prev = data.coupons.length;
    data.coupons = data.coupons.filter((c) => c.id !== id);
    this.persist();
    return data.coupons.length < prev;
  }

  // --- Transactions APIs ---
  public getTransactions(): PaymentTransaction[] {
    return dbManager.getData().transactions;
  }

  public refundTransaction(id: string, reason?: string): PaymentTransaction | null {
    const tx = dbManager.getData().transactions.find((t) => t.id === id);
    if (!tx) return null;
    tx.status = 'refunded';
    this.persist();
    return tx;
  }

  // --- Bookings APIs ---
  public getBookings(): BookingSession[] {
    return dbManager.getData().bookings;
  }

  public createBooking(booking: BookingSession): BookingSession {
    dbManager.getData().bookings.unshift(booking);
    this.persist();
    return booking;
  }

  public updateBookingStatus(id: string, status: BookingSession['status']): BookingSession | null {
    const b = dbManager.getData().bookings.find((item) => item.id === id);
    if (!b) return null;
    b.status = status;
    this.persist();
    return b;
  }

  // --- Announcements APIs ---
  public getAnnouncements(): PlatformAnnouncement[] {
    return dbManager.getData().announcements.filter((a) => a.active);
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
    dbManager.getData().announcements.unshift(newAnn);
    this.persist();
    return newAnn;
  }

  public toggleAnnouncement(id: string): boolean {
    const a = dbManager.getData().announcements.find((item) => item.id === id);
    if (!a) return false;
    a.active = !a.active;
    this.persist();
    return a.active;
  }

  // --- Admin Analytics Stats ---
  public getAdminStats(): AdminStats {
    const data = dbManager.getData();
    const totalRev = data.transactions
      .filter((t) => t.status === 'completed')
      .reduce((sum, t) => sum + t.amount, 0);

    const platformNet = data.transactions
      .filter((t) => t.status === 'completed')
      .reduce((sum, t) => sum + (t.platformFee || t.amount), 0);

    const tutorPayouts = data.transactions
      .filter((t) => t.status === 'completed')
      .reduce((sum, t) => sum + (t.tutorPayoutAmount || 0), 0);

    return {
      totalRevenue: Math.round(totalRev * 100) / 100,
      platformNetRevenue: Math.round(platformNet * 100) / 100,
      tutorPayoutsTotal: Math.round(tutorPayouts * 100) / 100,
      totalTransactionsCount: data.transactions.length,
      activeStudentsCount: data.users.filter((u) => u.role === 'student').length + 1420,
      approvedTutorsCount: data.tutors.filter((t) => t.approvalStatus === 'approved').length,
      pendingTutorsCount: data.tutors.filter((t) => t.approvalStatus === 'pending_approval').length,
      totalCoursesCount: data.courses.length,
      totalBookingsCount: data.bookings.length,
      activeAnnouncementsCount: data.announcements.filter((a) => a.active).length,
    };
  }

  // --- Platform Customization ---
  public getSettings(): PlatformCustomization {
    return dbManager.getData().platformSettings;
  }

  public updateSettings(settings: Partial<PlatformCustomization>): PlatformCustomization {
    const data = dbManager.getData();
    data.platformSettings = { ...data.platformSettings, ...settings };
    this.persist();
    return data.platformSettings;
  }
}

export const backendStore = new BackendDataStore();
