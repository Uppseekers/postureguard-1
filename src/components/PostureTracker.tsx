import React, { useEffect, useRef, useState } from 'react';
import * as tf from '@tensorflow/tfjs-core';
import '@tensorflow/tfjs-backend-webgl';
import * as poseDetection from '@tensorflow-models/pose-detection';
import {
  AlertTriangle,
  Camera,
  Eye,
  EyeOff,
  Layers,
  Pause,
  Play,
  RotateCcw,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import { AlertSettings, PoseLandmarks, PostureCalibration, PostureMetrics, SessionStats } from '../types';
import { playPostureAlert } from '../utils/audioAlerts';
import { drawPoseCanvas, evaluatePosture, extractLandmarks } from '../utils/poseUtils';

interface PostureTrackerProps {
  calibration: PostureCalibration | null;
  alertSettings: AlertSettings;
  onMetricsUpdate: (metrics: PostureMetrics, landmarks: PoseLandmarks | null) => void;
  onSessionStatsUpdate: (stats: SessionStats) => void;
  onOpenCalibration: () => void;
  showSkeleton: boolean;
  onToggleSkeleton: () => void;
  onOpenCoach?: () => void;
}

export const PostureTracker: React.FC<PostureTrackerProps> = ({
  calibration,
  alertSettings,
  onMetricsUpdate,
  onSessionStatsUpdate,
  onOpenCalibration,
  showSkeleton,
  onToggleSkeleton,
  onOpenCoach,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const detectorRef = useRef<poseDetection.PoseDetector | null>(null);

  const [isLoadingModel, setIsLoadingModel] = useState(true);
  const [modelError, setModelError] = useState<string | null>(null);
  const [isCameraActive, setIsCameraActive] = useState(true);
  const [isPaused, setIsPaused] = useState(false);

  // Alert cooldown timestamp tracker
  const lastAlertTimeRef = useRef<number>(0);
  const lastSecondTimestampRef = useRef<number>(Date.now());

  // Session Stats tracking
  const sessionStatsRef = useRef<SessionStats>({
    id: String(Date.now()),
    startTime: Date.now(),
    durationSeconds: 0,
    goodPostureSeconds: 0,
    slouchCount: 0,
    forwardHeadCount: 0,
    shoulderTiltCount: 0,
    averageScore: 100,
    scoresHistory: [],
  });

  const [currentMetrics, setCurrentMetrics] = useState<PostureMetrics>({
    score: 100,
    status: 'optimal',
    statusText: 'Camera Loading...',
    shoulderStatus: 'balanced',
    shoulderStatusText: 'Symmetric & Level',
    spineStatus: 'optimal_upright',
    spineStatusText: 'Neutral S-Curve Upright',
    neckStatus: 'centered_neutral',
    neckStatusText: 'Centered Over Shoulders',
    forwardHeadAngle: 0,
    slouchRatio: 0,
    shoulderTiltAngle: 0,
    distanceScale: 1,
    isSlouching: false,
    isForwardHead: false,
    isShoulderTilted: false,
    isTooClose: false,
    isTooFar: false,
  });

  // 1. Initialize TensorFlow & Pose Detector
  useEffect(() => {
    let isMounted = true;

    async function initDetector() {
      try {
        setIsLoadingModel(true);
        setModelError(null);
        await tf.ready();
        
        const detector = await poseDetection.createDetector(
          poseDetection.SupportedModels.MoveNet,
          {
            modelType: poseDetection.movenet.modelType.SINGLEPOSE_LIGHTNING,
          }
        );

        if (isMounted) {
          detectorRef.current = detector;
          setIsLoadingModel(false);
        }
      } catch (err: any) {
        console.error('Error initializing Pose Detector:', err);
        if (isMounted) {
          setModelError('Failed to load camera pose detection model. Please refresh browser.');
          setIsLoadingModel(false);
        }
      }
    }

    initDetector();

    return () => {
      isMounted = false;
      if (detectorRef.current) {
        detectorRef.current.dispose();
      }
    };
  }, []);

  // 2. Start Camera Stream
  useEffect(() => {
    let stream: MediaStream | null = null;
    let cancelled = false;

    async function startCamera() {
      if (!isCameraActive || isPaused) return;
      try {
        const mediaStream = await navigator.mediaDevices.getUserMedia({
          video: { width: 640, height: 480, facingMode: 'user' },
        });

        if (cancelled) {
          mediaStream.getTracks().forEach((track) => track.stop());
          return;
        }

        stream = mediaStream;
        if (videoRef.current) {
          if (videoRef.current.srcObject !== stream) {
            videoRef.current.srcObject = stream;
          }
          try {
            await videoRef.current.play();
          } catch (playErr: any) {
            if (playErr.name !== 'AbortError') {
              console.warn('Video playback interrupted:', playErr);
            }
          }
        }
      } catch (err: any) {
        if (!cancelled) {
          console.error('Webcam Access Error:', err);
          setModelError('Webcam access was denied or unavailable. Please allow camera permissions.');
        }
      }
    }

    startCamera();

    return () => {
      cancelled = true;
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
      if (videoRef.current) {
        videoRef.current.srcObject = null;
      }
    };
  }, [isCameraActive, isPaused]);

  // 3. Pose Detection & Frame Loop
  useEffect(() => {
    let animationFrameId: number;

    const detectFrame = async () => {
      if (
        detectorRef.current &&
        videoRef.current &&
        videoRef.current.readyState >= 2 &&
        !isPaused &&
        isCameraActive
      ) {
        try {
          const poses = await detectorRef.current.estimatePoses(videoRef.current);
          if (poses.length > 0 && poses[0].keypoints) {
            const landmarks = extractLandmarks(poses[0].keypoints as any);
            const metrics = evaluatePosture(landmarks, calibration, alertSettings.sensitivity);

            setCurrentMetrics(metrics);
            onMetricsUpdate(metrics, landmarks);

            // Draw Skeleton Overlay on Canvas
            if (canvasRef.current) {
              const ctx = canvasRef.current.getContext('2d');
              if (ctx) {
                canvasRef.current.width = videoRef.current.videoWidth || 640;
                canvasRef.current.height = videoRef.current.videoHeight || 480;
                drawPoseCanvas(
                  ctx,
                  landmarks,
                  metrics,
                  canvasRef.current.width,
                  canvasRef.current.height,
                  showSkeleton
                );
              }
            }

            // Audio Alert Trigger Check
            const now = Date.now();
            if (
              (metrics.isSlouching || metrics.isForwardHead) &&
              alertSettings.soundEnabled &&
              now - lastAlertTimeRef.current > alertSettings.alertCooldownSeconds * 1000
            ) {
              playPostureAlert(alertSettings.soundType, alertSettings.soundVolume);
              lastAlertTimeRef.current = now;
            }

            // Update Session Telemetry Stats (every 1000ms wall-clock time)
            if (now - lastSecondTimestampRef.current >= 1000) {
              lastSecondTimestampRef.current = now;
              const stats = sessionStatsRef.current;
              stats.durationSeconds += 1;
              if (metrics.status === 'optimal') {
                stats.goodPostureSeconds += 1;
              }
              if (metrics.isSlouching) stats.slouchCount += 1;
              if (metrics.isForwardHead) stats.forwardHeadCount += 1;
              if (metrics.isShoulderTilted) stats.shoulderTiltCount += 1;

              if (stats.durationSeconds % 3 === 0) {
                stats.scoresHistory.push({
                  timestamp: now,
                  score: metrics.score,
                  status: metrics.status,
                });
              }
              onSessionStatsUpdate({ ...stats });
            }
          }
        } catch (e) {
          console.error('Error during pose detection frame:', e);
        }
      }

      animationFrameId = requestAnimationFrame(detectFrame);
    };

    if (!isLoadingModel && !modelError) {
      animationFrameId = requestAnimationFrame(detectFrame);
    }

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [
    isLoadingModel,
    modelError,
    calibration,
    alertSettings,
    isPaused,
    isCameraActive,
    showSkeleton,
    onMetricsUpdate,
    onSessionStatsUpdate,
  ]);

  return (
    <div
      className={`relative rounded-2xl overflow-hidden bg-[#0A0A0B] border transition-all duration-300 shadow-2xl ${
        alertSettings.visualPulseEnabled && currentMetrics.status === 'slouching'
          ? 'border-rose-500 ring-4 ring-rose-500/20'
          : alertSettings.visualPulseEnabled && currentMetrics.status === 'warning'
          ? 'border-amber-500 ring-2 ring-amber-500/20'
          : 'border-zinc-800'
      }`}
    >
      {/* Video & Canvas Frame */}
      <div className="relative aspect-vga w-full max-h-[480px] bg-zinc-950 flex items-center justify-center overflow-hidden">
        {/* Crosshair Graphic Elements */}
        <div className="absolute top-1/2 left-0 w-8 h-[1px] bg-zinc-800 pointer-events-none z-10"></div>
        <div className="absolute top-1/2 right-0 w-8 h-[1px] bg-zinc-800 pointer-events-none z-10"></div>
        <div className="absolute top-0 left-1/2 w-[1px] h-8 bg-zinc-800 pointer-events-none z-10"></div>
        <div className="absolute bottom-0 left-1/2 w-[1px] h-8 bg-zinc-800 pointer-events-none z-10"></div>

        {/* Loading Spinner */}
        {isLoadingModel && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#0A0A0B] text-white space-y-3 p-6 text-center">
            <div className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin" />
            <h3 className="font-extrabold text-sm uppercase tracking-wider">Initializing Vision Neural Network</h3>
            <p className="text-xs text-zinc-500 max-w-xs font-medium">
              Loading MoveNet single-pose model for 60fps local webcam tracking.
            </p>
          </div>
        )}

        {/* Error Overlay */}
        {modelError && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#0A0A0B] text-rose-400 p-6 text-center space-y-3">
            <AlertTriangle className="w-10 h-10 text-rose-500" />
            <p className="text-xs font-bold text-white max-w-sm">{modelError}</p>
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-black uppercase tracking-widest border border-zinc-800 transition-all"
            >
              Retry Feed
            </button>
          </div>
        )}

        {/* Camera Lens Privacy Shade */}
        {isPaused && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#0A0A0B]/95 text-zinc-300 space-y-2">
            <EyeOff className="w-10 h-10 text-zinc-600" />
            <span className="font-black text-base uppercase tracking-widest text-white">VISION TRACKING PAUSED</span>
            <span className="text-xs text-zinc-500 font-medium">Click Resume below to continue real-time posture analysis</span>
          </div>
        )}

        {/* Video Element */}
        <video
          ref={videoRef}
          playsInline
          muted
          className="w-full h-full object-cover transform -scale-x-100 opacity-85"
        />

        {/* Skeleton Overlay Canvas */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full object-cover pointer-events-none transform -scale-x-100"
        />

        {/* Vision Overlays Badge - Bold Typography */}
        <div className="absolute top-4 left-4 z-20 flex flex-wrap items-center gap-2 pointer-events-auto">
          <span
            className={`px-3 py-1 text-[10px] font-black rounded border uppercase tracking-widest backdrop-blur-md ${
              calibration?.isCalibrated
                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                : 'bg-amber-500/20 text-amber-300 border-amber-500/40 animate-pulse'
            }`}
          >
            {calibration?.isCalibrated ? 'CALIBRATION: ACTIVE' : 'UNCALIBRATED'}
          </span>
          {!calibration?.isCalibrated && !isLoadingModel && !isPaused && (
            <button
              onClick={onOpenCalibration}
              className="px-3.5 py-1.5 rounded-lg bg-emerald-400 hover:bg-emerald-300 text-black font-black text-[10px] uppercase tracking-wider shadow-lg transition-all flex items-center gap-1.5 cursor-pointer animate-bounce"
            >
              <Camera className="w-3.5 h-3.5" />
              <span>📸 Take Best Posture Photo Before Starting</span>
            </button>
          )}
          <span className="bg-zinc-900/80 text-zinc-400 px-3 py-1 text-[10px] font-black rounded border border-zinc-800 uppercase tracking-widest backdrop-blur-md">
            POSE AI FEED
          </span>
        </div>

        {/* Massive Status Text Display Overlay */}
        {!isPaused && !isLoadingModel && (
          <div className="absolute bottom-6 left-6 z-10 pointer-events-none">
            <p
              className={`text-4xl sm:text-6xl lg:text-7xl font-black leading-none tracking-tighter uppercase ${
                currentMetrics.status === 'optimal'
                  ? 'text-white/90'
                  : currentMetrics.status === 'warning'
                  ? 'text-amber-400'
                  : 'text-rose-500'
              }`}
            >
              {currentMetrics.status === 'optimal'
                ? 'OPTIMAL'
                : currentMetrics.isSlouching && currentMetrics.isForwardHead
                ? 'SLOUCH & TECH NECK'
                : currentMetrics.isSlouching
                ? 'SLOUCHING'
                : currentMetrics.isForwardHead
                ? 'TECH NECK'
                : currentMetrics.isShoulderTilted
                ? 'SHOULDER TILT'
                : 'ALIGNMENT DRIFT'}
            </p>
            <p className="text-zinc-400 font-semibold text-xs sm:text-sm mt-1">
              {currentMetrics.statusText}
            </p>
          </div>
        )}

        {/* Live Posture Alert Banner Overlay */}
        {currentMetrics.status === 'slouching' && !isPaused && (
          <div className="absolute top-4 right-4 z-20 p-3.5 rounded-xl bg-rose-600 text-white border border-rose-400/50 flex items-center gap-3 shadow-xl animate-bounce">
            <ShieldAlert className="w-5 h-5 shrink-0" />
            <div>
              <div className="font-black text-xs uppercase tracking-wider">
                POSTURE ALERT
              </div>
              <div className="text-xs font-bold opacity-95">
                {currentMetrics.statusText}
              </div>
            </div>
            <span className="text-xs font-mono font-black bg-black/30 px-2 py-1 rounded">
              {currentMetrics.score}%
            </span>
          </div>
        )}
      </div>

      {/* Video Bar Controls */}
      <div className="p-4 bg-zinc-950 border-t border-zinc-800 flex items-center justify-between text-xs text-zinc-300">
        <div className="flex items-center gap-3">
          {/* Pause / Play Camera */}
          <button
            onClick={() => setIsPaused(!isPaused)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white text-black font-black text-xs uppercase tracking-wider hover:bg-zinc-200 transition-colors"
          >
            {isPaused ? (
              <>
                <Play className="w-3.5 h-3.5 fill-black" /> Resume
              </>
            ) : (
              <>
                <Pause className="w-3.5 h-3.5 fill-black" /> Pause
              </>
            )}
          </button>

          {/* Take Best Posture Photo & Calibrate */}
          <button
            onClick={onOpenCalibration}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-black text-xs uppercase tracking-wider transition-colors shadow-md cursor-pointer"
          >
            <Camera className="w-3.5 h-3.5" />
            <span>Best Posture Photo</span>
          </button>

          {/* Toggle Skeleton Display */}
          <button
            onClick={onToggleSkeleton}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider border transition-colors ${
              showSkeleton
                ? 'bg-zinc-900 text-emerald-400 border-zinc-700'
                : 'bg-zinc-900 text-zinc-400 border-zinc-800 hover:text-white'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Skeleton</span>
          </button>

          {/* Record & Generate Shift Report Button */}
          {onOpenCoach && (
            <button
              onClick={onOpenCoach}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500/10 text-emerald-400 font-bold text-xs uppercase tracking-wider border border-emerald-500/30 hover:bg-emerald-500/20 transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
              <span>Shift Report</span>
            </button>
          )}
        </div>

        {/* Camera Privacy Indicator */}
        <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-zinc-500 font-extrabold">
          <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]" />
          ON-DEVICE VISION
        </div>
      </div>
    </div>
  );
};
