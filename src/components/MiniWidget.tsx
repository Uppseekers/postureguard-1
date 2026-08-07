import React from 'react';
import { Activity, Maximize2, ShieldAlert, Volume2, VolumeX } from 'lucide-react';
import { PostureMetrics } from '../types';

interface MiniWidgetProps {
  metrics: PostureMetrics;
  onExpand: () => void;
  isMuted: boolean;
  onToggleMute: () => void;
}

export const MiniWidget: React.FC<MiniWidgetProps> = ({
  metrics,
  onExpand,
  isMuted,
  onToggleMute,
}) => {
  return (
    <div className="fixed bottom-6 right-6 z-50 bg-[#0A0A0B] text-white rounded-2xl p-3.5 shadow-2xl border border-zinc-800 flex items-center gap-3 backdrop-blur-md">
      {/* Score Badge */}
      <div
        className={`w-11 h-11 rounded-xl flex items-center justify-center font-black text-base shadow-md ${
          metrics.score >= 82
            ? 'bg-emerald-500 text-black'
            : metrics.score >= 60
            ? 'bg-amber-500 text-black'
            : 'bg-rose-500 text-white animate-pulse'
        }`}
      >
        {metrics.score}
      </div>

      {/* Posture Status text */}
      <div className="pr-2">
        <div className="text-[9px] uppercase font-black tracking-[0.2em] text-zinc-500">
          ORTHOS.
        </div>
        <div className="text-xs font-black truncate max-w-[140px] uppercase text-white tracking-tight">
          {metrics.statusText}
        </div>
      </div>

      {/* Quick Mute */}
      <button
        onClick={onToggleMute}
        className="p-2 rounded-xl bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 text-zinc-300 transition-colors"
      >
        {isMuted ? <VolumeX className="w-4 h-4 text-zinc-500" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
      </button>

      {/* Expand Button */}
      <button
        onClick={onExpand}
        className="p-2 rounded-xl bg-white text-black hover:bg-zinc-200 font-bold transition-colors"
        title="Expand Full Dashboard"
      >
        <Maximize2 className="w-4 h-4" />
      </button>
    </div>
  );
};
