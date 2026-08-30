import fs from 'fs';
import path from 'path';
import {
  Course,
  TutorProfile,
  BookingSession,
  PaymentTransaction,
  PlatformAnnouncement,
  PlatformCustomization,
  CourseEnrollment,
  CouponCode,
  UserProfile,
  VideoAnnotation,
} from '../../src/types';
import {
  MOCK_COURSES,
  MOCK_TUTORS,
  DEFAULT_CUSTOMIZATION,
  INITIAL_TRANSACTIONS,
  INITIAL_ANNOUNCEMENTS,
  INITIAL_ENROLLMENTS,
  INITIAL_COUPONS,
} from '../../src/data/mockData';

export interface RegisteredUser {
  id: string;
  studentId: string;
  name: string;
  email: string;
  passwordHash: string;
  role: 'student' | 'tutor' | 'parent' | 'admin';
  tier: 'free' | 'premium' | 'gold' | 'vip';
  avatar: string;
  phone?: string;
  targetTrack: string;
  experienceLevel?: string;
  starPoints: number;
  joinedDate: string;
  lastLoginAt: string;
  isRegistered: boolean;
  bookmarkedCourseIds: string[];
  completedLessonIds: string[];
  completedCourseIds: string[];
  earnedBadges: any[];
  userNotes?: { [lessonId: string]: string };
}

export interface GainstarsDatabaseSchema {
  version: string;
  lastUpdated: string;
  users: RegisteredUser[];
  courses: Course[];
  tutors: TutorProfile[];
  transactions: PaymentTransaction[];
  announcements: PlatformAnnouncement[];
  platformSettings: PlatformCustomization;
  enrollments: CourseEnrollment[];
  coupons: CouponCode[];
  bookings: BookingSession[];
  userVideoAnnotations: VideoAnnotation[];
}

const DB_DIR = path.join(process.cwd(), 'data');
const DB_FILE = path.join(DB_DIR, 'gainstars_db.json');

export class JsonDatabaseManager {
  private data: GainstarsDatabaseSchema;

  constructor() {
    this.ensureDbDirectory();
    this.data = this.loadDatabase();
  }

  private ensureDbDirectory() {
    try {
      if (!fs.existsSync(DB_DIR)) {
        fs.mkdirSync(DB_DIR, { recursive: true });
      }
    } catch (e) {
      console.warn('[DB] Failed to create data dir:', e);
    }
  }

  private getInitialData(): GainstarsDatabaseSchema {
    const initialAdmin: RegisteredUser = {
      id: 'user-admin-1',
      studentId: 'GS-ADM-001',
      name: 'Academy Administrator',
      email: 'admin@gainstars.in',
      passwordHash: 'admin123',
      role: 'admin',
      tier: 'vip',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      targetTrack: 'Platform Management',
      starPoints: 5000,
      joinedDate: '2026-01-01',
      lastLoginAt: new Date().toISOString(),
      isRegistered: true,
      bookmarkedCourseIds: ['course-mobile-app', 'course-php-backend'],
      completedLessonIds: ['m1', 'm2', 'p1'],
      completedCourseIds: [],
      earnedBadges: [],
    };

    const initialStudent: RegisteredUser = {
      id: 'user-stu-1',
      studentId: 'GS-STU-88219',
      name: 'Alex Rivera',
      email: 'alex.rivera@gainstars.in',
      passwordHash: 'student123',
      role: 'student',
      tier: 'premium',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
      targetTrack: 'Full Stack Web & AI',
      starPoints: 1250,
      joinedDate: '2026-01-15',
      lastLoginAt: new Date().toISOString(),
      isRegistered: true,
      bookmarkedCourseIds: ['course-mobile-app', 'course-dsa-mastery'],
      completedLessonIds: ['m1', 'm2', 'g1'],
      completedCourseIds: [],
      earnedBadges: [],
    };

    const initialTutorUser: RegisteredUser = {
      id: 'user-tutor-peeyush',
      studentId: 'GS-TUT-101',
      name: 'Peeyush Pareek',
      email: 'pareek.peeyush@gainstars.in',
      passwordHash: 'tutor123',
      role: 'tutor',
      tier: 'vip',
      avatar: 'https://media.licdn.com/dms/image/v2/D5603AQEMn9oOlXio3g/profile-displayphoto-crop_800_800/B56Z1UeHcoHcAI-/0/1775238678419?e=1788998400&v=beta&t=UMc5QFQxNVoS5dQQThwF93w8DLGusbEowHTfoNKh8mI',
      targetTrack: 'Masterclass Instructor & Architect',
      starPoints: 9900,
      joinedDate: '2025-10-01',
      lastLoginAt: new Date().toISOString(),
      isRegistered: true,
      bookmarkedCourseIds: [],
      completedLessonIds: [],
      completedCourseIds: [],
      earnedBadges: [],
    };

    return {
      version: '2.5.0',
      lastUpdated: new Date().toISOString(),
      users: [initialAdmin, initialStudent, initialTutorUser],
      courses: [...MOCK_COURSES],
      tutors: [...MOCK_TUTORS],
      transactions: [...INITIAL_TRANSACTIONS],
      announcements: [...INITIAL_ANNOUNCEMENTS],
      platformSettings: { ...DEFAULT_CUSTOMIZATION },
      enrollments: [...INITIAL_ENROLLMENTS],
      coupons: [...INITIAL_COUPONS],
      bookings: [
        {
          id: 'book-1',
          studentId: 'GS-STU-88219',
          studentName: 'Alex Rivera',
          tutorId: 'tutor-1',
          tutorName: 'Peeyush Pareek',
          tutorAvatar: 'https://media.licdn.com/dms/image/v2/D5603AQEMn9oOlXio3g/profile-displayphoto-crop_800_800/B56Z1UeHcoHcAI-/0/1775238678419?e=1788998400&v=beta&t=UMc5QFQxNVoS5dQQThwF93w8DLGusbEowHTfoNKh8mI',
          topic: 'Mobile App State Architecture & PHP Backend API Review',
          date: '2026-08-28',
          timeSlot: '04:00 PM - 05:00 PM',
          durationMinutes: 60,
          price: 65,
          status: 'upcoming',
          notes: 'Focus on cross-platform data flow, offline caching and error resilience.',
          meetingLink: 'https://learn.gainstars.in/room/live-demo',
          sessionType: '1-on-1',
          timeZone: 'IST (UTC +05:30)',
        },
      ],
      userVideoAnnotations: [],
    };
  }

  private loadDatabase(): GainstarsDatabaseSchema {
    try {
      if (fs.existsSync(DB_FILE)) {
        const raw = fs.readFileSync(DB_FILE, 'utf-8');
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.courses) && Array.isArray(parsed.transactions)) {
          // Merge missing defaults if upgraded
          if (!parsed.users || parsed.users.length === 0) {
            parsed.users = this.getInitialData().users;
          }
          if (!parsed.userVideoAnnotations) {
            parsed.userVideoAnnotations = [];
          }
          return parsed;
        }
      }
    } catch (e) {
      console.warn('[DB] Failed to load existing DB, re-initializing:', e);
    }
    const initial = this.getInitialData();
    this.saveDatabase(initial);
    return initial;
  }

  public saveDatabase(dataToSave?: GainstarsDatabaseSchema): void {
    try {
      if (dataToSave) {
        this.data = dataToSave;
      }
      this.data.lastUpdated = new Date().toISOString();
      this.ensureDbDirectory();
      fs.writeFileSync(DB_FILE, JSON.stringify(this.data, null, 2), 'utf-8');
    } catch (e) {
      console.error('[DB] Error writing database to disk:', e);
    }
  }

  public getData(): GainstarsDatabaseSchema {
    return this.data;
  }
}

export const dbManager = new JsonDatabaseManager();
