import React, { useState } from 'react';
import {
  X,
  UserCheck,
  Send,
  Sparkles,
  Video,
  Github,
  Linkedin,
  DollarSign,
  Briefcase,
  GraduationCap,
  CheckCircle2,
  AlertCircle,
  Clock,
} from 'lucide-react';
import { api } from '../services/api';

interface TutorApplicationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplicationSubmitted: () => void;
}

const AVAILABLE_TECH_SKILLS = [
  'Mobile App Dev',
  'PHP & Laravel',
  'Git & DevOps',
  'Data Structures & Algorithms',
  'Python & AI',
  'React 19 & Next.js',
  'TypeScript',
  'Cloud & Kubernetes',
  'Cybersecurity',
  'Database Architecture',
];

export function TutorApplicationModal({
  isOpen,
  onClose,
  onApplicationSubmitted,
}: TutorApplicationModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [title, setTitle] = useState('Senior Software Engineer & Tech Mentor');
  const [bio, setBio] = useState('');
  const [hourlyRate, setHourlyRate] = useState(55);
  const [experienceYears, setExperienceYears] = useState(5);
  const [selectedSkills, setSelectedSkills] = useState<string[]>(['Full Stack Web', 'React']);
  const [demoVideoUrl, setDemoVideoUrl] = useState('');
  const [githubUrl, setGithubUrl] = useState('');
  const [linkedinUrl, setLinkedinUrl] = useState('');
  const [portfolioUrl, setPortfolioUrl] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const toggleSkill = (skill: string) => {
    if (selectedSkills.includes(skill)) {
      setSelectedSkills(selectedSkills.filter((s) => s !== skill));
    } else {
      setSelectedSkills([...selectedSkills, skill]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setIsSubmitting(true);

    try {
      await api.tutors.apply({
        name,
        email,
        title,
        bio,
        hourlyRate: Number(hourlyRate),
        skills: selectedSkills,
        experienceYears: Number(experienceYears),
        demoVideoUrl,
        githubUrl,
        linkedinUrl,
        portfolioUrl,
      });

      setIsSubmitting(false);
      setIsSuccess(true);
      onApplicationSubmitted();
    } catch (err: any) {
      console.error('Tutor application failed:', err);
      setIsSubmitting(false);
      setErrorMsg(err.message || 'Failed to submit application. Please try again.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden my-auto animate-in fade-in zoom-in duration-200">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-slate-900 text-white border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-500 flex items-center justify-center text-slate-950 font-bold shadow-md">
              👨‍🏫
            </div>
            <div>
              <h2 className="text-base font-bold flex items-center gap-2">
                Apply to Become a Gainstars Mentor
              </h2>
              <p className="text-xs text-slate-400">
                85% tutor earnings split • Admin verification process
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {isSuccess ? (
          <div className="p-8 text-center space-y-5">
            <div className="w-16 h-16 rounded-full bg-emerald-100 border-2 border-emerald-500 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-black text-slate-900">
                Application Submitted for Admin Review!
              </h3>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                Thank you, <b>{name}</b>. Your application has been logged to the Gainstars Admin Approval Queue. You will receive email verification once our review board confirms your credentials.
              </p>
            </div>

            <div className="p-4 bg-amber-50 rounded-xl border border-amber-200 text-left text-xs space-y-2">
              <div className="flex items-center gap-2 font-bold text-amber-900">
                <Clock className="w-4 h-4 text-amber-600" />
                What happens next?
              </div>
              <ul className="list-disc pl-5 text-amber-800 space-y-1">
                <li>Gainstars Admin Board reviews your sample teaching video & GitHub projects.</li>
                <li>Your profile is verified and marked <b>Approved</b> in the public directory.</li>
                <li>You can set custom calendar slots and start earning 85% of each session rate.</li>
              </ul>
            </div>

            <button
              onClick={onClose}
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-xl cursor-pointer shadow-md transition-colors"
            >
              Back to Catalog
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
            {errorMsg && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-red-500 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Alex Henderson"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  placeholder="alex.henderson@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Professional Title / Headline *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Senior Backend Architect | Ex-Microsoft"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Proposed Hourly Rate ($ USD) *
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-2 text-xs font-bold text-slate-400">$</span>
                  <input
                    type="number"
                    min={20}
                    max={300}
                    required
                    value={hourlyRate}
                    onChange={(e) => setHourlyRate(Number(e.target.value))}
                    className="w-full pl-7 pr-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden font-bold text-slate-900"
                  />
                </div>
                <span className="text-[10px] text-slate-500">You take home 85% ($ {(hourlyRate * 0.85).toFixed(2)}/hr)</span>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Years of Experience *
                </label>
                <input
                  type="number"
                  min={1}
                  max={40}
                  required
                  value={experienceYears}
                  onChange={(e) => setExperienceYears(Number(e.target.value))}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden font-bold text-slate-900"
                />
              </div>
            </div>

            {/* Skills selection */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Core Subjects & Skills to Teach (Select all that apply)
              </label>
              <div className="flex flex-wrap gap-1.5">
                {AVAILABLE_TECH_SKILLS.map((skill) => {
                  const active = selectedSkills.includes(skill);
                  return (
                    <button
                      type="button"
                      key={skill}
                      onClick={() => toggleSkill(skill)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer border ${
                        active
                          ? 'bg-blue-600 text-white border-blue-600 font-bold'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      {active ? '✓ ' : '+ '}{skill}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Teaching Bio */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Teaching Bio & Mentorship Philosophy *
              </label>
              <textarea
                required
                rows={3}
                placeholder="Explain your approach to helping students solve real-world problems and master software engineering..."
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
              />
            </div>

            {/* Credential Links */}
            <div className="space-y-2 pt-1 border-t border-slate-100">
              <label className="block text-xs font-bold text-slate-700">
                Verification Links & Sample Teaching Video
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div className="relative">
                  <Video className="w-3.5 h-3.5 text-red-500 absolute left-3 top-2.5" />
                  <input
                    type="url"
                    placeholder="YouTube / Loom Demo Video URL"
                    value={demoVideoUrl}
                    onChange={(e) => setDemoVideoUrl(e.target.value)}
                    className="w-full pl-8 pr-2 py-1.5 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                  />
                </div>
                <div className="relative">
                  <Github className="w-3.5 h-3.5 text-slate-800 absolute left-3 top-2.5" />
                  <input
                    type="url"
                    placeholder="GitHub Profile URL"
                    value={githubUrl}
                    onChange={(e) => setGithubUrl(e.target.value)}
                    className="w-full pl-8 pr-2 py-1.5 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                  />
                </div>
                <div className="relative">
                  <Linkedin className="w-3.5 h-3.5 text-blue-600 absolute left-3 top-2.5" />
                  <input
                    type="url"
                    placeholder="LinkedIn Profile URL"
                    value={linkedinUrl}
                    onChange={(e) => setLinkedinUrl(e.target.value)}
                    className="w-full pl-8 pr-2 py-1.5 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                  />
                </div>
                <div className="relative">
                  <GraduationCap className="w-3.5 h-3.5 text-emerald-600 absolute left-3 top-2.5" />
                  <input
                    type="url"
                    placeholder="Portfolio / Resume URL"
                    value={portfolioUrl}
                    onChange={(e) => setPortfolioUrl(e.target.value)}
                    className="w-full pl-8 pr-2 py-1.5 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-bold text-sm rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer mt-2"
            >
              {isSubmitting ? (
                <span>Submitting to Admin Queue...</span>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  Submit Application for Admin Approval
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
