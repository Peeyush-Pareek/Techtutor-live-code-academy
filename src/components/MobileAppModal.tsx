import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Smartphone,
  Download,
  Share2,
  CheckCircle2,
  Sparkles,
  QrCode,
  Globe,
  Layers,
  ShieldCheck,
  Zap,
  Terminal,
  Play,
  Copy,
  Check,
  UploadCloud,
  Rocket,
  Info,
  X,
  ExternalLink,
  Cpu,
} from 'lucide-react';

interface MobileAppModalProps {
  isOpen: boolean;
  onClose: () => void;
  isAdmin?: boolean;
  onOpenSimulator?: () => void;
}

export const MobileAppModal: React.FC<MobileAppModalProps> = ({
  isOpen,
  onClose,
  isAdmin = false,
  onOpenSimulator,
}) => {
  const [activeTab, setActiveTab] = useState<'download' | 'pwa' | 'preview' | 'admin_publish'>('download');
  const [copiedLink, setCopiedLink] = useState(false);
  const [isBuildingApk, setIsBuildingApk] = useState(false);
  const [buildLogs, setBuildLogs] = useState<string[]>([]);
  const [buildSuccess, setBuildSuccess] = useState(false);
  const [publishPlatform, setPublishPlatform] = useState<'playstore' | 'appstore'>('playstore');

  if (!isOpen) return null;

  const handleCopyLink = () => {
    navigator.clipboard.writeText('https://gainstars.in/app/download');
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 3000);
  };

  const handleSimulateBuild = () => {
    setIsBuildingApk(true);
    setBuildSuccess(false);
    setBuildLogs([
      '🚀 Initializing Gainstars React Native & Kotlin build pipeline...',
      '📦 Bundling JS bundle with Hermes bytecode engine (0 errors)...',
      '🔐 Signing APK with Gainstars Production Keystore (SHA-256: 9A:8F:7C:E2)...',
      '🛡️ Running Android ProGuard code shrinking & security obfuscation...',
      '📱 Compiling Android App Bundle (AAB) & Universal APK for Target SDK 34...',
    ]);

    setTimeout(() => {
      setBuildLogs((prev) => [
        ...prev,
        '✨ Build complete! Output: Gainstars-TechStudio-v2.4.0.apk (28.4 MB)',
        '🚀 Auto-synced to Play Store Beta Channel & AWS CloudFront CDN.',
      ]);
      setIsBuildingApk(false);
      setBuildSuccess(true);
    }, 2400);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
        className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-4xl shadow-2xl overflow-hidden my-8"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 bg-gradient-to-r from-blue-900/40 via-purple-900/30 to-slate-900 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
              <Smartphone className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-white">Gainstars Mobile App Hub</h2>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-300 font-semibold border border-blue-500/30 flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-amber-400" />
                  v2.4.0 Live
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Download for Android & iOS, install the instant Progressive App, or manage store releases.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              id="close-mobile-app-modal-btn"
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-1 px-6 pt-3 border-b border-slate-800 bg-slate-950/40 text-xs font-semibold">
          <button
            id="tab-download-apk"
            onClick={() => setActiveTab('download')}
            className={`px-4 py-2.5 border-b-2 transition-all flex items-center gap-2 ${
              activeTab === 'download'
                ? 'border-blue-500 text-blue-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Download className="w-4 h-4" />
            Download App (Android & iOS)
          </button>
          <button
            id="tab-pwa-install"
            onClick={() => setActiveTab('pwa')}
            className={`px-4 py-2.5 border-b-2 transition-all flex items-center gap-2 ${
              activeTab === 'pwa'
                ? 'border-blue-500 text-blue-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Globe className="w-4 h-4" />
            1-Click Web App (PWA)
          </button>
          <button
            id="tab-preview-app"
            onClick={() => setActiveTab('preview')}
            className={`px-4 py-2.5 border-b-2 transition-all flex items-center gap-2 ${
              activeTab === 'preview'
                ? 'border-blue-500 text-blue-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Smartphone className="w-4 h-4" />
            Interactive Mobile Preview
          </button>
          <button
            id="tab-admin-publish"
            onClick={() => setActiveTab('admin_publish')}
            className={`px-4 py-2.5 border-b-2 transition-all flex items-center gap-2 ${
              activeTab === 'admin_publish'
                ? 'border-blue-500 text-blue-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Rocket className="w-4 h-4" />
            Publishing & Store Deploy
          </button>
        </div>

        {/* Tab Content */}
        <div className="p-6">
          <AnimatePresence mode="wait">
            {activeTab === 'download' && (
              <motion.div
                key="download"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {/* Android Package Card */}
                  <div className="p-5 rounded-2xl bg-slate-800/50 border border-slate-700/80 hover:border-blue-500/50 transition-all flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 text-xl font-bold">
                          🤖
                        </div>
                        <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold text-[11px] border border-emerald-500/30">
                          Google Play Ready
                        </span>
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-white">Android Application (.APK / .AAB)</h3>
                        <p className="text-xs text-slate-400 mt-1">
                          Full offline video cache, native code playground, and push notifications for live tutor classes.
                        </p>
                      </div>

                      <div className="space-y-1 text-xs text-slate-300 bg-slate-900/60 p-3 rounded-xl border border-slate-800">
                        <div className="flex justify-between">
                          <span className="text-slate-400">Package Name:</span>
                          <span className="font-mono text-blue-400 text-[11px]">in.gainstars.techstudio</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">Target SDK:</span>
                          <span className="font-semibold text-white">Android 14+ (API 34)</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">Size / Build:</span>
                          <span className="font-semibold text-white">28.4 MB (v2.4.0 Stable)</span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 mt-2 border-t border-slate-700/60 space-y-2">
                      <a
                        id="download-android-apk-btn"
                        href="#download-apk"
                        onClick={(e) => {
                          e.preventDefault();
                          alert('Starting download for Gainstars-TechStudio-v2.4.0.apk (28.4 MB)...');
                        }}
                        className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-emerald-600/20 flex items-center justify-center gap-2 transition-all"
                      >
                        <Download className="w-4 h-4" />
                        Download Android APK (Direct)
                      </a>
                      <p className="text-[10px] text-center text-slate-400">
                        Compatible with all Android phones & tablets running Android 8.0 or newer.
                      </p>
                    </div>
                  </div>

                  {/* iOS Package Card */}
                  <div className="p-5 rounded-2xl bg-slate-800/50 border border-slate-700/80 hover:border-blue-500/50 transition-all flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="w-10 h-10 rounded-xl bg-blue-500/20 border border-blue-500/30 flex items-center justify-center text-blue-400 text-xl font-bold">
                          🍎
                        </div>
                        <span className="px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-300 font-bold text-[11px] border border-blue-500/30">
                          Apple TestFlight Beta
                        </span>
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-white">Apple iOS App (iPhone & iPad)</h3>
                        <p className="text-xs text-slate-400 mt-1">
                          Native Swift UI rendering, Apple Pencil code notes, and synchronized calendar alerts.
                        </p>
                      </div>

                      <div className="space-y-1 text-xs text-slate-300 bg-slate-900/60 p-3 rounded-xl border border-slate-800">
                        <div className="flex justify-between">
                          <span className="text-slate-400">Bundle ID:</span>
                          <span className="font-mono text-blue-400 text-[11px]">in.gainstars.ios</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">Minimum iOS:</span>
                          <span className="font-semibold text-white">iOS 16.0 or iPadOS 16+</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">Distribution:</span>
                          <span className="font-semibold text-white">App Store & TestFlight</span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 mt-2 border-t border-slate-700/60 space-y-2">
                      <a
                        id="open-testflight-btn"
                        href="https://testflight.apple.com"
                        target="_blank"
                        rel="noreferrer"
                        className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-blue-600/20 flex items-center justify-center gap-2 transition-all"
                      >
                        <ExternalLink className="w-4 h-4" />
                        Join Apple TestFlight Beta
                      </a>
                      <p className="text-[10px] text-center text-slate-400">
                        Instant invite link for beta testers with automatic updates.
                      </p>
                    </div>
                  </div>
                </div>

                {/* QR Code & Share Link */}
                <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-white rounded-lg shrink-0">
                      <QrCode className="w-8 h-8 text-slate-900" />
                    </div>
                    <div>
                      <div className="font-semibold text-white">Scan to Install on Mobile</div>
                      <div className="text-slate-400 text-[11px]">
                        Point your camera at this QR code to launch the install portal directly on your phone.
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 w-full sm:w-auto">
                    <button
                      id="copy-mobile-link-btn"
                      onClick={handleCopyLink}
                      className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg font-semibold flex items-center gap-1.5 transition-colors text-xs"
                    >
                      {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedLink ? 'Link Copied!' : 'Copy Mobile Link'}</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'pwa' && (
              <motion.div
                key="pwa"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-5"
              >
                <div className="p-5 rounded-2xl bg-gradient-to-r from-blue-950/60 to-slate-900 border border-blue-500/30 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-400">
                    <Sparkles className="w-4 h-4 text-amber-400" />
                    Zero Install Friction • Progressive Web App
                  </div>
                  <h3 className="text-lg font-bold text-white">Add Gainstars Instantly to Your Home Screen</h3>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Gainstars is configured with high-performance Service Workers and Web App Manifest. You can install it on any smartphone without visiting the App Store!
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  {/* Android Chrome Instructions */}
                  <div className="p-4 rounded-xl bg-slate-800/60 border border-slate-700/80 space-y-2.5">
                    <div className="font-bold text-white flex items-center gap-2">
                      <span>🤖 Android (Chrome Browser)</span>
                    </div>
                    <ol className="space-y-2 text-slate-300 list-decimal list-inside text-[11px]">
                      <li>Open <code className="text-blue-400">gainstars.in</code> in Google Chrome.</li>
                      <li>Tap the three dots <strong>(⋮)</strong> in the top-right corner.</li>
                      <li>Select <strong>"Add to Home screen"</strong> or <strong>"Install app"</strong>.</li>
                      <li>Gainstars will launch as a standalone, fullscreen native application.</li>
                    </ol>
                  </div>

                  {/* iOS Safari Instructions */}
                  <div className="p-4 rounded-xl bg-slate-800/60 border border-slate-700/80 space-y-2.5">
                    <div className="font-bold text-white flex items-center gap-2">
                      <span>🍎 iOS (Safari Browser)</span>
                    </div>
                    <ol className="space-y-2 text-slate-300 list-decimal list-inside text-[11px]">
                      <li>Open <code className="text-blue-400">gainstars.in</code> in Apple Safari.</li>
                      <li>Tap the <strong>Share</strong> button at the bottom of the screen.</li>
                      <li>Scroll down and tap <strong>"Add to Home Screen"</strong>.</li>
                      <li>Tap <strong>Add</strong> in the top-right to place the Gainstars icon on your dock.</li>
                    </ol>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/30 flex items-center gap-3 text-xs text-emerald-200">
                  <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span>PWA benefits: Automatic background updates, 0 MB download size, fast offline code caching, and seamless cross-device synchronization.</span>
                </div>
              </motion.div>
            )}

            {activeTab === 'preview' && (
              <motion.div
                key="preview"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex flex-col items-center justify-center space-y-4"
              >
                {/* Full Simulator CTA */}
                {onOpenSimulator && (
                  <div className="w-full p-4 rounded-2xl bg-gradient-to-r from-blue-900/60 via-indigo-900/60 to-purple-900/60 border border-blue-400/40 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-blue-500/20 border border-blue-400/30 flex items-center justify-center text-blue-400">
                        <Smartphone className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-white">Full Mobile App Simulator &amp; Testing Lab</h4>
                        <p className="text-[11px] text-slate-300">
                          Test iPhone 15 Pro, Galaxy S24, push notifications, offline caching &amp; mobile code studio.
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        onClose();
                        onOpenSimulator();
                      }}
                      className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl shadow-lg flex items-center gap-1.5 shrink-0 transition-all cursor-pointer"
                    >
                      <Rocket className="w-4 h-4" />
                      <span>Launch Simulator Lab</span>
                    </button>
                  </div>
                )}

                {/* Simulated Phone Shell */}
                <div className="w-72 h-[480px] bg-slate-950 rounded-[40px] border-4 border-slate-700 shadow-2xl overflow-hidden flex flex-col relative">
                  {/* Phone Notch */}
                  <div className="w-32 h-4 bg-slate-800 rounded-b-xl mx-auto z-20 flex items-center justify-center">
                    <div className="w-3 h-3 rounded-full bg-slate-900" />
                  </div>

                  {/* Mobile Screen Header */}
                  <div className="px-4 py-3 bg-blue-900/40 border-b border-slate-800 flex items-center justify-between text-xs font-bold text-white">
                    <div className="flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                      <span>Gainstars Mobile</span>
                    </div>
                    <span className="text-[10px] text-emerald-400">LIVE</span>
                  </div>

                  {/* Mobile Screen Content */}
                  <div className="flex-1 p-3 space-y-3 overflow-y-auto text-xs">
                    <div className="p-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white space-y-1">
                      <div className="text-[10px] uppercase font-bold text-blue-200">Featured Masterclass</div>
                      <div className="font-bold text-xs">Mobile App Dev with Peeyush</div>
                      <div className="text-[10px] opacity-80">90-Day Access • 22h Video</div>
                    </div>

                    <div className="space-y-2">
                      <div className="text-[11px] font-bold text-slate-300">Your Active Courses</div>
                      <div className="p-2 rounded-lg bg-slate-900 border border-slate-800 flex items-center gap-2">
                        <div className="w-8 h-8 rounded bg-blue-500/20 flex items-center justify-center text-blue-400 font-bold text-[10px]">
                          📱
                        </div>
                        <div className="flex-1">
                          <div className="text-[10px] font-semibold text-white truncate">Mobile App Development</div>
                          <div className="text-[9px] text-slate-400">84 Days Remaining</div>
                        </div>
                        <button
                          onClick={() => {
                            if (onOpenSimulator) {
                              onClose();
                              onOpenSimulator();
                            }
                          }}
                          className="px-2 py-0.5 bg-blue-600 text-[10px] text-white rounded font-medium cursor-pointer"
                        >
                          Play
                        </button>
                      </div>

                      <div className="p-2 rounded-lg bg-slate-900 border border-slate-800 flex items-center gap-2">
                        <div className="w-8 h-8 rounded bg-purple-500/20 flex items-center justify-center text-purple-400 font-bold text-[10px]">
                          🐘
                        </div>
                        <div className="flex-1">
                          <div className="text-[10px] font-semibold text-white truncate">PHP & MySQL Backend</div>
                          <div className="text-[9px] text-slate-400">90 Days Remaining</div>
                        </div>
                        <button
                          onClick={() => {
                            if (onOpenSimulator) {
                              onClose();
                              onOpenSimulator();
                            }
                          }}
                          className="px-2 py-0.5 bg-blue-600 text-[10px] text-white rounded font-medium cursor-pointer"
                        >
                          Play
                        </button>
                      </div>
                    </div>

                    <div className="p-2.5 rounded-xl bg-gradient-to-r from-amber-950/70 to-slate-900 border border-amber-500/40 text-[10px] space-y-1">
                      <div className="font-bold text-amber-300 flex items-center justify-between">
                        <span className="flex items-center gap-1 font-serif">
                          <Sparkles className="w-3 h-3 text-amber-400" />
                          VidyaMarg AI (विद्यामार्ग)
                        </span>
                        <span className="text-[9px] bg-amber-400 text-slate-950 font-bold px-1.5 py-0.2 rounded font-sans">
                          ACHARYA
                        </span>
                      </div>
                      <p className="text-slate-300 text-[9px]">
                        Personalized career roadmap, Sanskrit milestones &amp; 24/7 video lesson Q&amp;A.
                      </p>
                    </div>

                    <div className="p-2 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-between text-[10px]">
                      <span className="text-slate-300 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                        Video Annotations &amp; Notes
                      </span>
                      <span className="text-emerald-400 font-mono text-[9px]">Synced</span>
                    </div>
                  </div>

                  {/* Mobile Bottom Navigation Bar */}
                  <div className="px-4 py-2.5 bg-slate-900 border-t border-slate-800 flex justify-around text-[9px] text-slate-400">
                    <span className="text-blue-400 font-bold">Courses</span>
                    <span className="text-amber-300 font-medium">VidyaMarg</span>
                    <span>Live Class</span>
                    <span>Profile</span>
                  </div>
                </div>

                <p className="text-xs text-slate-400">
                  Touch-optimized interface designed for high-density code viewing and live lecture streaming.
                </p>
              </motion.div>
            )}

            {activeTab === 'admin_publish' && (
              <motion.div
                key="admin_publish"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-5"
              >
                <div className="p-4 rounded-xl bg-slate-800/60 border border-slate-700/80 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-bold text-white">App Store Publishing Pipeline</h3>
                      <span className="px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 font-mono text-[11px]">
                        CI/CD v2.4.0
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-1">
                      Trigger automated production builds, sign APK/AAB binaries, and publish directly to Google Play Store & Apple App Store.
                    </p>
                  </div>

                  <button
                    id="trigger-build-publish-btn"
                    disabled={isBuildingApk}
                    onClick={handleSimulateBuild}
                    className="px-5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-blue-500/25 flex items-center gap-2 shrink-0 transition-all disabled:opacity-50"
                  >
                    {isBuildingApk ? (
                      <>
                        <div className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                        Building & Deploying...
                      </>
                    ) : (
                      <>
                        <Rocket className="w-4 h-4" />
                        Build & Publish Release
                      </>
                    )}
                  </button>
                </div>

                {/* Build Console Logs */}
                <div className="bg-slate-950 rounded-xl border border-slate-800 p-4 font-mono text-xs text-slate-300 space-y-1.5 h-48 overflow-y-auto">
                  <div className="text-slate-500 text-[11px] pb-1 border-b border-slate-800 flex justify-between">
                    <span>BUILD CONSOLE OUTPUT</span>
                    <span>TARGET: GOOGLE PLAY + APPLE APP STORE</span>
                  </div>
                  {buildLogs.length === 0 ? (
                    <div className="text-slate-500 pt-8 text-center text-xs">
                      Click "Build & Publish Release" above to compile the latest mobile binary.
                    </div>
                  ) : (
                    buildLogs.map((log, idx) => (
                      <div
                        key={idx}
                        className={
                          log.includes('✨') || log.includes('complete')
                            ? 'text-emerald-400 font-bold'
                            : log.includes('🔐') || log.includes('Signing')
                            ? 'text-amber-300'
                            : 'text-slate-300'
                        }
                      >
                        {log}
                      </div>
                    ))
                  )}
                </div>

                {/* Store Status Summary */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div className="p-3.5 rounded-xl bg-slate-800/40 border border-slate-700/60 flex items-center justify-between">
                    <div>
                      <div className="font-semibold text-white">Google Play Console</div>
                      <div className="text-slate-400 text-[11px]">Production Track (v2.4.0)</div>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold text-[10px] border border-emerald-500/30">
                      Approved & Published
                    </span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-800/40 border border-slate-700/60 flex items-center justify-between">
                    <div>
                      <div className="font-semibold text-white">Apple App Store Connect</div>
                      <div className="text-slate-400 text-[11px]">TestFlight + Store Review</div>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 font-bold text-[10px] border border-blue-500/30">
                      Ready for Review
                    </span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};
