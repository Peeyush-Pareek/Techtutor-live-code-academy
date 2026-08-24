import React, { useState } from 'react';
import {
  Award,
  CheckCircle2,
  Download,
  Share2,
  X,
  Sparkles,
  ExternalLink,
  ShieldCheck,
  Calendar,
  User,
  Star,
  Printer,
  Copy,
  Check
} from 'lucide-react';
import { CourseCompletionBadge } from '../types';
import { GainstarsLogo } from './GainstarsLogo';

interface CertificateModalProps {
  badge: CourseCompletionBadge | null;
  studentName: string;
  studentId: string;
  isOpen: boolean;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({
  badge,
  studentName,
  studentId,
  isOpen,
  onClose,
}) => {
  const [isCopied, setIsCopied] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  if (!isOpen || !badge) return null;

  const handleCopyLink = () => {
    const link = `https://gainstars.in/verify/${badge.credentialId}`;
    navigator.clipboard.writeText(link);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2500);
  };

  const handlePrint = () => {
    setDownloadSuccess(true);
    setTimeout(() => {
      window.print();
      setDownloadSuccess(false);
    }, 300);
  };

  return (
    <div
      id="certificate-modal-overlay"
      className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
    >
      <div className="bg-white rounded-3xl max-w-3xl w-full shadow-2xl border border-slate-200 overflow-hidden my-8 animate-in fade-in zoom-in-95 duration-200">
        {/* Modal Top Bar */}
        <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-amber-400">
                Gainstars Verified Credential
              </div>
              <div className="text-sm font-semibold text-slate-200">
                Certificate of Course Completion
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-200 flex items-center gap-1.5 transition-colors cursor-pointer"
              title="Print / Save PDF"
            >
              <Printer className="w-3.5 h-3.5 text-slate-400" />
              <span className="hidden sm:inline">Print / PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Certificate Canvas */}
        <div className="p-6 sm:p-10 bg-gradient-to-b from-amber-50/40 via-white to-slate-50">
          {/* Certificate Ornamental Border */}
          <div className="border-4 border-double border-amber-300/80 rounded-2xl p-6 sm:p-8 bg-white relative shadow-sm">
            {/* Corner Decorative Stars */}
            <div className="absolute top-3 left-3 text-amber-400">
              <Star className="w-5 h-5 fill-current" />
            </div>
            <div className="absolute top-3 right-3 text-amber-400">
              <Star className="w-5 h-5 fill-current" />
            </div>
            <div className="absolute bottom-3 left-3 text-amber-400">
              <Star className="w-5 h-5 fill-current" />
            </div>
            <div className="absolute bottom-3 right-3 text-amber-400">
              <Star className="w-5 h-5 fill-current" />
            </div>

            {/* Header / Brand */}
            <div className="text-center space-y-2">
              <div className="flex justify-center mb-1">
                <GainstarsLogo size="md" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 tracking-wide">
                Certificate of Achievement
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 italic">
                This is proudly presented to certify that
              </p>
            </div>

            {/* Student Name */}
            <div className="my-6 text-center">
              <div className="text-2xl sm:text-4xl font-serif font-bold text-blue-700 border-b-2 border-slate-200 pb-2 inline-block px-8">
                {studentName}
              </div>
              <div className="text-xs text-slate-400 font-mono mt-1">
                Student ID: {studentId}
              </div>
            </div>

            {/* Completion Description */}
            <div className="text-center max-w-xl mx-auto space-y-3">
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                has successfully completed all modules, hands-on coding exercises, and final assessments for the specialized program:
              </p>
              <h3 className="text-base sm:text-xl font-bold text-slate-900">
                {badge.courseTitle}
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed max-w-lg mx-auto">
                {badge.description}
              </p>
            </div>

            {/* Badges & Verified Skills */}
            <div className="my-6 p-4 rounded-xl bg-slate-50 border border-slate-100 flex flex-wrap items-center justify-center gap-2">
              <div className="text-xs font-bold text-slate-600 flex items-center gap-1 mr-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                Mastered Skills:
              </div>
              {badge.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-2.5 py-1 rounded-md bg-white border border-slate-200 text-xs font-semibold text-slate-700 shadow-2xs"
                >
                  {skill}
                </span>
              ))}
            </div>

            {/* Footer / Signatures & Seal */}
            <div className="mt-8 pt-6 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-6 items-center text-center">
              {/* Issue Date & ID */}
              <div className="text-left space-y-1">
                <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                  Date Issued
                </div>
                <div className="text-xs font-bold text-slate-800">
                  {badge.issuedAt}
                </div>
                <div className="text-[10px] text-slate-400 font-mono">
                  Grade: {badge.grade}
                </div>
              </div>

              {/* Gold Honor Seal */}
              <div className="flex flex-col items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 p-1 shadow-md flex items-center justify-center">
                  <div className="w-full h-full rounded-full border-2 border-dashed border-amber-100 flex flex-col items-center justify-center text-white text-[9px] font-bold text-center leading-tight">
                    <Star className="w-4 h-4 fill-current text-white mb-0.5" />
                    <span>GAINSTARS</span>
                    <span className="text-[8px] opacity-90">VERIFIED</span>
                  </div>
                </div>
              </div>

              {/* Instructor Signature */}
              <div className="text-right space-y-1">
                <div className="font-serif italic text-lg font-bold text-blue-900">
                  {badge.instructorName}
                </div>
                <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                  Lead Instructor &bull; Gainstars
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Verification Link & Share Actions */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span className="font-semibold text-slate-700">Credential ID:</span>
            <code className="bg-slate-200 text-slate-800 px-2 py-0.5 rounded font-mono text-[11px]">
              {badge.credentialId}
            </code>
          </div>

          <div className="flex items-center gap-2.5 w-full sm:w-auto">
            <button
              onClick={handleCopyLink}
              className="flex-1 sm:flex-initial px-4 py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 text-xs font-semibold flex items-center justify-center gap-1.5 shadow-2xs transition-colors cursor-pointer"
            >
              {isCopied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-700">Link Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-slate-500" />
                  <span>Copy Verify Link</span>
                </>
              )}
            </button>

            <button
              onClick={handlePrint}
              className="flex-1 sm:flex-initial px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold flex items-center justify-center gap-1.5 shadow-sm transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              Download Certificate
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
