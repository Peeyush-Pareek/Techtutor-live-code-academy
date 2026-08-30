import React, { useState } from 'react';
import { Play, Clock, Youtube, Lock, CheckCircle2, Video } from 'lucide-react';
import { CourseTier } from '../types';

interface VideoThumbnailBadgeProps {
  thumbnailUrl?: string;
  youtubeId?: string;
  title: string;
  duration?: string;
  category?: string;
  tier?: CourseTier;
  isAccessible?: boolean;
  isCompleted?: boolean;
  progressPct?: number;
  lessonsCount?: number;
  aspectRatio?: 'video' | 'wide' | 'square' | 'compact';
  showPlayButton?: boolean;
  className?: string;
  onClick?: () => void;
}

export const VideoThumbnailBadge: React.FC<VideoThumbnailBadgeProps> = ({
  thumbnailUrl,
  youtubeId,
  title,
  duration,
  category,
  tier = 'free',
  isAccessible = true,
  isCompleted = false,
  progressPct,
  lessonsCount,
  aspectRatio = 'video',
  showPlayButton = true,
  className = '',
  onClick,
}) => {
  const [imageError, setImageError] = useState(false);

  // Determine fallback image chain: Custom Thumbnail -> YouTube maxres/hq -> Unsplash topic fallback
  const getPrimaryImage = (): string => {
    if (thumbnailUrl && !imageError) return thumbnailUrl;
    if (youtubeId) return `https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg`;
    return 'https://images.unsplash.com/photo-1516116211227-bbc13c49e29a?w=800&auto=format&fit=crop&q=80';
  };

  const getAspectClass = () => {
    switch (aspectRatio) {
      case 'compact':
        return 'aspect-[16/10]';
      case 'wide':
        return 'aspect-[21/9]';
      case 'square':
        return 'aspect-square';
      case 'video':
      default:
        return 'aspect-video';
    }
  };

  const getTierBadgeStyle = () => {
    switch (tier) {
      case 'vip':
        return 'bg-purple-600/90 text-purple-100 border-purple-400/40';
      case 'gold':
        return 'bg-amber-600/90 text-amber-100 border-amber-400/40';
      case 'premium':
        return 'bg-blue-600/90 text-blue-100 border-blue-400/40';
      default:
        return 'bg-emerald-600/90 text-emerald-100 border-emerald-400/40';
    }
  };

  return (
    <div
      onClick={onClick}
      className={`relative w-full overflow-hidden rounded-2xl bg-slate-950 group/thumb transition-all duration-300 ${getAspectClass()} ${
        onClick ? 'cursor-pointer' : ''
      } ${className}`}
    >
      {/* Background Thumbnail Image */}
      <img
        src={getPrimaryImage()}
        alt={title}
        onError={() => setImageError(true)}
        className="w-full h-full object-cover transition-transform duration-500 group-hover/thumb:scale-105 opacity-90 group-hover/thumb:opacity-100"
        loading="lazy"
      />

      {/* Cinematic Vignette Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-slate-950/30" />

      {/* Center Play Button Overlay */}
      {showPlayButton && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none transition-transform duration-300">
          <div className="w-11 h-11 sm:w-13 sm:h-13 rounded-2xl bg-red-600/90 hover:bg-red-600 text-white flex items-center justify-center shadow-xl group-hover/thumb:scale-115 transition-all duration-300 border border-white/20 backdrop-blur-xs">
            <Play className="w-5 h-5 sm:w-6 sm:h-6 fill-current translate-x-0.5" />
          </div>
        </div>
      )}

      {/* Top Left Tags & Tier Badge */}
      <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5 z-10">
        {tier && (
          <span
            className={`text-[9px] sm:text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full border shadow-sm ${getTierBadgeStyle()}`}
          >
            {tier}
          </span>
        )}

        {category && (
          <span className="text-[9px] sm:text-[10px] font-semibold bg-slate-900/85 backdrop-blur-md text-amber-300 border border-amber-500/30 px-2 py-0.5 rounded-full hidden sm:inline-block shadow-xs">
            {category}
          </span>
        )}

        <span className="text-[9px] sm:text-[10px] bg-red-600 text-white font-extrabold px-2 py-0.5 rounded-full flex items-center gap-1 shadow-xs">
          <Youtube className="w-2.5 h-2.5 sm:w-3 sm:h-3 fill-current" />
          <span>4K</span>
        </span>
      </div>

      {/* Top Right Status (Completed / Locked) */}
      <div className="absolute top-2.5 right-2.5 z-10">
        {isCompleted ? (
          <span className="flex items-center gap-1 bg-emerald-600/95 text-white font-bold text-[9px] sm:text-[10px] px-2 py-0.5 rounded-full shadow-md border border-emerald-400/40">
            <CheckCircle2 className="w-3 h-3" />
            <span>Completed</span>
          </span>
        ) : !isAccessible ? (
          <span className="flex items-center gap-1 bg-slate-950/90 text-amber-300 font-bold text-[9px] sm:text-[10px] px-2 py-0.5 rounded-lg border border-amber-500/40 shadow-md">
            <Lock className="w-3 h-3" />
            <span>LOCKED</span>
          </span>
        ) : null}
      </div>

      {/* Bottom Metadata Bar */}
      <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between text-white z-10 text-[10px] sm:text-xs">
        {lessonsCount !== undefined ? (
          <span className="flex items-center gap-1 bg-slate-950/85 backdrop-blur-md px-2 py-0.5 rounded-lg font-medium border border-slate-700/60 shadow-xs">
            <Video className="w-3 h-3 text-red-400" />
            <span>{lessonsCount} Videos</span>
          </span>
        ) : (
          <span className="font-semibold text-slate-200 truncate max-w-[65%] drop-shadow-sm">
            {title}
          </span>
        )}

        {duration && (
          <span className="flex items-center gap-1 bg-slate-950/85 backdrop-blur-md px-2 py-0.5 rounded-lg font-mono font-semibold text-amber-300 border border-slate-700/60 shadow-xs">
            <Clock className="w-3 h-3 text-amber-400" />
            <span>{duration}</span>
          </span>
        )}
      </div>

      {/* Progress Bar along bottom edge */}
      {progressPct !== undefined && progressPct > 0 && (
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-slate-800">
          <div
            className="h-full bg-amber-500 transition-all duration-300"
            style={{ width: `${Math.min(100, Math.max(0, progressPct))}%` }}
          />
        </div>
      )}
    </div>
  );
};
