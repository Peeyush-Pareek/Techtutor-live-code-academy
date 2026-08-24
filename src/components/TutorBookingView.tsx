import React, { useState } from 'react';
import {
  Calendar,
  Clock,
  Star,
  Users,
  Award,
  Video,
  CheckCircle2,
  ChevronRight,
  Filter,
  DollarSign,
  ShieldCheck,
  Sparkles,
  ExternalLink,
  Lock,
  Search,
  MessageSquare,
  ArrowRight,
  UserPlus,
} from 'lucide-react';
import { TutorProfile, BookingSession, CourseTier, PaymentOrderRequest } from '../types';
import { MOCK_TUTORS } from '../data/mockData';

interface TutorBookingViewProps {
  onBookSession: (newSession: BookingSession) => void;
  onLaunchLiveRoom: (session: BookingSession) => void;
  userTier: CourseTier;
  onOpenPricing: () => void;
  existingBookings: BookingSession[];
  onOpenTutorApplication?: () => void;
  onOpenPayment?: (orderReq: PaymentOrderRequest) => void;
}

export const TutorBookingView: React.FC<TutorBookingViewProps> = ({
  onBookSession,
  onLaunchLiveRoom,
  userTier,
  onOpenPricing,
  existingBookings,
  onOpenTutorApplication,
  onOpenPayment,
}) => {
  const [selectedTutor, setSelectedTutor] = useState<TutorProfile | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>('2026-08-26');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>('04:00 PM - 05:00 PM');
  const [sessionTopic, setSessionTopic] = useState<string>('Debugging React 19 State Flow & Architecture Review');
  const [sessionNotes, setSessionNotes] = useState<string>('');
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSkill, setSelectedSkill] = useState<string>('All');

  const skillsList = ['All', 'React 19', 'Python', 'Mobile App Dev', 'PHP & Laravel', 'Algorithms', 'Cloud', 'System Design'];

  // Only display tutors that are approved by admin
  const approvedTutors = MOCK_TUTORS.filter((t) => t.approvalStatus === 'approved');

  const filteredTutors = approvedTutors.filter((tutor) => {
    const matchesSearch =
      tutor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tutor.bio.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tutor.skills.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesSkill = selectedSkill === 'All' || tutor.skills.includes(selectedSkill);
    return matchesSearch && matchesSkill;
  });

  const handleProceedToPayment = () => {
    if (!selectedTutor) return;

    if (onOpenPayment) {
      onOpenPayment({
        itemId: selectedTutor.id,
        itemType: 'tutoring_session',
        itemTitle: `1-on-1 Mentorship: ${selectedTutor.name} (${sessionTopic})`,
        amount: selectedTutor.hourlyRate,
        currency: 'USD',
        studentId: 'stud-1',
        studentName: 'Alex Rivera',
        studentEmail: 'alex.rivera@gainstars.in',
        tutorId: selectedTutor.id,
        bookingDetails: {
          date: selectedDate,
          timeSlot: selectedTimeSlot,
          topic: sessionTopic,
          durationMinutes: 60,
        },
      });
      setSelectedTutor(null);
    } else {
      const newBooking: BookingSession = {
        id: `book-${Date.now()}`,
        studentId: 'stud-1',
        studentName: 'Alex Rivera',
        tutorId: selectedTutor.id,
        tutorName: selectedTutor.name,
        tutorAvatar: selectedTutor.avatar,
        topic: sessionTopic,
        date: selectedDate,
        timeSlot: selectedTimeSlot,
        durationMinutes: 60,
        price: selectedTutor.hourlyRate,
        status: 'upcoming',
        notes: sessionNotes,
        meetingLink: `https://learn.gainstars.in/room/live-${Date.now()}`,
      };
      onBookSession(newBooking);
      setSelectedTutor(null);
      setIsSuccessModalOpen(true);
    }
  };

  return (
    <div className="space-y-6 pb-16">
      {/* Header Banner */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 text-slate-900 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-100 text-xs font-semibold">
            <span className="w-2 h-2 rounded-full bg-blue-600"></span>
            1-on-1 Personalized Mentorship & Code Reviews
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Book Live 1-on-1 Tutoring Sessions
          </h1>
          <p className="text-xs sm:text-sm text-slate-600">
            Work directly with verified, admin-approved senior industry engineers on live video, shared coding environments, architecture design, and interview prep.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3">
          {onOpenTutorApplication && (
            <button
              onClick={onOpenTutorApplication}
              className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-amber-300 font-bold text-xs flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer border border-slate-700"
            >
              <UserPlus className="w-3.5 h-3.5" />
              Apply as a Tutor
            </button>
          )}

          <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 flex flex-col items-center text-center min-w-[140px]">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Plan Status</span>
            <span className="text-xs font-bold text-blue-600 uppercase tracking-wide mt-0.5">
              {userTier} Member
            </span>
            <button
              onClick={onOpenPricing}
              className="mt-0.5 text-[11px] text-slate-600 hover:text-slate-900 font-semibold underline cursor-pointer"
            >
              Upgrade Tier
            </button>
          </div>
        </div>
      </div>

      {/* Upcoming Active Bookings Section */}
      {existingBookings.length > 0 && (
        <div className="space-y-3">
          <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <Calendar className="w-4 h-4 text-blue-600" />
            Your Scheduled 1-on-1 Sessions ({existingBookings.length})
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {existingBookings.map((session) => (
              <div
                key={session.id}
                className="bg-white border border-slate-200 p-4 rounded-2xl shadow-sm flex flex-col justify-between space-y-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={session.tutorAvatar}
                      alt={session.tutorName}
                      className="w-10 h-10 rounded-full object-cover border border-slate-200"
                    />
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                        {session.topic}
                      </h4>
                      <p className="text-xs text-slate-500">
                        with {session.tutorName}
                      </p>
                    </div>
                  </div>

                  <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-100 uppercase">
                    Confirmed
                  </span>
                </div>

                <div className="flex items-center justify-between text-xs text-slate-600 pt-2 border-t border-slate-100">
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1 font-medium">
                      <Calendar className="w-3.5 h-3.5 text-blue-600" />
                      {session.date}
                    </span>
                    <span className="flex items-center gap-1 font-medium">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      {session.timeSlot}
                    </span>
                  </div>

                  <button
                    onClick={() => onLaunchLiveRoom(session)}
                    className="px-3.5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
                  >
                    <Video className="w-3.5 h-3.5" />
                    Enter Live Room
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Filter & Search Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-3">
        <div className="flex flex-col md:flex-row gap-3 justify-between items-stretch md:items-center">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search tutors by name, bio, or specialty..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 pl-10 pr-4 py-2 rounded-xl text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:outline-none"
            />
          </div>

          {/* Skill Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {skillsList.map((skill) => (
              <button
                key={skill}
                onClick={() => setSelectedSkill(skill)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  selectedSkill === skill
                    ? 'bg-blue-50 text-blue-700 border border-blue-100 font-bold'
                    : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200/60'
                }`}
              >
                {skill}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Available Tutors Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTutors.map((tutor) => (
          <div
            key={tutor.id}
            className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={tutor.avatar}
                    alt={tutor.name}
                    className="w-12 h-12 rounded-full object-cover border border-slate-200"
                  />
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1">
                      {tutor.name}
                    </h3>
                    <p className="text-xs text-blue-600 font-medium">{tutor.title}</p>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-sm font-bold text-slate-900">${tutor.hourlyRate}/hr</div>
                  <div className="text-[10px] text-slate-400">1-on-1 live code</div>
                </div>
              </div>

              <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                {tutor.bio}
              </p>

              {/* Skills tags */}
              <div className="flex flex-wrap gap-1.5">
                {tutor.skills.map((s) => (
                  <span
                    key={s}
                    className="text-[10px] font-semibold bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md"
                  >
                    {s}
                  </span>
                ))}
              </div>

              {/* Rating & Stats */}
              <div className="flex items-center gap-4 text-xs text-slate-500 pt-1">
                <span className="flex items-center gap-1 font-bold text-slate-700">
                  <Star className="w-3.5 h-3.5 text-amber-500 fill-current" />
                  {tutor.rating} ({tutor.reviewsCount})
                </span>
                <span>&bull;</span>
                <span>{tutor.totalSessions}+ sessions</span>
              </div>
            </div>

            {/* Book Button */}
            <button
              onClick={() => setSelectedTutor(tutor)}
              className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs flex items-center justify-center gap-1.5 shadow-xs transition-colors cursor-pointer"
            >
              <Calendar className="w-3.5 h-3.5" />
              Schedule 1-on-1 Session
            </button>
          </div>
        ))}
      </div>

      {/* Booking Modal */}
      {selectedTutor && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 max-w-lg w-full p-6 space-y-5 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">
                Book Session with {selectedTutor.name}
              </h3>
              <button
                onClick={() => setSelectedTutor(null)}
                className="text-slate-400 hover:text-slate-600 text-sm font-bold"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Topic / Goal for this Session
                </label>
                <input
                  type="text"
                  value={sessionTopic}
                  onChange={(e) => setSessionTopic(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Select Date
                  </label>
                  <select
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-blue-500"
                  >
                    <option value="2026-08-22">Aug 22, 2026</option>
                    <option value="2026-08-23">Aug 23, 2026</option>
                    <option value="2026-08-24">Aug 24, 2026</option>
                    <option value="2026-08-25">Aug 25, 2026</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Select Time Slot
                  </label>
                  <select
                    value={selectedTimeSlot}
                    onChange={(e) => setSelectedTimeSlot(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-blue-500"
                  >
                    <option value="10:00 AM - 11:00 AM">10:00 AM - 11:00 AM</option>
                    <option value="02:00 PM - 03:00 PM">02:00 PM - 03:00 PM</option>
                    <option value="04:00 PM - 05:00 PM">04:00 PM - 05:00 PM</option>
                    <option value="07:00 PM - 08:00 PM">07:00 PM - 08:00 PM</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Preparation Notes / Specific Code Questions (Optional)
                </label>
                <textarea
                  value={sessionNotes}
                  onChange={(e) => setSessionNotes(e.target.value)}
                  placeholder="Paste GitHub links, error messages, or specific questions..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 h-20 focus:bg-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="bg-blue-50 border border-blue-100 p-3 rounded-xl flex items-center justify-between text-xs">
                <span className="font-semibold text-blue-900">Total Investment (60 Mins):</span>
                <span className="text-base font-bold text-blue-700">${selectedTutor.hourlyRate}.00</span>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                onClick={() => setSelectedTutor(null)}
                className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleProceedToPayment}
                className="flex-1 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer flex items-center justify-center gap-1.5"
              >
                <DollarSign className="w-3.5 h-3.5" />
                Proceed to Checkout
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Success Notification Modal */}
      {isSuccessModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 max-w-md w-full p-6 text-center space-y-4 shadow-xl">
            <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Mentorship Session Confirmed!</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Your 1-on-1 code mentorship session has been scheduled. Calendar invites and encrypted room links have been sent.
            </p>
            <button
              onClick={() => setIsSuccessModalOpen(false)}
              className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors cursor-pointer"
            >
              Done & View Schedule
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
