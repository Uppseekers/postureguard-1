import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { LandingPage } from './components/LandingPage';
import { PostureTracker } from './components/PostureTracker';
import { PostureMetricsCard } from './components/PostureMetricsCard';
import { SessionAnalytics } from './components/SessionAnalytics';
import { CalibrationModal } from './components/CalibrationModal';
import { AlertSettingsModal } from './components/AlertSettingsModal';
import { ErgonomicCoachModal } from './components/ErgonomicCoachModal';
import { TermAwarenessModal } from './components/TermAwarenessModal';
import { ShareEodReportModal } from './components/ShareEodReportModal';
import { MiniWidget } from './components/MiniWidget';
import {
  AlertSettings,
  HistoricalSession,
  PoseLandmarks,
  PostureCalibration,
  PostureMetrics,
  SessionStats,
} from './types';

const DEFAULT_SETTINGS: AlertSettings = {
  soundEnabled: true,
  soundType: 'zen_bell',
  soundVolume: 0.5,
  visualPulseEnabled: true,
  sensitivity: 'standard',
  alertCooldownSeconds: 6,
  breakReminderMinutes: 30,
  autoPauseWhenAway: true,
  workstationMode: 'desktop',
  targetShiftHours: 2,
};

export default function App() {
  // Navigation View State ('home' overview or 'session' live tracker)
  const [viewTab, setViewTab] = useState<'home' | 'session'>('home');

  // Dark Mode State - Default to true for Bold Typography theme
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('postureguard_theme');
      return saved ? saved === 'dark' : true;
    }
    return true;
  });

  // Calibration State
  const [calibration, setCalibration] = useState<PostureCalibration | null>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('postureguard_calibration');
      return saved ? JSON.parse(saved) : null;
    }
    return null;
  });

  // Alert Settings State
  const [alertSettings, setAlertSettings] = useState<AlertSettings>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('postureguard_settings');
      return saved ? JSON.parse(saved) : DEFAULT_SETTINGS;
    }
    return DEFAULT_SETTINGS;
  });

  // Session Stats State
  const [sessionStats, setSessionStats] = useState<SessionStats>({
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

  // History logs
  const [history, setHistory] = useState<HistoricalSession[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('postureguard_history');
      return saved ? JSON.parse(saved) : [];
    }
    return [];
  });

  // Modals & UI States
  const [isCalibrationOpen, setIsCalibrationOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isCoachOpen, setIsCoachOpen] = useState(false);
  const [isTermsOpen, setIsTermsOpen] = useState(false);
  const [isEodModalOpen, setIsEodModalOpen] = useState(false);
  const [isMiniMode, setIsMiniMode] = useState(false);
  const [showSkeleton, setShowSkeleton] = useState(true);

  // Live landmarks & metrics
  const [currentLandmarks, setCurrentLandmarks] = useState<PoseLandmarks | null>(null);
  const [metrics, setMetrics] = useState<PostureMetrics>({
    score: 100,
    status: 'optimal',
    statusText: 'Camera Initializing...',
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

  // Save Settings & Calibration to localStorage
  useEffect(() => {
    try {
      if (darkMode) {
        document.documentElement.classList.add('dark');
        localStorage.setItem('postureguard_theme', 'dark');
      } else {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('postureguard_theme', 'light');
      }
    } catch (e) {
      console.warn('localStorage theme save unavailable:', e);
    }
  }, [darkMode]);

  const handleSaveCalibration = (calib: PostureCalibration) => {
    setCalibration(calib);
    try {
      localStorage.setItem('postureguard_calibration', JSON.stringify(calib));
    } catch (e) {
      console.warn('localStorage calibration save unavailable:', e);
    }
  };

  const handleUpdateSettings = (newSettings: AlertSettings) => {
    setAlertSettings(newSettings);
    try {
      localStorage.setItem('postureguard_settings', JSON.stringify(newSettings));
    } catch (e) {
      console.warn('localStorage settings save unavailable:', e);
    }
  };

  const handleResetSession = () => {
    if (sessionStats.durationSeconds > 10) {
      const goodPct = Math.round(
        (sessionStats.goodPostureSeconds / sessionStats.durationSeconds) * 100
      );
      const newHistoryItem: HistoricalSession = {
        date: new Date().toLocaleDateString(),
        durationMinutes: Math.round(sessionStats.durationSeconds / 60),
        goodPosturePercentage: goodPct,
        totalNudges: sessionStats.slouchCount + sessionStats.forwardHeadCount,
        averageScore: sessionStats.averageScore,
      };
      const updatedHistory = [...history, newHistoryItem];
      setHistory(updatedHistory);
      try {
        localStorage.setItem('postureguard_history', JSON.stringify(updatedHistory));
      } catch (e) {
        console.warn('localStorage history save unavailable:', e);
      }
    }

    setSessionStats({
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
  };

  const sessionDurationMinutes = Math.max(1, Math.round(sessionStats.durationSeconds / 60));
  const goodPosturePercentage =
    sessionStats.durationSeconds > 0
      ? Math.round((sessionStats.goodPostureSeconds / sessionStats.durationSeconds) * 100)
      : 100;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans transition-colors antialiased selection:bg-emerald-500 selection:text-white">
      {/* Top Header */}
      <Header
        metrics={metrics}
        calibration={calibration}
        onOpenCalibration={() => setIsCalibrationOpen(true)}
        onOpenSettings={() => setIsSettingsOpen(true)}
        onOpenCoach={() => setIsCoachOpen(true)}
        onOpenTerms={() => setIsTermsOpen(true)}
        alertSettings={alertSettings}
        onToggleSound={() =>
          handleUpdateSettings({ ...alertSettings, soundEnabled: !alertSettings.soundEnabled })
        }
        isMiniMode={isMiniMode}
        onToggleMiniMode={() => setIsMiniMode(!isMiniMode)}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode(!darkMode)}
        isCameraActive={true}
        viewTab={viewTab}
        onSelectTab={setViewTab}
        onOpenEodModal={() => setIsEodModalOpen(true)}
      />

      {/* Main Container */}
      {!isMiniMode && (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
          {viewTab === 'home' ? (
            <LandingPage
              onStartSession={() => setViewTab('session')}
              onOpenCoach={() => setIsCoachOpen(true)}
              onOpenTerms={() => setIsTermsOpen(true)}
              onOpenEodModal={() => setIsEodModalOpen(true)}
            />
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left Column: Posture Camera Feed */}
              <div className="lg:col-span-7 space-y-6">
                <PostureTracker
                  calibration={calibration}
                  alertSettings={alertSettings}
                  onMetricsUpdate={(m, lm) => {
                    setMetrics(m);
                    setCurrentLandmarks(lm);
                  }}
                  onSessionStatsUpdate={(s) => setSessionStats(s)}
                  onOpenCalibration={() => setIsCalibrationOpen(true)}
                  showSkeleton={showSkeleton}
                  onToggleSkeleton={() => setShowSkeleton(!showSkeleton)}
                  onOpenCoach={() => setIsCoachOpen(true)}
                />

                {/* Real-time Diagnostics Bar */}
                <PostureMetricsCard
                  metrics={metrics}
                  calibration={calibration}
                  onOpenCalibration={() => setIsCalibrationOpen(true)}
                />
              </div>

              {/* Right Column: Analytics & Ergonomic Insights */}
              <div className="lg:col-span-5 space-y-6">
                <SessionAnalytics
                  sessionStats={sessionStats}
                  history={history}
                  onResetSession={handleResetSession}
                  targetShiftHours={alertSettings.targetShiftHours || 2}
                  workstationMode={alertSettings.workstationMode || 'desktop'}
                  onOpenCoach={() => setIsCoachOpen(true)}
                  onOpenTerms={() => setIsTermsOpen(true)}
                  onOpenEodModal={() => setIsEodModalOpen(true)}
                />
              </div>
            </div>
          )}
        </main>
      )}

      {/* Compact PIP Mini Mode Floating Widget */}
      {isMiniMode && (
        <MiniWidget
          metrics={metrics}
          onExpand={() => setIsMiniMode(false)}
          isMuted={!alertSettings.soundEnabled}
          onToggleMute={() =>
            handleUpdateSettings({ ...alertSettings, soundEnabled: !alertSettings.soundEnabled })
          }
        />
      )}

      {/* Modals */}
      <CalibrationModal
        isOpen={isCalibrationOpen}
        onClose={() => setIsCalibrationOpen(false)}
        landmarks={currentLandmarks}
        onSaveCalibration={handleSaveCalibration}
      />

      <AlertSettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        settings={alertSettings}
        onUpdateSettings={handleUpdateSettings}
      />

      <ErgonomicCoachModal
        isOpen={isCoachOpen}
        onClose={() => setIsCoachOpen(false)}
        sessionDurationMinutes={sessionDurationMinutes}
        goodPosturePercentage={goodPosturePercentage}
        slouchCount={sessionStats.slouchCount}
        forwardHeadCount={sessionStats.forwardHeadCount}
        shoulderTiltCount={sessionStats.shoulderTiltCount}
        workstationMode={alertSettings.workstationMode || 'desktop'}
        targetShiftHours={alertSettings.targetShiftHours || 2}
      />

      <TermAwarenessModal
        isOpen={isTermsOpen}
        onClose={() => setIsTermsOpen(false)}
      />

      <ShareEodReportModal
        isOpen={isEodModalOpen}
        onClose={() => setIsEodModalOpen(false)}
        sessionStats={sessionStats}
      />
    </div>
  );
}
