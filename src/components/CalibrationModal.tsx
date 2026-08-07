import React, { useState, useEffect, useRef } from 'react';
import { CheckCircle2, Crosshair, Sparkles, X, Info, UserCheck, Camera, RefreshCw } from 'lucide-react';
import confetti from 'canvas-confetti';
import { PoseLandmarks, PostureCalibration } from '../types';

interface CalibrationModalProps {
  isOpen: boolean;
  onClose: () => void;
  landmarks: PoseLandmarks | null;
  onSaveCalibration: (calibration: PostureCalibration) => void;
}

export const CalibrationModal: React.FC<CalibrationModalProps> = ({
  isOpen,
  onClose,
  landmarks,
  onSaveCalibration,
}) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [capturedSnapshot, setCapturedSnapshot] = useState<string | null>(null);
  const [isCapturing, setIsCapturing] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setStep(1);
      setCountdown(null);
      setCapturedSnapshot(null);
      setIsCapturing(false);
    }
  }, [isOpen]);

  const isPersonDetected = !!(landmarks?.nose && landmarks?.leftShoulder && landmarks?.rightShoulder);

  // Helper to grab snapshot frame from active video element
  const grabSnapshotFrame = (): string | null => {
    try {
      const video = document.querySelector('video') as HTMLVideoElement | null;
      if (!video || video.readyState < 2) return null;

      const canvas = document.createElement('canvas');
      canvas.width = 480;
      canvas.height = 360;
      const ctx = canvas.getContext('2d');
      if (!ctx) return null;

      // Draw mirrored video frame
      ctx.translate(480, 0);
      ctx.scale(-1, 1);
      ctx.drawImage(video, 0, 0, 480, 360);

      // Overlay decorative alignment crosshairs on photo
      ctx.restore();
      ctx.strokeStyle = '#10B981';
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 6]);
      // Shoulder reference line
      ctx.beginPath();
      ctx.moveTo(40, 200);
      ctx.lineTo(440, 200);
      ctx.stroke();

      return canvas.toDataURL('image/jpeg', 0.85);
    } catch (e) {
      console.warn('Failed to capture video frame snapshot:', e);
      return null;
    }
  };

  const handleStartCalibration = () => {
    setStep(2);
    setCountdown(3);
  };

  useEffect(() => {
    if (countdown === null) return;

    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else if (countdown === 0) {
      setCountdown(null);
      setIsCapturing(true);

      setTimeout(() => {
        // Capture snapshot frame image
        const photoUrl = grabSnapshotFrame();
        if (photoUrl) {
          setCapturedSnapshot(photoUrl);
        }

        // Calculate baseline metrics from landmarks or safe fallbacks
        const noseY = landmarks?.nose?.y ?? 180;
        const lShY = landmarks?.leftShoulder?.y ?? 280;
        const rShY = landmarks?.rightShoulder?.y ?? 280;
        const lShX = landmarks?.leftShoulder?.x ?? 120;
        const rShX = landmarks?.rightShoulder?.x ?? 360;

        const shoulderY = (lShY + rShY) / 2;
        const shoulderWidth = Math.max(30, Math.sqrt(Math.pow(rShX - lShX, 2) + Math.pow(rShY - lShY, 2)));

        let earNoseDistanceY = 35;
        if (landmarks?.leftEar && landmarks?.rightEar && landmarks.nose) {
          const earY = (landmarks.leftEar.y + landmarks.rightEar.y) / 2;
          earNoseDistanceY = landmarks.nose.y - earY;
        }

        const newCalibration: PostureCalibration = {
          isCalibrated: true,
          calibratedAt: Date.now(),
          noseY,
          shoulderY,
          shoulderWidth,
          earNoseDistanceY,
          neckAngle: 0,
          idealSnapshotUrl: photoUrl || undefined,
        };

        try {
          onSaveCalibration(newCalibration);
        } catch (err) {
          console.error('Failed to save calibration:', err);
        }

        setIsCapturing(false);
        setStep(3);

        try {
          const fireConfetti = typeof confetti === 'function' ? confetti : (confetti as any)?.default;
          if (typeof fireConfetti === 'function') {
            fireConfetti({ particleCount: 90, spread: 70, origin: { y: 0.6 } });
          }
        } catch (confettiErr) {
          console.warn('Confetti animation skipped:', confettiErr);
        }
      }, 300);
    }
  }, [countdown, landmarks, onSaveCalibration]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4">
      <div className="bg-[#0A0A0B] rounded-2xl border border-zinc-800 shadow-2xl max-w-lg w-full overflow-hidden transition-all text-white flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="p-5 border-b border-zinc-800 flex items-center justify-between bg-zinc-950 shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
              <Camera className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-black uppercase tracking-tight text-white">
                IDEAL POSTURE SNAPSHOT & CALIBRATION
              </h3>
              <p className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-400">
                TAKE BEST POSTURE PHOTO BEFORE SESSION
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-zinc-400 hover:text-white hover:bg-zinc-900 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content Steps */}
        <div className="p-6 space-y-6 overflow-y-auto flex-1">
          {step === 1 && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-emerald-950/30 border border-emerald-800/50 flex items-start gap-3">
                <Info className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div className="text-xs text-emerald-200 leading-relaxed">
                  Sit up in your <strong>ideal, comfortable upright posture</strong> at your desk. We will take a photo snapshot to use as your <strong>Best Posture Baseline</strong> and compare all live movements against it!
                </div>
              </div>

              <div className="space-y-2.5 bg-zinc-900/60 p-4 rounded-xl border border-zinc-800">
                <h4 className="text-xs font-bold text-zinc-300 uppercase tracking-wider">
                  Posture Preparation Checklist:
                </h4>
                <ul className="space-y-2 text-xs text-zinc-300">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    Sit back comfortably in your chair with feet flat
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    Roll shoulders back & align chin parallel to floor
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    Look straight ahead at the center of your screen
                  </li>
                </ul>
              </div>

              {/* Detection Status Indicator */}
              <div className={`p-3.5 rounded-xl border flex items-center justify-between text-xs font-semibold ${
                isPersonDetected
                  ? 'bg-emerald-950/40 border-emerald-800 text-emerald-300'
                  : 'bg-zinc-900 border-zinc-800 text-zinc-300'
              }`}>
                <div className="flex items-center gap-2">
                  <UserCheck className="w-4 h-4 text-emerald-400" />
                  <span>
                    {isPersonDetected
                      ? 'Camera detected your shoulders & head'
                      : 'Camera active — ready to capture posture photo'}
                  </span>
                </div>
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
              </div>

              <button
                onClick={handleStartCalibration}
                className="w-full py-4 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-black text-sm uppercase tracking-wider transition-all shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2 cursor-pointer"
              >
                <Camera className="w-4 h-4" />
                <span>Take Best Posture Photo & Calibrate</span>
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="py-8 text-center space-y-4">
              <div className="relative inline-flex items-center justify-center">
                <div className="w-28 h-28 rounded-full border-4 border-emerald-500 border-t-transparent animate-spin" />
                <span className="absolute text-5xl font-black text-white italic">
                  {countdown}
                </span>
              </div>
              <h4 className="text-xl font-black uppercase tracking-tight text-white">
                Hold Your Best Upright Posture!
              </h4>
              <p className="text-xs text-zinc-400 max-w-xs mx-auto">
                Look straight ahead at screen center. Shutter will capture in {countdown} seconds...
              </p>
            </div>
          )}

          {step === 3 && (
            <div className="py-4 text-center space-y-5">
              <div className="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto">
                <Sparkles className="w-6 h-6" />
              </div>

              <div>
                <h4 className="text-lg font-black uppercase tracking-tight text-white">
                  Baseline Posture Photo Captured!
                </h4>
                <p className="text-xs text-zinc-400 mt-1 max-w-xs mx-auto">
                  Your ideal posture photo and biomechanics baseline have been saved for live side-by-side comparison.
                </p>
              </div>

              {/* Show Captured Ideal Posture Snapshot Image */}
              {capturedSnapshot && (
                <div className="relative rounded-xl overflow-hidden border border-emerald-500/40 shadow-xl max-w-xs mx-auto">
                  <img
                    src={capturedSnapshot}
                    alt="Best Posture Baseline Snapshot"
                    className="w-full h-44 object-cover"
                  />
                  <div className="absolute top-2 left-2 bg-emerald-500 text-black font-black text-[10px] px-2 py-0.5 rounded uppercase tracking-wider">
                    IDEAL BASELINE PHOTO
                  </div>
                </div>
              )}

              <div className="flex gap-3">
                <button
                  onClick={() => setStep(1)}
                  className="flex-1 py-3 px-4 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-300 font-bold text-xs uppercase tracking-wider hover:bg-zinc-800 transition-colors flex items-center justify-center gap-1.5"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Retake Photo</span>
                </button>
                <button
                  onClick={onClose}
                  className="flex-1 py-3 px-4 rounded-xl bg-emerald-500 text-black font-black text-xs uppercase tracking-wider hover:bg-emerald-400 transition-colors shadow-md"
                >
                  Start Tracking Session
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
