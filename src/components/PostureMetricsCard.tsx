import React, { useState } from 'react';
import {
  AlertTriangle,
  Camera,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Eye,
  Layers,
  MoveDown,
  Sliders,
  Sparkles,
  ThumbsDown,
  ThumbsUp,
  XCircle,
} from 'lucide-react';
import { PostureCalibration, PostureMetrics } from '../types';

interface PostureMetricsCardProps {
  metrics: PostureMetrics;
  calibration?: PostureCalibration | null;
  onOpenCalibration?: () => void;
}

export const PostureMetricsCard: React.FC<PostureMetricsCardProps> = ({
  metrics,
  calibration,
  onOpenCalibration,
}) => {
  const [showProsCons, setShowProsCons] = useState(false);

  // Define 5 explicit option definitions for Shoulder Position
  const shoulderOptions = [
    { id: 'balanced', label: '1. Symmetric & Level', isMatch: metrics.shoulderStatus === 'balanced' },
    { id: 'tilt_left', label: '2. Left Shoulder Dropped', isMatch: metrics.shoulderStatus === 'tilt_left' },
    { id: 'tilt_right', label: '3. Right Shoulder Dropped', isMatch: metrics.shoulderStatus === 'tilt_right' },
    { id: 'elevated', label: '4. High Shoulder Elevation', isMatch: metrics.shoulderStatus === 'elevated' },
    { id: 'rounded', label: '5. Rounded Slumping Forward', isMatch: metrics.shoulderStatus === 'rounded' },
  ];

  // Define 5 explicit option definitions for Spine Alignment
  const spineOptions = [
    { id: 'optimal_upright', label: '1. Neutral S-Curve Upright', isMatch: metrics.spineStatus === 'optimal_upright' },
    { id: 'mild_slouch', label: '2. Mild Upper Back Curve', isMatch: metrics.spineStatus === 'mild_slouch' },
    { id: 'moderate_hunch', label: '3. Moderate Thoracic Hunch', isMatch: metrics.spineStatus === 'moderate_hunch' },
    { id: 'severe_collapse', label: '4. Severe Back Slouching', isMatch: metrics.spineStatus === 'severe_collapse' },
    { id: 'lumbar_slump', label: '5. Lumbar Support Slump', isMatch: metrics.spineStatus === 'lumbar_slump' },
  ];

  // Define 5 explicit option definitions for Neck Position
  const neckOptions = [
    { id: 'centered_neutral', label: '1. Centered Over Shoulders', isMatch: metrics.neckStatus === 'centered_neutral' },
    { id: 'slight_chin_tilt', label: '2. Slight Downward Incline', isMatch: metrics.neckStatus === 'slight_chin_tilt' },
    { id: 'forward_head', label: '3. Forward Head (Tech Neck L1)', isMatch: metrics.neckStatus === 'forward_head' },
    { id: 'cervical_hyperextension', label: '4. Cervical Strain (Tech Neck L2)', isMatch: metrics.neckStatus === 'cervical_hyperextension' },
    { id: 'lateral_neck_tilt', label: '5. Lateral Neck Compensation', isMatch: metrics.neckStatus === 'lateral_neck_tilt' },
  ];

  return (
    <div className="bg-[#0A0A0B] dark:bg-[#0A0A0B] rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6 shadow-sm space-y-6">
      {/* Score Overview & Ideal Posture Photo Baseline */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-6 border-b border-zinc-200 dark:border-zinc-800/80 pb-6">
        <div>
          <h2 className="text-[10px] uppercase tracking-[0.35em] text-zinc-500 font-extrabold mb-2">
            BIOMECHANICS SCORE OVERVIEW
          </h2>
          <div className="flex items-baseline gap-2">
            <span className="text-7xl sm:text-8xl font-black tracking-tighter italic text-slate-900 dark:text-white leading-none">
              {metrics.score}
            </span>
            <span className="text-2xl font-light text-zinc-500 dark:text-zinc-500">/100</span>
          </div>
          <div className="mt-2 text-xs font-bold text-zinc-400">
            State: <span className="text-white uppercase tracking-tight">{metrics.statusText || 'Optimal Alignment'}</span>
          </div>
        </div>

        {/* Baseline Photo Thumbnail Comparison Card */}
        <div className="bg-zinc-950 p-3 rounded-xl border border-zinc-800 flex items-center gap-4 shrink-0">
          {calibration?.idealSnapshotUrl ? (
            <>
              <div className="relative w-24 h-20 rounded-lg overflow-hidden border border-emerald-500/50 shrink-0">
                <img
                  src={calibration.idealSnapshotUrl}
                  alt="Ideal Baseline Posture"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-1 left-1 bg-emerald-500 text-black text-[8px] font-black px-1.5 py-0.2 rounded uppercase">
                  BASELINE
                </div>
              </div>
              <div className="space-y-1">
                <div className="text-[10px] font-extrabold text-emerald-400 uppercase tracking-wider flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>Ideal Posture Photo</span>
                </div>
                <div className="text-[11px] font-bold text-white">
                  Comparing Live Pose
                </div>
                {onOpenCalibration && (
                  <button
                    onClick={onOpenCalibration}
                    className="text-[10px] font-bold text-zinc-400 hover:text-white underline transition-colors"
                  >
                    Retake Baseline Photo
                  </button>
                )}
              </div>
            </>
          ) : (
            <div className="flex items-center gap-3 p-1">
              <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 shrink-0">
                <Camera className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-bold text-white">No Baseline Photo Yet</div>
                <p className="text-[10px] text-zinc-400 max-w-[150px]">
                  Take a picture in best position for comparison
                </p>
                {onOpenCalibration && (
                  <button
                    onClick={onOpenCalibration}
                    className="mt-1.5 px-3 py-1 rounded bg-emerald-500 hover:bg-emerald-400 text-black font-black text-[10px] uppercase tracking-wider transition-colors"
                  >
                    Take Photo Now
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 3 Main Biomechanics Diagnostic Cards with 5 Options Each */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Component 1: SHOULDER POSITION */}
        <div className={`p-4 rounded-xl border transition-all ${
          metrics.shoulderStatus !== 'balanced'
            ? 'bg-amber-500/10 border-amber-500/30 text-amber-400'
            : 'bg-zinc-900/60 border-zinc-800'
        }`}>
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] uppercase font-black tracking-widest text-zinc-400">
              1. SHOULDER POSITION
            </span>
            <Sliders className={`w-4 h-4 ${metrics.shoulderStatus !== 'balanced' ? 'text-amber-400' : 'text-emerald-400'}`} />
          </div>

          <div className="font-extrabold text-sm text-white mb-2">
            {metrics.shoulderStatusText || 'Symmetric & Level'}
          </div>

          <div className="text-[10px] text-zinc-400 font-mono mb-3">
            Tilt Delta: {metrics.shoulderTiltAngle}°
          </div>

          <div className="space-y-1.5 border-t border-zinc-800 pt-2.5">
            <span className="text-[9px] uppercase font-black tracking-wider text-zinc-500 block mb-1">
              Evaluated Options:
            </span>
            {shoulderOptions.map((opt) => (
              <div
                key={opt.id}
                className={`px-2 py-1 rounded text-[10px] font-bold flex items-center justify-between ${
                  opt.isMatch
                    ? 'bg-emerald-500 text-black font-black shadow-xs'
                    : 'bg-zinc-950 text-zinc-500 border border-zinc-800/60'
                }`}
              >
                <span>{opt.label}</span>
                {opt.isMatch && <CheckCircle2 className="w-3 h-3 shrink-0" />}
              </div>
            ))}
          </div>
        </div>

        {/* Component 2: SPINE ALIGNMENT */}
        <div className={`p-4 rounded-xl border transition-all ${
          metrics.spineStatus !== 'optimal_upright'
            ? 'bg-rose-500/10 border-rose-500/30 text-rose-400'
            : 'bg-zinc-900/60 border-zinc-800'
        }`}>
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] uppercase font-black tracking-widest text-zinc-400">
              2. SPINE ALIGNMENT
            </span>
            <Layers className={`w-4 h-4 ${metrics.spineStatus !== 'optimal_upright' ? 'text-rose-400' : 'text-emerald-400'}`} />
          </div>

          <div className="font-extrabold text-sm text-white mb-2">
            {metrics.spineStatusText || 'Neutral S-Curve Upright'}
          </div>

          <div className="text-[10px] text-zinc-400 font-mono mb-3">
            Slouch Ratio: {Math.round(metrics.slouchRatio * 100)}%
          </div>

          <div className="space-y-1.5 border-t border-zinc-800 pt-2.5">
            <span className="text-[9px] uppercase font-black tracking-wider text-zinc-500 block mb-1">
              Evaluated Options:
            </span>
            {spineOptions.map((opt) => (
              <div
                key={opt.id}
                className={`px-2 py-1 rounded text-[10px] font-bold flex items-center justify-between ${
                  opt.isMatch
                    ? 'bg-emerald-500 text-black font-black shadow-xs'
                    : 'bg-zinc-950 text-zinc-500 border border-zinc-800/60'
                }`}
              >
                <span>{opt.label}</span>
                {opt.isMatch && <CheckCircle2 className="w-3 h-3 shrink-0" />}
              </div>
            ))}
          </div>
        </div>

        {/* Component 3: NECK POSITION */}
        <div className={`p-4 rounded-xl border transition-all ${
          metrics.neckStatus !== 'centered_neutral'
            ? 'bg-amber-500/10 border-amber-500/30 text-amber-400'
            : 'bg-zinc-900/60 border-zinc-800'
        }`}>
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] uppercase font-black tracking-widest text-zinc-400">
              3. NECK POSITION
            </span>
            <AlertTriangle className={`w-4 h-4 ${metrics.neckStatus !== 'centered_neutral' ? 'text-amber-400' : 'text-emerald-400'}`} />
          </div>

          <div className="font-extrabold text-sm text-white mb-2">
            {metrics.neckStatusText || 'Centered Over Shoulders'}
          </div>

          <div className="text-[10px] text-zinc-400 font-mono mb-3">
            Incline Angle: {metrics.forwardHeadAngle}°
          </div>

          <div className="space-y-1.5 border-t border-zinc-800 pt-2.5">
            <span className="text-[9px] uppercase font-black tracking-wider text-zinc-500 block mb-1">
              Evaluated Options:
            </span>
            {neckOptions.map((opt) => (
              <div
                key={opt.id}
                className={`px-2 py-1 rounded text-[10px] font-bold flex items-center justify-between ${
                  opt.isMatch
                    ? 'bg-emerald-500 text-black font-black shadow-xs'
                    : 'bg-zinc-950 text-zinc-500 border border-zinc-800/60'
                }`}
              >
                <span>{opt.label}</span>
                {opt.isMatch && <CheckCircle2 className="w-3 h-3 shrink-0" />}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Toggle Button for Pros & Cons of Good vs Bad Posture */}
      <div className="pt-2">
        <button
          onClick={() => setShowProsCons(!showProsCons)}
          className="w-full p-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 hover:text-white text-xs font-black uppercase tracking-wider flex items-center justify-between transition-all"
        >
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-emerald-400" />
            <span>Biomechanics Impact Matrix: Pros & Cons of Good vs Bad Posture</span>
          </div>
          {showProsCons ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        {showProsCons && (
          <div className="mt-3 p-5 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-4 text-xs">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Pros Column */}
              <div className="p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/20 space-y-3">
                <div className="flex items-center gap-2 text-emerald-400 font-black uppercase text-xs tracking-wider">
                  <ThumbsUp className="w-4 h-4" /> PROS OF GOOD POSTURE
                </div>
                <ul className="space-y-2 text-zinc-300 text-[11px] leading-relaxed">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong>Full Respiratory Volume:</strong> Opens thoracic cavity for 30% higher airflow and oxygenation.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong>Optimal Disc Load:</strong> Distributes spinal gravity evenly, avoiding premature disc herniation.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong>Sustained Focus:</strong> Reduces neck trapezial fatigue and eliminates tension headaches.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong>Active Core Strength:</strong> Keeps deep lumbar and abdominal core muscles constantly stabilized.</span>
                  </li>
                </ul>
              </div>

              {/* Cons Column */}
              <div className="p-4 rounded-xl bg-rose-500/5 border border-rose-500/20 space-y-3">
                <div className="flex items-center gap-2 text-rose-400 font-black uppercase text-xs tracking-wider">
                  <ThumbsDown className="w-4 h-4" /> CONS OF BAD POSTURE
                </div>
                <ul className="space-y-2 text-zinc-300 text-[11px] leading-relaxed">
                  <li className="flex items-start gap-2">
                    <XCircle className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
                    <span><strong>30-50 lbs Cervical Strain:</strong> Leaning head forward quadruples gravitational force on neck joints.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <XCircle className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
                    <span><strong>Chronic Tech Neck Pain:</strong> Strains suboccipital muscles, causing sharp upper back stiffness.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <XCircle className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
                    <span><strong>Chest & Diaphragm Compression:</strong> Slouching restricts diaphragm expansion and induces fatigue.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <XCircle className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
                    <span><strong>Asymmetric Muscle Imbalance:</strong> Uneven shoulder height pinches nerve pathways and causes shoulder pain.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
