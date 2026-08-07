import React from 'react';
import {
  Activity,
  Award,
  Bell,
  BookOpen,
  Camera,
  Heart,
  Maximize2,
  Minimize2,
  Moon,
  Sparkles,
  Sun,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { AlertSettings, PostureCalibration, PostureMetrics } from '../types';

interface HeaderProps {
  metrics: PostureMetrics;
  calibration: PostureCalibration | null;
  onOpenCalibration: () => void;
  onOpenSettings: () => void;
  onOpenCoach: () => void;
  onOpenTerms: () => void;
  alertSettings: AlertSettings;
  onToggleSound: () => void;
  isMiniMode: boolean;
  onToggleMiniMode: () => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  isCameraActive: boolean;
  viewTab: 'home' | 'session';
  onSelectTab: (tab: 'home' | 'session') => void;
  onOpenEodModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  metrics,
  calibration,
  onOpenCalibration,
  onOpenSettings,
  onOpenCoach,
  onOpenTerms,
  alertSettings,
  onToggleSound,
  isMiniMode,
  onToggleMiniMode,
  darkMode,
  onToggleDarkMode,
  isCameraActive,
  viewTab,
  onSelectTab,
  onOpenEodModal,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-[#0A0A0B]/90 dark:bg-[#0A0A0B]/95 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-2">
        {/* Brand Logo & View Switcher */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => onSelectTab('home')}>
          <div className="relative flex items-center justify-center w-11 h-11 rounded-xl bg-zinc-900 border border-zinc-800 text-white shadow-sm">
            <Activity className="w-5 h-5 text-emerald-500 animate-pulse" />
            {isCameraActive && (
              <span className="absolute -top-1 -right-1 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500 border-2 border-[#0A0A0B]"></span>
              </span>
            )}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl sm:text-3xl font-black tracking-tighter leading-none text-slate-900 dark:text-white uppercase">
                POSTUREGUARD<span className="text-emerald-500">.</span>
              </h1>
              <span className="px-2 py-0.5 text-[9px] font-extrabold tracking-widest uppercase rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                ACTIVE
              </span>
            </div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-zinc-500 dark:text-zinc-400 mt-1">
              POSTURAL INTELLIGENCE SYSTEM
            </p>
          </div>
        </div>

        {/* View Tab Switcher */}
        <div className="hidden lg:flex items-center bg-zinc-900/90 border border-zinc-800 p-1 rounded-xl">
          <button
            onClick={() => onSelectTab('home')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
              viewTab === 'home'
                ? 'bg-emerald-500 text-black shadow-md font-black'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            Overview & Science
          </button>
          <button
            onClick={() => onSelectTab('session')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
              viewTab === 'session'
                ? 'bg-emerald-500 text-black shadow-md font-black'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            Live Monitor Session
          </button>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Posture Score Badge */}
          {isCameraActive && (
            <div className="hidden md:flex items-center gap-3 px-3.5 py-1.5 rounded-xl bg-zinc-100 dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800">
              <div className="text-right">
                <div className="text-[9px] uppercase tracking-widest font-extrabold text-zinc-500">
                  LIVE SCORE
                </div>
                <div className="text-xs font-bold text-zinc-800 dark:text-zinc-200">
                  {metrics.statusText}
                </div>
              </div>
              <div
                className={`w-9 h-9 rounded-lg flex items-center justify-center text-sm font-black text-white shadow-sm ${
                  metrics.score >= 82
                    ? 'bg-emerald-500'
                    : metrics.score >= 60
                    ? 'bg-amber-500'
                    : 'bg-rose-500'
                }`}
              >
                {metrics.score}
              </div>
            </div>
          )}

          {/* Quick Calibrate Button */}
          <button
            onClick={onOpenCalibration}
            className={`flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-sm ${
              calibration?.isCalibrated
                ? 'bg-zinc-100 text-zinc-800 hover:bg-zinc-200 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800 border border-zinc-200 dark:border-zinc-800'
                : 'bg-emerald-500 text-black hover:bg-emerald-400 shadow-emerald-500/20 animate-bounce font-black'
            }`}
          >
            <Camera className="w-3.5 h-3.5" />
            <span>{calibration?.isCalibrated ? 'Recalibrate' : 'Calibrate'}</span>
          </button>

          {/* AI Coach Button */}
          <button
            onClick={onOpenCoach}
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-black uppercase tracking-wider rounded-xl bg-white text-black hover:bg-zinc-200 transition-all shadow-sm cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">AI Coach</span>
            <span className="sm:hidden">Coach</span>
          </button>

          {/* Share EOD Report with Kid Button (Emotional Highlighter) */}
          <button
            onClick={onOpenEodModal}
            title="Share End of Day Posture Report with your kid / family"
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-black uppercase tracking-wider rounded-xl bg-rose-500/20 text-rose-300 hover:bg-rose-500/30 border border-rose-500/40 transition-all shadow-sm cursor-pointer"
          >
            <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-500/30" />
            <span className="hidden md:inline">Share EOD Report</span>
          </button>

          {/* Term Awareness Knowledge Button */}
          <button
            onClick={onOpenTerms}
            title="Ergonomics Term Awareness & Knowledge Base"
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-extrabold uppercase tracking-wider rounded-xl bg-zinc-900 text-zinc-300 hover:text-white border border-zinc-800 transition-all shadow-sm"
          >
            <BookOpen className="w-3.5 h-3.5 text-emerald-400" />
            <span className="hidden md:inline">Glossary</span>
          </button>

          {/* Quick Sound Toggle */}
          <button
            onClick={onToggleSound}
            title={alertSettings.soundEnabled ? 'Mute Alerts' : 'Unmute Alerts'}
            className="p-2 rounded-xl text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors border border-transparent dark:border-zinc-800/50"
          >
            {alertSettings.soundEnabled ? (
              <Volume2 className="w-4 h-4 text-emerald-500" />
            ) : (
              <VolumeX className="w-4 h-4 text-zinc-500" />
            )}
          </button>

          {/* Settings Modal Toggle */}
          <button
            onClick={onOpenSettings}
            title="Alert & Monitor Settings"
            className="p-2 rounded-xl text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors border border-transparent dark:border-zinc-800/50"
          >
            <Bell className="w-4 h-4" />
          </button>

          {/* Mini / Compact Mode Toggle */}
          <button
            onClick={onToggleMiniMode}
            title={isMiniMode ? 'Expand Full View' : 'Compact PIP Bar Mode'}
            className="p-2 rounded-xl text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors border border-transparent dark:border-zinc-800/50"
          >
            {isMiniMode ? <Maximize2 className="w-4 h-4" /> : <Minimize2 className="w-4 h-4" />}
          </button>

          {/* Dark Mode Toggle */}
          <button
            onClick={onToggleDarkMode}
            title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="p-2 rounded-xl text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors border border-transparent dark:border-zinc-800/50"
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </header>
  );
};
