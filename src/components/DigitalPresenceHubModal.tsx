import React, { useState } from 'react';
import {
  X,
  Share2,
  Youtube,
  Globe,
  Copy,
  Check,
  ExternalLink,
  MessageSquare,
  Sparkles,
  Code2,
  Linkedin,
  Twitter,
  Send,
  Award,
  Users,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';
import { Course, Lesson } from '../types';
import { PEEYUSH_YOUTUBE_CHANNEL } from '../data/mockData';

interface DigitalPresenceHubModalProps {
  course?: Course | null;
  activeLesson?: Lesson | null;
  onClose: () => void;
  studentName?: string;
}

export const DigitalPresenceHubModal: React.FC<DigitalPresenceHubModalProps> = ({
  course,
  activeLesson,
  onClose,
  studentName = 'Alex Rivera',
}) => {
  const [activeTab, setActiveTab] = useState<'social' | 'youtube' | 'embed' | 'seo'>('social');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const courseTitle = course?.title || 'Mobile Application Development Masterclass';
  const lessonTitle = activeLesson?.title || 'Mobile App Fundamentals & Cross-Platform Architecture';
  const courseUrl = `https://gainstars.in/courses/${course?.id || 'mobile-app'}`;

  const shareText = `🚀 I am learning "${lessonTitle}" on VidyaMarg TechStudio (by @gainstars, led by Peeyush Pareek). Interactive code sandboxes, live annotations & verified certifications! Check it out: ${courseUrl}`;

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleShareTwitter = () => {
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
      shareText
    )}`;
    window.open(url, '_blank');
  };

  const handleShareLinkedIn = () => {
    const url = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
      courseUrl
    )}`;
    window.open(url, '_blank');
  };

  const handleShareWhatsApp = () => {
    const url = `https://api.whatsapp.com/send?text=${encodeURIComponent(
      shareText
    )}`;
    window.open(url, '_blank');
  };

  const embedCode = `<iframe 
  src="https://gainstars.in/embed/player/${course?.id || 'course-mobile-app'}" 
  width="100%" 
  height="450" 
  frameborder="0" 
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
  allowfullscreen
></iframe>`;

  const markdownBadge = `[![VidyaMarg Masterclass](https://img.shields.io/badge/VidyaMarg-Masterclass-amber?style=for-the-badge&logo=youtube)](${courseUrl})`;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 text-white">
        {/* Modal Header */}
        <div className="px-6 py-4 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-blue-500/20 border border-blue-500/40 flex items-center justify-center text-blue-400">
              <Globe className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] bg-blue-500/20 text-blue-300 font-extrabold px-2 py-0.5 rounded border border-blue-500/40 uppercase">
                  Brand & Digital Presence
                </span>
                <span className="text-xs text-amber-400 font-semibold hidden sm:inline">
                  gainstars.in &bull; @peeyushpareek6351
                </span>
              </div>
              <h3 className="text-base font-bold text-white font-serif mt-0.5">
                Digital Presence, Community & Embed Studio
              </h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="grid grid-cols-4 border-b border-slate-800 bg-slate-950/60 p-1.5 gap-1 text-xs font-semibold">
          <button
            onClick={() => setActiveTab('social')}
            className={`py-2 px-2.5 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
              activeTab === 'social'
                ? 'bg-blue-600 text-white font-bold shadow-md'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <Share2 className="w-3.5 h-3.5" />
            <span className="truncate">Social Share</span>
          </button>

          <button
            onClick={() => setActiveTab('youtube')}
            className={`py-2 px-2.5 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
              activeTab === 'youtube'
                ? 'bg-red-600 text-white font-bold shadow-md'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <Youtube className="w-3.5 h-3.5" />
            <span className="truncate">YouTube Hub</span>
          </button>

          <button
            onClick={() => setActiveTab('embed')}
            className={`py-2 px-2.5 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
              activeTab === 'embed'
                ? 'bg-amber-500 text-slate-950 font-bold shadow-md'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <Code2 className="w-3.5 h-3.5" />
            <span className="truncate">Embed Widget</span>
          </button>

          <button
            onClick={() => setActiveTab('seo')}
            className={`py-2 px-2.5 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
              activeTab === 'seo'
                ? 'bg-emerald-600 text-white font-bold shadow-md'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <Globe className="w-3.5 h-3.5" />
            <span className="truncate">SEO Preview</span>
          </button>
        </div>

        {/* Tab Body */}
        <div className="p-5 sm:p-6 space-y-4 max-h-[75vh] overflow-y-auto">
          {/* 1. Social Sharing */}
          {activeTab === 'social' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-300">
                    Pre-Formatted High Impact Social Post
                  </span>
                  <button
                    onClick={() => handleCopy(shareText, 'shareText')}
                    className="text-xs text-amber-400 hover:text-amber-300 flex items-center gap-1 cursor-pointer"
                  >
                    {copiedKey === 'shareText' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-400 font-bold">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Post</span>
                      </>
                    )}
                  </button>
                </div>
                <div className="p-3 bg-slate-900 rounded-xl text-xs text-slate-300 border border-slate-800 leading-relaxed font-sans">
                  {shareText}
                </div>
              </div>

              {/* Social Channels Quick Buttons */}
              <div className="grid grid-cols-3 gap-2.5">
                <button
                  onClick={handleShareLinkedIn}
                  className="py-3 px-3 rounded-xl bg-[#0A66C2] hover:bg-[#084e96] text-white text-xs font-bold flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
                >
                  <Share2 className="w-4 h-4" />
                  <span>LinkedIn</span>
                </button>

                <button
                  onClick={handleShareTwitter}
                  className="py-3 px-3 rounded-xl bg-black hover:bg-slate-900 text-white text-xs font-bold flex items-center justify-center gap-2 border border-slate-700 shadow-md transition-all cursor-pointer"
                >
                  <span className="font-extrabold text-sm">𝕏</span>
                  <span>Twitter / X</span>
                </button>

                <button
                  onClick={handleShareWhatsApp}
                  className="py-3 px-3 rounded-xl bg-[#25D366] hover:bg-[#20b858] text-slate-950 text-xs font-bold flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>WhatsApp</span>
                </button>
              </div>

              {/* Verified Scholar Badge Preview */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-blue-950/40 via-slate-900 to-amber-950/30 border border-slate-800 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0 border border-amber-500/30">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-white">
                      Verified Scholar Badge for {studentName}
                    </h5>
                    <p className="text-[11px] text-slate-400">
                      Include your verified credential hash on LinkedIn certificates.
                    </p>
                  </div>
                </div>
                <span className="text-[10px] font-mono text-amber-300 bg-slate-900 px-2 py-1 rounded border border-slate-700">
                  ID: GS-2026-981
                </span>
              </div>
            </div>
          )}

          {/* 2. YouTube Community Hub */}
          {activeTab === 'youtube' && (
            <div className="space-y-4">
              <div className="p-5 rounded-2xl bg-gradient-to-br from-red-950/40 via-slate-950 to-slate-900 border border-red-500/30 space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-red-600 text-white flex items-center justify-center shadow-lg shrink-0">
                      <Youtube className="w-7 h-7 fill-current" />
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-white font-serif">
                        Peeyush Pareek (@peeyushpareek6351)
                      </h4>
                      <p className="text-xs text-slate-400">
                        Lead Instructor & Full-Stack Architect &bull; Gainstars.in
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-mono font-bold text-red-400 bg-red-500/10 px-2.5 py-1 rounded-full border border-red-500/30">
                    145K+ Subs
                  </span>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">
                  Join thousands of developers leveling up their mobile app engineering, PHP backend mastery, Data Structures & Algorithms, and Git systems architecture.
                </p>

                <div className="flex flex-wrap items-center gap-2 pt-2">
                  <a
                    href={PEEYUSH_YOUTUBE_CHANNEL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold flex items-center gap-2 shadow-md transition-all cursor-pointer"
                  >
                    <Youtube className="w-4 h-4 fill-current" />
                    <span>Subscribe on YouTube</span>
                  </a>

                  <a
                    href="https://gainstars.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold flex items-center gap-2 border border-slate-700 transition-colors"
                  >
                    <Globe className="w-4 h-4 text-blue-400" />
                    <span>Official Portal (gainstars.in)</span>
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                  <div className="text-xs font-bold text-slate-300">
                    Active Playlists
                  </div>
                  <div className="text-base font-bold text-amber-400">
                    12 Master Series
                  </div>
                  <div className="text-[11px] text-slate-400">Mobile, DSA, PHP, Cloud</div>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                  <div className="text-xs font-bold text-slate-300">
                    Community Code Reviews
                  </div>
                  <div className="text-base font-bold text-emerald-400">
                    Every Saturday
                  </div>
                  <div className="text-[11px] text-slate-400">Live YouTube Streams</div>
                </div>
              </div>
            </div>
          )}

          {/* 3. Embed Widget Generator */}
          {activeTab === 'embed' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-300">
                    HTML Responsive &lt;iframe&gt; Embed Code
                  </span>
                  <button
                    onClick={() => handleCopy(embedCode, 'iframe')}
                    className="text-xs text-amber-400 hover:text-amber-300 flex items-center gap-1 cursor-pointer"
                  >
                    {copiedKey === 'iframe' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-400 font-bold">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Code</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="p-3 bg-slate-900 rounded-xl text-[11px] text-emerald-300 font-mono overflow-x-auto border border-slate-800">
                  {embedCode}
                </pre>
                <p className="text-[11px] text-slate-400">
                  Embed this interactive course player on personal tech blogs, Hashnode, Dev.to, or portfolios.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-300">
                    Markdown README Badge
                  </span>
                  <button
                    onClick={() => handleCopy(markdownBadge, 'md')}
                    className="text-xs text-amber-400 hover:text-amber-300 flex items-center gap-1 cursor-pointer"
                  >
                    {copiedKey === 'md' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-400 font-bold">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Badge</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="p-3 bg-slate-900 rounded-xl text-[11px] text-blue-300 font-mono overflow-x-auto border border-slate-800">
                  {markdownBadge}
                </pre>
              </div>
            </div>
          )}

          {/* 4. SEO & OpenGraph Preview */}
          {activeTab === 'seo' && (
            <div className="space-y-4">
              {/* Google Search Result Preview */}
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
                <span className="text-[10px] uppercase font-mono text-slate-400 font-bold">
                  Google Search Snippet Preview
                </span>
                <div className="p-3.5 bg-slate-900 rounded-xl border border-slate-800 space-y-1">
                  <div className="text-[11px] text-slate-400 flex items-center gap-1 font-mono">
                    <span>https://gainstars.in</span>
                    <span>&rsaquo;</span>
                    <span>courses</span>
                    <span>&rsaquo;</span>
                    <span className="text-slate-300">{course?.id || 'mobile-app'}</span>
                  </div>
                  <h4 className="text-sm font-bold text-blue-400 hover:underline cursor-pointer">
                    {courseTitle} | VidyaMarg TechStudio
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Master full-stack and mobile app development with Peeyush Pareek. 4K YouTube masterclasses, live annotations, interactive code sandboxes, and verified certificates.
                  </p>
                </div>
              </div>

              {/* Social Card Preview */}
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
                <span className="text-[10px] uppercase font-mono text-slate-400 font-bold">
                  LinkedIn & Twitter OpenGraph Card
                </span>
                <div className="rounded-2xl overflow-hidden border border-slate-800 bg-slate-900">
                  <div className="aspect-[1.91/1] w-full bg-slate-950 relative overflow-hidden">
                    <img
                      src={
                        course?.thumbnail ||
                        'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&auto=format&fit=crop&q=80'
                      }
                      alt={courseTitle}
                      className="w-full h-full object-cover opacity-80"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent p-4 flex flex-col justify-end">
                      <span className="text-[10px] font-bold uppercase bg-amber-500 text-slate-950 px-2 py-0.5 rounded w-fit mb-1">
                        Gainstars TechStudio
                      </span>
                      <h4 className="text-sm font-bold text-white font-serif">
                        {courseTitle}
                      </h4>
                    </div>
                  </div>
                  <div className="p-3 bg-slate-900 border-t border-slate-800">
                    <div className="text-[10px] uppercase text-slate-400 font-mono">
                      gainstars.in
                    </div>
                    <div className="text-xs font-bold text-white truncate">
                      {lessonTitle}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
