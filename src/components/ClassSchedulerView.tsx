import React, { useState } from 'react';
import {
  Calendar as CalendarIcon,
  Clock,
  User,
  Video,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Plus,
  Filter,
  Search,
  Globe,
  Download,
  CalendarCheck,
  CalendarPlus,
  Sparkles,
  Layers,
  Code2,
  Star,
  Settings,
  AlertCircle,
  HelpCircle,
  Share2,
  Trash2,
  Edit3,
  ExternalLink,
  MessageSquare,
  ArrowRight
} from 'lucide-react';
import {
  BookingSession,
  TutorProfile,
  CourseTier,
  UserRole,
  TutorWeeklySchedule
} from '../types';
import { MOCK_TUTORS } from '../data/mockData';

interface ClassSchedulerViewProps {
  userRole: UserRole;
  userTier: CourseTier;
  existingBookings: BookingSession[];
  onBookSession: (newSession: BookingSession) => void;
  onLaunchLiveRoom: (session: BookingSession) => void;
  onOpenPricing: () => void;
}

export const ClassSchedulerView: React.FC<ClassSchedulerViewProps> = ({
  userRole,
  userTier,
  existingBookings,
  onBookSession,
  onLaunchLiveRoom,
  onOpenPricing,
}) => {
  // Active Tab Mode: 'schedule-class' (for students) vs 'manage-availability' (for tutors) vs 'my-schedule'
  const [activeSubTab, setActiveSubTab] = useState<'book' | 'my-schedule' | 'tutor-availability' | 'create-masterclass'>(
    userRole === 'tutor' ? 'my-schedule' : 'book'
  );

  // Time zone state
  const [selectedTimeZone, setSelectedTimeZone] = useState<string>('IST (UTC +05:30)');
  const timeZones = [
    'IST (UTC +05:30) - India',
    'EST (UTC -05:00) - New York',
    'PST (UTC -08:00) - California',
    'GMT/UTC (UTC +00:00) - London',
    'SGT (UTC +08:00) - Singapore',
    'AEST (UTC +10:00) - Sydney',
  ];

  // Search & Filter State (Student)
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSkill, setSelectedSkill] = useState('All');
  const [selectedSessionType, setSelectedSessionType] = useState<'all' | '1-on-1' | 'code-review' | 'interview-prep' | 'group-masterclass'>('all');

  // Booking Flow State
  const [selectedTutor, setSelectedTutor] = useState<TutorProfile | null>(MOCK_TUTORS[0] || null);
  const [selectedDate, setSelectedDate] = useState<string>('2026-08-22');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>('04:00 PM - 05:00 PM');
  const [sessionTopic, setSessionTopic] = useState<string>('Mobile App Architecture & PHP Backend API Integration');
  const [sessionGoal, setSessionGoal] = useState<string>('Review app navigation, state architecture, and secure PHP database queries.');
  const [githubUrl, setGithubUrl] = useState<string>('https://github.com/gainstars-student/my-project');
  const [bookingConfirmedModal, setBookingConfirmedModal] = useState<BookingSession | null>(null);

  // Tutor Availability State
  const [tutorWeeklySchedule, setTutorWeeklySchedule] = useState<TutorWeeklySchedule[]>([
    { day: 'Monday', enabled: true, slots: ['10:00 AM - 11:00 AM', '02:00 PM - 03:00 PM', '06:00 PM - 07:00 PM'] },
    { day: 'Tuesday', enabled: true, slots: ['10:00 AM - 11:00 AM', '04:00 PM - 05:00 PM', '07:00 PM - 08:00 PM'] },
    { day: 'Wednesday', enabled: true, slots: ['02:00 PM - 03:00 PM', '05:00 PM - 06:00 PM'] },
    { day: 'Thursday', enabled: true, slots: ['10:00 AM - 11:00 AM', '04:00 PM - 05:00 PM', '06:00 PM - 07:00 PM'] },
    { day: 'Friday', enabled: true, slots: ['09:00 AM - 10:00 AM', '03:00 PM - 04:00 PM', '05:00 PM - 06:00 PM'] },
    { day: 'Saturday', enabled: true, slots: ['11:00 AM - 12:00 PM', '02:00 PM - 03:00 PM', '04:00 PM - 05:00 PM'] },
    { day: 'Sunday', enabled: false, slots: ['02:00 PM - 03:00 PM'] },
  ]);

  const [instantBookingEnabled, setInstantBookingEnabled] = useState(true);
  const [bufferTimeMinutes, setBufferTimeMinutes] = useState(15);
  const [newSlotTime, setNewSlotTime] = useState('08:00 PM - 09:00 PM');
  const [selectedDayForNewSlot, setSelectedDayForNewSlot] = useState('Monday');

  // Group Masterclass Creator State (for Tutors)
  const [newMasterclassTitle, setNewMasterclassTitle] = useState('Deep Dive: Building Real-Time Agents with Gemini & WebSocket');
  const [newMasterclassDate, setNewMasterclassDate] = useState('2026-08-25');
  const [newMasterclassTime, setNewMasterclassTime] = useState('06:30 PM - 08:00 PM');
  const [newMasterclassCapacity, setNewMasterclassCapacity] = useState(50);
  const [newMasterclassPrice, setNewMasterclassPrice] = useState(0);

  // Calendar dates simulation
  const nextDays = [
    { dayName: 'Today', date: '2026-08-18', availableSlots: 3 },
    { dayName: 'Wed', date: '2026-08-19', availableSlots: 5 },
    { dayName: 'Thu', date: '2026-08-20', availableSlots: 4 },
    { dayName: 'Fri', date: '2026-08-21', availableSlots: 6 },
    { dayName: 'Sat', date: '2026-08-22', availableSlots: 8 },
    { dayName: 'Sun', date: '2026-08-23', availableSlots: 2 },
    { dayName: 'Mon', date: '2026-08-24', availableSlots: 7 },
  ];

  const availableSlotsList = [
    { time: '09:00 AM - 10:00 AM', period: 'Morning' },
    { time: '11:00 AM - 12:00 PM', period: 'Morning' },
    { time: '02:00 PM - 03:00 PM', period: 'Afternoon' },
    { time: '04:00 PM - 05:00 PM', period: 'Afternoon' },
    { time: '06:00 PM - 07:00 PM', period: 'Evening' },
    { time: '08:00 PM - 09:00 PM', period: 'Evening' },
  ];

  // Filtering tutors
  const filteredTutors = MOCK_TUTORS.filter((tutor) => {
    const matchesSearch =
      tutor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tutor.bio.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tutor.skills.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesSkill = selectedSkill === 'All' || tutor.skills.some((s) => s.toLowerCase().includes(selectedSkill.toLowerCase()));
    return matchesSearch && matchesSkill;
  });

  // Handle student submitting a new booking
  const handleConfirmStudentBooking = () => {
    if (!selectedTutor) return;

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
      notes: `${sessionGoal} | GitHub: ${githubUrl}`,
      sessionType: selectedSessionType === 'all' ? '1-on-1' : selectedSessionType,
      timeZone: selectedTimeZone,
      gitRepoUrl: githubUrl,
      meetingLink: `https://learn.gainstars.in/room/live-${Date.now().toString().slice(-6)}`,
    };

    onBookSession(newBooking);
    setBookingConfirmedModal(newBooking);
  };

  // Add slot to tutor schedule
  const handleAddSlotToDay = (dayName: string) => {
    if (!newSlotTime) return;
    setTutorWeeklySchedule((prev) =>
      prev.map((d) =>
        d.day === dayName && !d.slots.includes(newSlotTime)
          ? { ...d, slots: [...d.slots, newSlotTime] }
          : d
      )
    );
  };

  // Remove slot from tutor schedule
  const handleRemoveSlot = (dayName: string, slotToRemove: string) => {
    setTutorWeeklySchedule((prev) =>
      prev.map((d) =>
        d.day === dayName
          ? { ...d, slots: d.slots.filter((s) => s !== slotToRemove) }
          : d
      )
    );
  };

  // Toggle Day Active
  const handleToggleDay = (dayName: string) => {
    setTutorWeeklySchedule((prev) =>
      prev.map((d) => (d.day === dayName ? { ...d, enabled: !d.enabled } : d))
    );
  };

  // Generate Google Calendar Link
  const generateGoogleCalendarUrl = (session: BookingSession) => {
    const title = encodeURIComponent(`Gainstars Mentorship: ${session.topic}`);
    const details = encodeURIComponent(`Session with ${session.tutorName}\nRoom: ${session.meetingLink}\nNotes: ${session.notes || ''}`);
    const location = encodeURIComponent(session.meetingLink || 'https://gainstars.in');
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&details=${details}&location=${location}`;
  };

  // Export .ICS file
  const handleDownloadICS = (session: BookingSession) => {
    const icsData = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Gainstars Academy//Class Scheduler//EN
BEGIN:VEVENT
SUMMARY:Gainstars Class: ${session.topic}
DESCRIPTION:Session with ${session.tutorName}\\nRoom: ${session.meetingLink}
LOCATION:${session.meetingLink}
STATUS:CONFIRMED
END:VEVENT
END:VCALENDAR`;

    const blob = new Blob([icsData], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `gainstars-session-${session.id}.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Top Universal Scheduler Header */}
      <div className="bg-white rounded-2xl p-5 sm:p-7 border border-slate-200 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-100 text-xs font-bold">
            <CalendarCheck className="w-3.5 h-3.5 text-blue-600" />
            Universal Class & Mentorship Scheduler
          </div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
            Interactive Class Scheduling Hub
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 max-w-2xl">
            Book personalized 1-on-1 coding sessions, join live group masterclasses, and manage teaching availability across all time zones.
          </p>
        </div>

        {/* Timezone Selector */}
        <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 px-3 py-2 rounded-xl text-xs">
          <Globe className="w-4 h-4 text-blue-600 flex-shrink-0" />
          <div className="flex flex-col">
            <span className="text-[10px] text-slate-400 font-semibold uppercase">Current Time Zone</span>
            <select
              aria-label="Select Time Zone"
              value={selectedTimeZone}
              onChange={(e) => setSelectedTimeZone(e.target.value)}
              className="bg-transparent font-bold text-slate-800 text-xs focus:outline-none cursor-pointer"
            >
              {timeZones.map((tz) => (
                <option key={tz} value={tz}>
                  {tz}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Sub Navigation Segmented Switcher */}
      <div className="flex items-center justify-between border-b border-slate-200 pb-1 overflow-x-auto no-scrollbar gap-2">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveSubTab('book')}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap ${
              activeSubTab === 'book'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <CalendarPlus className="w-4 h-4" />
            Book a Class / Mentor
          </button>

          <button
            onClick={() => setActiveSubTab('my-schedule')}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap ${
              activeSubTab === 'my-schedule'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <CalendarIcon className="w-4 h-4" />
            My Scheduled Classes ({existingBookings.length})
          </button>

          {(userRole === 'tutor' || userRole === 'admin') && (
            <>
              <button
                onClick={() => setActiveSubTab('tutor-availability')}
                className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap ${
                  activeSubTab === 'tutor-availability'
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <Settings className="w-4 h-4" />
                Tutor Availability Matrix
              </button>

              <button
                onClick={() => setActiveSubTab('create-masterclass')}
                className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap ${
                  activeSubTab === 'create-masterclass'
                    ? 'bg-purple-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <Layers className="w-4 h-4" />
                Schedule Group Masterclass
              </button>
            </>
          )}
        </div>

        <div className="hidden sm:flex items-center gap-2 text-xs font-semibold text-slate-500">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span>Live Synchronized Scheduler</span>
        </div>
      </div>

      {/* VIEW 1: BOOK A CLASS / MENTOR (Student View) */}
      {activeSubTab === 'book' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column: Tutor & Format Selection (7 cols) */}
          <div className="lg:col-span-7 space-y-5">
            {/* Search & Filter Controls */}
            <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm space-y-3">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search instructor name, topic, skill..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 pl-10 pr-4 py-2 rounded-xl text-xs text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  />
                </div>

                <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                  {['All', 'React', 'Python', 'AI / ML', 'DSA', 'DevOps'].map((skill) => (
                    <button
                      key={skill}
                      onClick={() => setSelectedSkill(skill)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                        selectedSkill === skill
                          ? 'bg-blue-50 text-blue-700 border border-blue-200 font-bold'
                          : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200/60'
                      }`}
                    >
                      {skill}
                    </button>
                  ))}
                </div>
              </div>

              {/* Session Format Type Pills */}
              <div className="flex items-center gap-2 pt-1 border-t border-slate-100 overflow-x-auto no-scrollbar">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider whitespace-nowrap">Format:</span>
                {[
                  { id: 'all', label: 'All Formats' },
                  { id: '1-on-1', label: '1-on-1 Live Code' },
                  { id: 'code-review', label: 'Project Code Review' },
                  { id: 'interview-prep', label: 'Mock Tech Interview' },
                  { id: 'group-masterclass', label: 'Group Masterclass' },
                ].map((type) => (
                  <button
                    key={type.id}
                    onClick={() => setSelectedSessionType(type.id as any)}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                      selectedSessionType === type.id
                        ? 'bg-slate-900 text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {type.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Tutor Selection Grid */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Choose Instructor ({filteredTutors.length} Available)
              </h3>

              <div className="space-y-3">
                {filteredTutors.map((tutor) => {
                  const isSelected = selectedTutor?.id === tutor.id;
                  return (
                    <div
                      key={tutor.id}
                      onClick={() => setSelectedTutor(tutor)}
                      className={`p-4 rounded-2xl border transition-all cursor-pointer bg-white ${
                        isSelected
                          ? 'border-blue-500 ring-2 ring-blue-500/20 shadow-md'
                          : 'border-slate-200 hover:border-slate-300 shadow-xs'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-start gap-3.5">
                          <img
                            src={tutor.avatar}
                            alt={tutor.name}
                            className="w-12 h-12 rounded-full object-cover border border-slate-200 flex-shrink-0"
                          />
                          <div>
                            <div className="flex items-center gap-2">
                              <h4 className="text-sm font-bold text-slate-900">{tutor.name}</h4>
                              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-50 text-amber-800 border border-amber-200 flex items-center gap-1">
                                <Star className="w-3 h-3 text-amber-500 fill-current" />
                                {tutor.rating}
                              </span>
                            </div>
                            <p className="text-xs text-blue-600 font-medium">{tutor.title}</p>
                            <p className="text-xs text-slate-600 line-clamp-2 mt-1 leading-relaxed">
                              {tutor.bio}
                            </p>

                            <div className="flex flex-wrap gap-1.5 mt-2">
                              {tutor.skills.map((s) => (
                                <span
                                  key={s}
                                  className="text-[10px] font-medium bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md"
                                >
                                  {s}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="text-right flex-shrink-0">
                          <div className="text-base font-bold text-slate-900">
                            ${tutor.hourlyRate}
                            <span className="text-xs font-normal text-slate-400">/hr</span>
                          </div>
                          <button
                            type="button"
                            className={`mt-2 px-3 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                              isSelected
                                ? 'bg-blue-600 text-white'
                                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                            }`}
                          >
                            {isSelected ? 'Selected' : 'Select'}
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Date, Time Slot & Details Booking Sheet (5 cols) */}
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-4 sticky top-24">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <CalendarCheck className="w-4 h-4 text-blue-600" />
                  Schedule Slot & Agenda
                </h3>
                {selectedTutor && (
                  <span className="text-xs text-slate-500 font-medium">
                    with <strong className="text-slate-800">{selectedTutor.name}</strong>
                  </span>
                )}
              </div>

              {/* Day / Date Selector Strip */}
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-2">
                  1. Choose Date ({selectedTimeZone.split(' ')[0]})
                </label>
                <div className="grid grid-cols-4 sm:grid-cols-7 gap-1.5">
                  {nextDays.map((d) => {
                    const isSelected = selectedDate === d.date;
                    return (
                      <button
                        key={d.date}
                        type="button"
                        onClick={() => setSelectedDate(d.date)}
                        className={`p-2 rounded-xl text-center border transition-all cursor-pointer flex flex-col items-center justify-center ${
                          isSelected
                            ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                            : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
                        }`}
                      >
                        <span className="text-[10px] font-semibold uppercase">{d.dayName}</span>
                        <span className="text-xs font-bold my-0.5">{d.date.split('-')[2]}</span>
                        <span
                          className={`text-[9px] px-1 rounded-full ${
                            isSelected ? 'bg-blue-500 text-white' : 'text-slate-400'
                          }`}
                        >
                          {d.availableSlots} slots
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Time Slot Picker */}
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-2">
                  2. Choose Available Time Slot
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {availableSlotsList.map((slot) => {
                    const isSelected = selectedTimeSlot === slot.time;
                    return (
                      <button
                        key={slot.time}
                        type="button"
                        onClick={() => setSelectedTimeSlot(slot.time)}
                        className={`p-2.5 rounded-xl text-left border transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-blue-50 border-blue-500 text-blue-900 font-bold ring-1 ring-blue-500'
                            : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200 text-xs'
                        }`}
                      >
                        <div className="text-[10px] font-semibold text-slate-400 uppercase">
                          {slot.period}
                        </div>
                        <div className="text-xs font-bold">{slot.time}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Topic & Agenda */}
              <div className="space-y-3 pt-2 border-t border-slate-100">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    3. Topic & Goals for Class
                  </label>
                  <input
                    type="text"
                    value={sessionTopic}
                    onChange={(e) => setSessionTopic(e.target.value)}
                    placeholder="e.g. Debugging React 19 State, DSA Mock Interview..."
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Specific Learning Goal / Error Description
                  </label>
                  <textarea
                    value={sessionGoal}
                    onChange={(e) => setSessionGoal(e.target.value)}
                    rows={2}
                    placeholder="Describe what you want to achieve or paste errors..."
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 resize-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    GitHub Repo / Code Sandbox Link (Optional)
                  </label>
                  <input
                    type="url"
                    value={githubUrl}
                    onChange={(e) => setGithubUrl(e.target.value)}
                    placeholder="https://github.com/..."
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  />
                </div>
              </div>

              {/* Price & Summary */}
              {selectedTutor && (
                <div className="bg-slate-50 border border-slate-200 p-3.5 rounded-xl space-y-2 text-xs">
                  <div className="flex justify-between text-slate-600">
                    <span>Duration:</span>
                    <span className="font-bold text-slate-900">60 Minutes</span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>Format:</span>
                    <span className="font-bold text-blue-700 capitalize">
                      {selectedSessionType === 'all' ? '1-on-1 Code Mentorship' : selectedSessionType.replace('-', ' ')}
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-sm font-bold text-slate-900 pt-2 border-t border-slate-200">
                    <span>Total Investment:</span>
                    <span className="text-blue-600 text-base">${selectedTutor.hourlyRate}.00</span>
                  </div>
                </div>
              )}

              {/* Book Button */}
              <button
                type="button"
                onClick={handleConfirmStudentBooking}
                disabled={!selectedTutor}
                className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-bold text-xs shadow-md transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <CalendarCheck className="w-4 h-4" />
                Confirm & Schedule Session
              </button>
            </div>
          </div>
        </div>
      )}

      {/* VIEW 2: MY SCHEDULED CLASSES (Both Student & Tutor) */}
      {activeSubTab === 'my-schedule' && (
        <div className="space-y-5">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                Your Upcoming & Past Sessions ({existingBookings.length})
              </h3>
              <p className="text-xs text-slate-500">
                Launch interactive live rooms, export to external calendars, or review session recordings.
              </p>
            </div>

            <button
              onClick={() => setActiveSubTab('book')}
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-xs cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Schedule New Class
            </button>
          </div>

          {existingBookings.length === 0 ? (
            <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 space-y-3">
              <CalendarIcon className="w-12 h-12 text-slate-300 mx-auto" />
              <h4 className="text-base font-bold text-slate-800">No scheduled sessions yet</h4>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                Schedule your first 1-on-1 mentorship session or group masterclass to accelerate your technical growth.
              </p>
              <button
                onClick={() => setActiveSubTab('book')}
                className="mt-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-xs cursor-pointer inline-flex items-center gap-2"
              >
                <CalendarPlus className="w-4 h-4" />
                Browse Available Tutors
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {existingBookings.map((session) => (
                <div
                  key={session.id}
                  className="bg-white border border-slate-200 p-5 rounded-2xl shadow-sm hover:shadow-md transition-shadow space-y-4 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <img
                          src={session.tutorAvatar}
                          alt={session.tutorName}
                          className="w-11 h-11 rounded-full object-cover border border-slate-200"
                        />
                        <div>
                          <span className="text-[10px] font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-100">
                            {session.sessionType || '1-on-1 Mentoring'}
                          </span>
                          <h4 className="text-sm font-bold text-slate-900 mt-1">
                            {session.topic}
                          </h4>
                          <p className="text-xs text-slate-500">
                            Instructor: <strong className="text-slate-800">{session.tutorName}</strong>
                          </p>
                        </div>
                      </div>

                      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 uppercase">
                        {session.status}
                      </span>
                    </div>

                    {session.notes && (
                      <p className="text-xs text-slate-600 bg-slate-50 p-2.5 rounded-xl border border-slate-100 leading-relaxed">
                        <strong className="text-slate-800">Agenda:</strong> {session.notes}
                      </p>
                    )}

                    <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600 pt-1">
                      <span className="flex items-center gap-1 font-semibold text-slate-800">
                        <CalendarIcon className="w-3.5 h-3.5 text-blue-600" />
                        {session.date}
                      </span>
                      <span className="flex items-center gap-1 font-semibold text-slate-800">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        {session.timeSlot}
                      </span>
                      <span className="text-slate-400">({session.durationMinutes} mins)</span>
                    </div>
                  </div>

                  {/* Action Bar */}
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2 pt-3 border-t border-slate-100">
                    {/* Calendar Export Links */}
                    <div className="flex items-center gap-2">
                      <a
                        href={generateGoogleCalendarUrl(session)}
                        target="_blank"
                        rel="noreferrer"
                        className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold flex items-center gap-1 transition-colors"
                        title="Add to Google Calendar"
                      >
                        <CalendarPlus className="w-3.5 h-3.5 text-blue-600" />
                        Google Cal
                      </a>

                      <button
                        onClick={() => handleDownloadICS(session)}
                        className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer"
                        title="Download iCal / Outlook (.ics)"
                      >
                        <Download className="w-3.5 h-3.5 text-slate-600" />
                        iCal / Outlook
                      </button>
                    </div>

                    <button
                      onClick={() => onLaunchLiveRoom(session)}
                      className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-xs transition-colors cursor-pointer"
                    >
                      <Video className="w-3.5 h-3.5" />
                      Enter Live Video Room
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* VIEW 3: TUTOR AVAILABILITY MATRIX (Tutor View) */}
      {activeSubTab === 'tutor-availability' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: Weekly Schedule Matrix (8 cols) */}
          <div className="lg:col-span-8 space-y-4">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-slate-100 pb-3">
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    Weekly Teaching Availability & Time Slots
                  </h3>
                  <p className="text-xs text-slate-500">
                    Students can only book sessions during your designated active working hours.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-600 font-semibold">Instant Booking:</span>
                  <button
                    type="button"
                    onClick={() => setInstantBookingEnabled(!instantBookingEnabled)}
                    className={`w-10 h-5 flex items-center rounded-full p-1 cursor-pointer transition-colors ${
                      instantBookingEnabled ? 'bg-emerald-600' : 'bg-slate-300'
                    }`}
                  >
                    <div
                      className={`bg-white w-3.5 h-3.5 rounded-full shadow-md transform transition-transform ${
                        instantBookingEnabled ? 'translate-x-5' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>
              </div>

              {/* Day by Day Slots Matrix */}
              <div className="space-y-3">
                {tutorWeeklySchedule.map((dayItem) => (
                  <div
                    key={dayItem.day}
                    className={`p-4 rounded-xl border transition-colors ${
                      dayItem.enabled
                        ? 'bg-slate-50/70 border-slate-200'
                        : 'bg-slate-100/50 border-slate-200/50 opacity-60'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4 mb-2">
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={dayItem.enabled}
                          onChange={() => handleToggleDay(dayItem.day)}
                          className="w-4 h-4 text-blue-600 rounded cursor-pointer"
                        />
                        <span className="text-xs font-bold text-slate-900 w-24">
                          {dayItem.day}
                        </span>
                      </div>

                      <span className="text-[11px] text-slate-500 font-medium">
                        {dayItem.enabled ? `${dayItem.slots.length} Active Slots` : 'Day Off'}
                      </span>
                    </div>

                    {dayItem.enabled && (
                      <div className="flex flex-wrap gap-2 pl-7 pt-1">
                        {dayItem.slots.map((slot) => (
                          <span
                            key={slot}
                            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-800 shadow-2xs"
                          >
                            <Clock className="w-3 h-3 text-blue-600" />
                            {slot}
                            <button
                              type="button"
                              onClick={() => handleRemoveSlot(dayItem.day, slot)}
                              className="text-slate-400 hover:text-red-600 ml-1 cursor-pointer font-bold"
                            >
                              ✕
                            </button>
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Quick Slot Adder & Buffer Settings (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Plus className="w-4 h-4 text-blue-600" />
                Add New Time Slot
              </h3>

              <div className="space-y-3">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Select Day
                  </label>
                  <select
                    value={selectedDayForNewSlot}
                    onChange={(e) => setSelectedDayForNewSlot(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-blue-500"
                  >
                    {tutorWeeklySchedule.map((d) => (
                      <option key={d.day} value={d.day}>
                        {d.day}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Time Window (e.g. 08:00 PM - 09:00 PM)
                  </label>
                  <input
                    type="text"
                    value={newSlotTime}
                    onChange={(e) => setNewSlotTime(e.target.value)}
                    placeholder="08:00 PM - 09:00 PM"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:bg-white focus:outline-none focus:border-blue-500"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => handleAddSlotToDay(selectedDayForNewSlot)}
                  className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-xs transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add Slot to {selectedDayForNewSlot}
                </button>
              </div>

              {/* Buffer & Booking Rules */}
              <div className="pt-3 border-t border-slate-100 space-y-3">
                <h4 className="text-xs font-bold text-slate-800">Booking Buffer Settings</h4>

                <div>
                  <label className="text-[11px] text-slate-600 block mb-1">
                    Buffer Time Between Classes:
                  </label>
                  <select
                    value={bufferTimeMinutes}
                    onChange={(e) => setBufferTimeMinutes(Number(e.target.value))}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900"
                  >
                    <option value={10}>10 Minutes</option>
                    <option value={15}>15 Minutes (Recommended)</option>
                    <option value={30}>30 Minutes</option>
                    <option value={45}>45 Minutes</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* VIEW 4: CREATE GROUP MASTERCLASS / WEBINAR (Tutor View) */}
      {activeSubTab === 'create-masterclass' && (
        <div className="max-w-2xl mx-auto bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-5">
          <div className="border-b border-slate-100 pb-3">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Layers className="w-5 h-5 text-purple-600" />
              Schedule a Live Group Masterclass
            </h3>
            <p className="text-xs text-slate-500">
              Host a cohort masterclass with live video broadcast, Q&A discussions, and live polls.
            </p>
          </div>

          <div className="space-y-4 text-xs">
            <div>
              <label className="font-bold text-slate-700 block mb-1">Masterclass Title</label>
              <input
                type="text"
                value={newMasterclassTitle}
                onChange={(e) => setNewMasterclassTitle(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-slate-900 focus:bg-white focus:border-purple-500 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Broadcast Date</label>
                <input
                  type="date"
                  value={newMasterclassDate}
                  onChange={(e) => setNewMasterclassDate(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Broadcast Time</label>
                <input
                  type="text"
                  value={newMasterclassTime}
                  onChange={(e) => setNewMasterclassTime(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Attendee Capacity</label>
                <input
                  type="number"
                  value={newMasterclassCapacity}
                  onChange={(e) => setNewMasterclassCapacity(Number(e.target.value))}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Ticket Price ($0 = Free for Star Members)</label>
                <input
                  type="number"
                  value={newMasterclassPrice}
                  onChange={(e) => setNewMasterclassPrice(Number(e.target.value))}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900"
                />
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                alert(`Masterclass "${newMasterclassTitle}" published to live calendar!`);
                setActiveSubTab('my-schedule');
              }}
              className="w-full py-3 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs shadow-md transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              Publish Masterclass to Live Class Schedule
            </button>
          </div>
        </div>
      )}

      {/* Booking Confirmation Dialog Modal */}
      {bookingConfirmedModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-slate-200 max-w-lg w-full p-6 sm:p-8 space-y-5 shadow-2xl animate-in fade-in zoom-in duration-200">
            <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="text-center space-y-1">
              <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                Class Scheduled Successfully!
              </h3>
              <p className="text-xs text-slate-600">
                Your session is confirmed on the Gainstars live schedule.
              </p>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Topic:</span>
                <span className="font-bold text-slate-900">{bookingConfirmedModal.topic}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Instructor:</span>
                <span className="font-bold text-slate-900">{bookingConfirmedModal.tutorName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Date & Time:</span>
                <span className="font-bold text-blue-700">
                  {bookingConfirmedModal.date} &bull; {bookingConfirmedModal.timeSlot}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Time Zone:</span>
                <span className="font-semibold text-slate-700">{bookingConfirmedModal.timeZone || selectedTimeZone}</span>
              </div>
            </div>

            {/* Quick Calendar Export buttons */}
            <div className="space-y-2">
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block text-center">
                Add to your Personal Calendar:
              </span>
              <div className="grid grid-cols-2 gap-2">
                <a
                  href={generateGoogleCalendarUrl(bookingConfirmedModal)}
                  target="_blank"
                  rel="noreferrer"
                  className="py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
                >
                  <CalendarPlus className="w-4 h-4 text-blue-600" />
                  Google Calendar
                </a>

                <button
                  type="button"
                  onClick={() => handleDownloadICS(bookingConfirmedModal)}
                  className="py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Download className="w-4 h-4 text-slate-600" />
                  iCal / Outlook
                </button>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  setBookingConfirmedModal(null);
                  setActiveSubTab('my-schedule');
                }}
                className="flex-1 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-colors cursor-pointer"
              >
                View My Schedule
              </button>
              <button
                type="button"
                onClick={() => {
                  const target = bookingConfirmedModal;
                  setBookingConfirmedModal(null);
                  onLaunchLiveRoom(target);
                }}
                className="flex-1 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer flex items-center justify-center gap-1.5"
              >
                <Video className="w-3.5 h-3.5" />
                Test Live Room
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
