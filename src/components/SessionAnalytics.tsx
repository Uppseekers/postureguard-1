import React from 'react';
import { Award, BarChart3, BookOpen, Calendar, CheckCircle2, Clock, Flame, Heart, Mail, ShieldAlert, History, Sparkles } from 'lucide-react';
import { HistoricalSession, SessionStats } from '../types';

interface SessionAnalyticsProps {
  sessionStats: SessionStats;
  history: HistoricalSession[];
  onResetSession: () => void;
  targetShiftHours?: number;
  workstationMode?: 'desktop' | 'laptop_table';
  onOpenCoach?: () => void;
  onOpenTerms?: () => void;
  onOpenEodModal?: () => void;
}

export const SessionAnalytics: React.FC<SessionAnalyticsProps> = ({
  sessionStats,
  history,
  onResetSession,
  targetShiftHours = 2,
  workstationMode = 'desktop',
  onOpenCoach,
  onOpenTerms,
  onOpenEodModal,
}) => {
  const formatTime = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins}m ${secs < 10 ? '0' : ''}${secs}s`;
  };

  const targetShiftSeconds = targetShiftHours * 3600;
  const shiftProgressPct = Math.min(
    100,
    Math.round((sessionStats.durationSeconds / Math.max(1, targetShiftSeconds)) * 100)
  );

  const goodPosturePercentage =
    sessionStats.durationSeconds > 0
      ? Math.round((sessionStats.goodPostureSeconds / sessionStats.durationSeconds) * 100)
      : 100;

  // Render SVG Sparkline / Posture History Graph
  const historyPoints = sessionStats.scoresHistory.slice(-30);
  const svgWidth = 400;
  const svgHeight = 80;

  const pathData = historyPoints
    .map((point, idx) => {
      const x = (idx / Math.max(1, historyPoints.length - 1)) * svgWidth;
      const y = svgHeight - (point.score / 100) * svgHeight;
      return `${idx === 0 ? 'M' : 'L'} ${x} ${y}`;
    })
    .join(' ');

  return (
    <div className="bg-[#0A0A0B] dark:bg-[#0A0A0B] rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6 shadow-sm space-y-6">
      <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800/80 pb-4">
        <div className="flex items-center gap-2.5">
          <BarChart3 className="w-5 h-5 text-emerald-500" />
          <div>
            <h2 className="text-[10px] font-black uppercase tracking-[0.35em] text-zinc-500">
              SYSTEM ANALYTICS LOGS
            </h2>
            <p className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
              Session Metrics & History
            </p>
          </div>
        </div>
        <button
          onClick={onResetSession}
          className="text-xs font-black uppercase tracking-wider px-3 py-1.5 rounded-lg bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800 transition-colors"
        >
          Reset
        </button>
      </div>

      {/* Work Shift Goal Progress Bar */}
      <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-2">
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <span className="font-extrabold uppercase tracking-wider text-zinc-300">
              WORK SHIFT GOAL
            </span>
            <span className="text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              {workstationMode === 'laptop_table' ? 'LAPTOP TABLE' : 'DESKTOP'}
            </span>
          </div>
          <span className="font-black text-emerald-400 font-mono">
            {formatTime(sessionStats.durationSeconds)} / {targetShiftHours}h ({shiftProgressPct}%)
          </span>
        </div>
        <div className="w-full h-2.5 bg-zinc-900 rounded-full overflow-hidden border border-zinc-800">
          <div
            className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400 rounded-full transition-all duration-500"
            style={{ width: `${shiftProgressPct}%` }}
          />
        </div>
        <div className="flex items-center justify-between text-[10px] text-zinc-500 pt-0.5">
          <span>Target Work Duration: {targetShiftHours} Hours</span>
          <span>{shiftProgressPct >= 100 ? '🎉 Shift Goal Achieved!' : `${Math.max(0, Math.round((targetShiftSeconds - sessionStats.durationSeconds) / 60))} mins remaining`}</span>
        </div>
      </div>

      {/* Summary Stat Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="p-4 rounded-xl bg-zinc-100 dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800">
          <div className="text-[9px] font-extrabold uppercase tracking-widest text-zinc-500 mb-1 flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5" /> Session
          </div>
          <div className="text-xl font-black text-slate-900 dark:text-white tracking-tight">
            {formatTime(sessionStats.durationSeconds)}
          </div>
        </div>

        <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
          <div className="text-[9px] font-extrabold uppercase tracking-widest text-emerald-500 mb-1 flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5" /> Ratio
          </div>
          <div className="text-xl font-black text-emerald-400 tracking-tight">
            {goodPosturePercentage}%
          </div>
        </div>

        <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20">
          <div className="text-[9px] font-extrabold uppercase tracking-widest text-amber-500 mb-1 flex items-center gap-1.5">
            <ShieldAlert className="w-3.5 h-3.5" /> Nudges
          </div>
          <div className="text-xl font-black text-amber-400 tracking-tight">
            {sessionStats.slouchCount + sessionStats.forwardHeadCount}
          </div>
        </div>

        <div className="p-4 rounded-xl bg-purple-500/10 border border-purple-500/20">
          <div className="text-[9px] font-extrabold uppercase tracking-widest text-purple-400 mb-1 flex items-center gap-1.5">
            <Flame className="w-3.5 h-3.5" /> Streak
          </div>
          <div className="text-xl font-black text-purple-300 tracking-tight">
            {Math.round(sessionStats.goodPostureSeconds / 60)}m
          </div>
        </div>
      </div>

      {/* Live Trend Graph */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-[10px] font-extrabold uppercase tracking-widest text-zinc-500">
          <span>POSTURE ALIGNMENT TREND</span>
          <span className="text-zinc-600">30 SNAPSHOTS</span>
        </div>
        <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 text-white overflow-hidden relative">
          {historyPoints.length > 1 ? (
            <svg
              viewBox={`0 0 ${svgWidth} ${svgHeight}`}
              className="w-full h-20 stroke-emerald-500 fill-none"
            >
              <path d={pathData} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          ) : (
            <div className="h-20 flex items-center justify-center text-xs font-bold uppercase tracking-wider text-zinc-600">
              Gathering posture timeline data...
            </div>
          )}
        </div>
      </div>

      {/* Historical Sessions Table */}
      {history.length > 0 && (
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-widest text-zinc-500">
            <History className="w-3.5 h-3.5 text-zinc-500" />
            <span>RECENT WORKDAY LOGS</span>
          </div>
          <div className="border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden text-xs">
            <div className="grid grid-cols-4 bg-zinc-100 dark:bg-zinc-900 p-3 font-extrabold text-[10px] uppercase tracking-wider text-zinc-500 border-b border-zinc-200 dark:border-zinc-800">
              <span>Date</span>
              <span>Duration</span>
              <span>Upright %</span>
              <span>Score</span>
            </div>
            {history.slice(-5).reverse().map((h, i) => (
              <div
                key={i}
                className="grid grid-cols-4 p-3 border-b border-zinc-100 dark:border-zinc-800/60 font-semibold text-slate-800 dark:text-zinc-200"
              >
                <span>{h.date}</span>
                <span>{h.durationMinutes} mins</span>
                <span className="font-extrabold text-emerald-500">
                  {h.goodPosturePercentage}%
                </span>
                <span className="font-extrabold">{h.averageScore}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Highlighted EOD Family Share Banner */}
      <div className="p-4 rounded-xl bg-gradient-to-r from-rose-950/40 via-zinc-950 to-emerald-950/40 border border-rose-500/30 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-rose-500/20 text-rose-400">
              <Heart className="w-4 h-4 fill-rose-500/30" />
            </div>
            <span className="text-xs font-black uppercase tracking-wider text-rose-300">
              Family Reassurance & EOD Dispatch
            </span>
          </div>
          <span className="text-[10px] font-mono text-emerald-400 px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20">
            AUTO-EOD READY
          </span>
        </div>
        <p className="text-xs text-zinc-300 leading-relaxed">
          Share today's <strong>End of Day Posture Report</strong> with your son or daughter so they know you protected your spine during today's work shift.
        </p>
        <button
          onClick={onOpenEodModal}
          className="w-full p-3 rounded-xl bg-gradient-to-r from-rose-500 to-rose-600 hover:from-rose-400 hover:to-rose-500 text-white font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-rose-500/20 transition-all cursor-pointer"
        >
          <Mail className="w-4 h-4" />
          <span>Share EOD Report with Kid</span>
        </button>
      </div>

      {/* Quick Action Navigation */}
      <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <button
          onClick={onOpenCoach}
          className="p-3 rounded-xl bg-emerald-500 text-black font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-emerald-400 transition-all shadow-sm"
        >
          <Sparkles className="w-4 h-4" />
          Shift Diagnostics & Right/Wrongs
        </button>

        <button
          onClick={onOpenTerms}
          className="p-3 rounded-xl bg-zinc-900 text-zinc-200 font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 border border-zinc-800 hover:text-white hover:bg-zinc-800 transition-all"
        >
          <BookOpen className="w-4 h-4 text-emerald-400" />
          Term Awareness & Knowledge
        </button>
      </div>
    </div>
  );
};
