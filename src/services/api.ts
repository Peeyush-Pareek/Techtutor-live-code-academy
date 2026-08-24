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
  CourseAdvisorQuizInput,
  CourseAdvisorRecommendation,
} from '../types';
import {
  MOCK_COURSES,
  MOCK_TUTORS,
  INITIAL_TRANSACTIONS,
  INITIAL_ANNOUNCEMENTS,
  INITIAL_ENROLLMENTS,
  INITIAL_COUPONS,
} from '../data/mockData';

class ApiService {
  private isOffline = false;

  private async request<T>(endpoint: string, options?: RequestInit, fallbackData?: T): Promise<T> {
    try {
      const res = await fetch(endpoint, {
        headers: {
          'Content-Type': 'application/json',
          ...options?.headers,
        },
        ...options,
      });

      if (!res.ok) {
        throw new Error(`HTTP error ${res.status}: ${res.statusText}`);
      }

      const json = await res.json();
      return json.data !== undefined ? json.data : json;
    } catch (err) {
      console.warn(`[API] Network request to ${endpoint} failed, utilizing optimistic store:`, err);
      if (fallbackData !== undefined) {
        return fallbackData;
      }
      throw err;
    }
  }

  // --- Courses ---
  public courses = {
    getAll: async (): Promise<Course[]> => {
      return this.request<Course[]>('/api/courses', { method: 'GET' }, MOCK_COURSES);
    },
    getById: async (id: string): Promise<Course | null> => {
      return this.request<Course | null>(`/api/courses/${id}`, { method: 'GET' }, MOCK_COURSES.find((c) => c.id === id) || null);
    },
    create: async (course: Partial<Course>): Promise<Course> => {
      return this.request<Course>('/api/courses', {
        method: 'POST',
        body: JSON.stringify(course),
      });
    },
    update: async (id: string, updates: Partial<Course>): Promise<Course> => {
      return this.request<Course>(`/api/courses/${id}`, {
        method: 'PUT',
        body: JSON.stringify(updates),
      });
    },
    delete: async (id: string): Promise<boolean> => {
      const res = await this.request<{ success: boolean }>(`/api/courses/${id}`, {
        method: 'DELETE',
      });
      return res.success;
    },
  };

  // --- Course Enrollments & Duration ---
  public enrollments = {
    getAll: async (studentId?: string): Promise<CourseEnrollment[]> => {
      const query = studentId ? `?studentId=${studentId}` : '';
      return this.request<CourseEnrollment[]>(
        `/api/enrollments${query}`,
        { method: 'GET' },
        studentId ? INITIAL_ENROLLMENTS.filter((e) => e.studentId === studentId) : INITIAL_ENROLLMENTS
      );
    },
    allocate: async (payload: {
      studentId: string;
      studentName: string;
      studentEmail: string;
      courseId: string;
      accessDurationDays: number;
      pricePaid?: number;
    }): Promise<CourseEnrollment> => {
      return this.request<CourseEnrollment>('/api/enrollments/allocate', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
    },
    extend: async (enrollmentId: string, additionalDays: number): Promise<CourseEnrollment> => {
      return this.request<CourseEnrollment>(`/api/enrollments/${enrollmentId}/extend`, {
        method: 'POST',
        body: JSON.stringify({ additionalDays }),
      });
    },
    revoke: async (enrollmentId: string): Promise<boolean> => {
      const res = await this.request<{ success: boolean }>(`/api/enrollments/${enrollmentId}/revoke`, {
        method: 'POST',
      });
      return res.success;
    },
  };

  // --- Promo Coupons ---
  public coupons = {
    getAll: async (): Promise<CouponCode[]> => {
      return this.request<CouponCode[]>('/api/coupons', { method: 'GET' }, INITIAL_COUPONS);
    },
    create: async (data: Partial<CouponCode>): Promise<CouponCode> => {
      return this.request<CouponCode>('/api/coupons', {
        method: 'POST',
        body: JSON.stringify(data),
      });
    },
    toggle: async (id: string): Promise<boolean> => {
      const res = await this.request<{ success: boolean }>(`/api/coupons/${id}/toggle`, {
        method: 'PUT',
      });
      return res.success;
    },
    delete: async (id: string): Promise<boolean> => {
      const res = await this.request<{ success: boolean }>(`/api/coupons/${id}`, {
        method: 'DELETE',
      });
      return res.success;
    },
    validate: async (code: string): Promise<{ valid: boolean; coupon?: CouponCode; message?: string }> => {
      try {
        const coupons = await api.coupons.getAll();
        const found = coupons.find((c) => c.code.toUpperCase() === code.toUpperCase() && c.active);
        if (found) {
          return { valid: true, coupon: found };
        }
        return { valid: false, message: 'Coupon code not found or inactive' };
      } catch {
        // Fallback for offline/mock
        if (code === 'GAIN20') return { valid: true, coupon: { id: 'c-1', code: 'GAIN20', discountPct: 20, description: '20% Off', active: true, usedCount: 0, maxUses: 100, validUntil: '2026-12-31' } };
        if (code === 'STARS50') return { valid: true, coupon: { id: 'c-2', code: 'STARS50', discountPct: 50, description: '50% Off', active: true, usedCount: 0, maxUses: 100, validUntil: '2026-12-31' } };
        if (code === 'VIP100') return { valid: true, coupon: { id: 'c-3', code: 'VIP100', discountPct: 100, description: '100% Off', active: true, usedCount: 0, maxUses: 10, validUntil: '2026-12-31' } };
        return { valid: false, message: 'Invalid coupon code' };
      }
    },
  };

  // --- AI Career & Course Advisor ---
  public ai = {
    getCourseRecommendation: async (quiz: CourseAdvisorQuizInput): Promise<CourseAdvisorRecommendation> => {
      const res = await this.request<{ success: boolean; recommendation: CourseAdvisorRecommendation }>(
        '/api/ai/course-advisor',
        {
          method: 'POST',
          body: JSON.stringify(quiz),
        }
      );
      return res.recommendation || (res as any);
    },
  };

  // --- Tutors & Admin Approval ---
  public tutors = {
    getAll: async (role?: string): Promise<TutorProfile[]> => {
      const query = role === 'admin' ? '?all=true' : '';
      return this.request<TutorProfile[]>(
        `/api/tutors${query}`,
        { method: 'GET' },
        role === 'admin' ? MOCK_TUTORS : MOCK_TUTORS.filter((t) => t.approvalStatus === 'approved')
      );
    },
    getById: async (id: string): Promise<TutorProfile | null> => {
      return this.request<TutorProfile | null>(`/api/tutors/${id}`, { method: 'GET' }, MOCK_TUTORS.find((t) => t.id === id) || null);
    },
    apply: async (data: {
      name: string;
      email: string;
      title: string;
      bio: string;
      hourlyRate: number;
      skills: string[];
      experienceYears: number;
      demoVideoUrl?: string;
      githubUrl?: string;
      linkedinUrl?: string;
      portfolioUrl?: string;
    }): Promise<TutorProfile> => {
      return this.request<TutorProfile>('/api/tutors/apply', {
        method: 'POST',
        body: JSON.stringify(data),
      });
    },
    updateApproval: async (
      id: string,
      status: 'approved' | 'rejected' | 'suspended',
      adminNotes?: string,
      rejectionReason?: string
    ): Promise<TutorProfile> => {
      return this.request<TutorProfile>(`/api/tutors/${id}/approval`, {
        method: 'PUT',
        body: JSON.stringify({ status, adminNotes, rejectionReason }),
      });
    },
  };

  // --- Payment Gateway ---
  public payments = {
    createOrder: async (req: PaymentOrderRequest): Promise<PaymentOrderResponse> => {
      return this.request<PaymentOrderResponse>('/api/payments/create-order', {
        method: 'POST',
        body: JSON.stringify(req),
      });
    },
    verifyPayment: async (payload: any): Promise<{ transaction: PaymentTransaction; receipt: any }> => {
      return this.request<{ transaction: PaymentTransaction; receipt: any }>('/api/payments/verify', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
    },
    getHistory: async (userId?: string): Promise<PaymentTransaction[]> => {
      const query = userId ? `?userId=${userId}` : '';
      return this.request<PaymentTransaction[]>(
        `/api/payments/history${query}`,
        { method: 'GET' },
        INITIAL_TRANSACTIONS
      );
    },
    refund: async (transactionId: string, reason?: string): Promise<PaymentTransaction> => {
      return this.request<PaymentTransaction>('/api/payments/refund', {
        method: 'POST',
        body: JSON.stringify({ transactionId, reason }),
      });
    },
  };

  // --- Bookings ---
  public bookings = {
    getAll: async (): Promise<BookingSession[]> => {
      return this.request<BookingSession[]>('/api/bookings', { method: 'GET' });
    },
    create: async (booking: BookingSession): Promise<BookingSession> => {
      return this.request<BookingSession>('/api/bookings', {
        method: 'POST',
        body: JSON.stringify(booking),
      });
    },
    updateStatus: async (id: string, status: BookingSession['status']): Promise<BookingSession> => {
      return this.request<BookingSession>(`/api/bookings/${id}/status`, {
        method: 'PUT',
        body: JSON.stringify({ status }),
      });
    },
  };

  // --- Platform Announcements ---
  public announcements = {
    getAll: async (): Promise<PlatformAnnouncement[]> => {
      return this.request<PlatformAnnouncement[]>(
        '/api/announcements',
        { method: 'GET' },
        INITIAL_ANNOUNCEMENTS
      );
    },
    create: async (ann: Partial<PlatformAnnouncement>): Promise<PlatformAnnouncement> => {
      return this.request<PlatformAnnouncement>('/api/announcements', {
        method: 'POST',
        body: JSON.stringify(ann),
      });
    },
    toggle: async (id: string): Promise<boolean> => {
      const res = await this.request<{ success: boolean }>(`/api/announcements/${id}/toggle`, {
        method: 'PUT',
      });
      return res.success;
    },
  };

  // --- Admin Stats & Settings ---
  public admin = {
    getStats: async (): Promise<AdminStats> => {
      return this.request<AdminStats>('/api/admin/stats', { method: 'GET' });
    },
    getSettings: async (): Promise<PlatformCustomization> => {
      return this.request<PlatformCustomization>('/api/admin/settings', { method: 'GET' });
    },
    updateSettings: async (settings: Partial<PlatformCustomization>): Promise<PlatformCustomization> => {
      return this.request<PlatformCustomization>('/api/admin/settings', {
        method: 'PUT',
        body: JSON.stringify(settings),
      });
    },
  };
}

export const api = new ApiService();

