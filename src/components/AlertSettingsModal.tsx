import React from 'react';
import { Bell, Volume2, VolumeX, ShieldAlert, Sliders, X, Sparkles, Clock } from 'lucide-react';
import { AlertSettings } from '../types';
import { playPostureAlert } from '../utils/audioAlerts';

interface AlertSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: AlertSettings;
  onUpdateSettings: (newSettings: AlertSettings) => void;
}

export const AlertSettingsModal: React.FC<AlertSettingsModalProps> = ({
  isOpen,
  onClose,
  settings,
  onUpdateSettings,
}) => {
  if (!isOpen) return null;

  const handleTestSound = (soundType: AlertSettings['soundType']) => {
    playPostureAlert(soundType, settings.soundVolume);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
      <div className="bg-[#0A0A0B] rounded-2xl border border-zinc-800 shadow-2xl max-w-md w-full overflow-hidden text-white flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-5 border-b border-zinc-800 flex items-center justify-between bg-zinc-950 shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-emerald-500">
              <Bell className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-black uppercase tracking-tight text-white">
                ALERT PREFERENCES
              </h3>
              <p className="text-[10px] font-extrabold uppercase tracking-widest text-zinc-500">
                AUDIO & SENSITIVITY TUNE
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

        {/* Content */}
        <div className="p-6 space-y-5 text-xs overflow-y-auto flex-1">
          {/* Workstation Mode Selection */}
          <div className="space-y-2">
            <label className="font-bold text-zinc-300 block text-xs uppercase tracking-wider">
              Workstation Hardware Preset
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => onUpdateSettings({ ...settings, workstationMode: 'desktop' })}
                className={`p-3 rounded-xl border text-left transition-all ${
                  settings.workstationMode === 'desktop' || !settings.workstationMode
                    ? 'border-emerald-500 bg-emerald-500/10 text-emerald-400 font-extrabold'
                    : 'border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-white'
                }`}
              >
                <div className="text-xs uppercase tracking-wider font-bold">Desktop Monitor</div>
                <div className="text-[10px] text-zinc-500 mt-0.5">Standard eye-level screen setup</div>
              </button>
              <button
                type="button"
                onClick={() => onUpdateSettings({ ...settings, workstationMode: 'laptop_table' })}
                className={`p-3 rounded-xl border text-left transition-all ${
                  settings.workstationMode === 'laptop_table'
                    ? 'border-emerald-500 bg-emerald-500/10 text-emerald-400 font-extrabold'
                    : 'border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-white'
                }`}
              >
                <div className="text-xs uppercase tracking-wider font-bold">Laptop / Desk Table</div>
                <div className="text-[10px] text-zinc-500 mt-0.5">Lower screen angle compensation</div>
              </button>
            </div>
          </div>

          {/* Work Shift Goal Setting */}
          <div className="space-y-2">
            <label className="font-bold text-zinc-300 block text-xs uppercase tracking-wider flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-emerald-500" />
              Work Shift Target Goal
            </label>
            <div className="grid grid-cols-5 gap-1.5">
              {[0.5, 1, 2, 4, 8].map((hrs) => (
                <button
                  key={hrs}
                  type="button"
                  onClick={() => onUpdateSettings({ ...settings, targetShiftHours: hrs })}
                  className={`py-2 rounded-lg border text-center transition-all text-xs font-black ${
                    settings.targetShiftHours === hrs
                      ? 'border-emerald-500 bg-emerald-500 text-black'
                      : 'border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-white'
                  }`}
                >
                  {hrs === 0.5 ? '30m' : `${hrs}h`}
                </button>
              ))}
            </div>
            <p className="text-[10px] text-zinc-500">
              Sets your target focus session length. Work shift reports break down performance when reached.
            </p>
          </div>

          {/* Sound Enabled */}
          <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/60">
            <div>
              <span className="font-bold text-slate-800 dark:text-slate-200 block">
                Gentle Audio Alerts
              </span>
              <span className="text-slate-500 dark:text-slate-400 text-[11px]">
                Play soothing tone when slouching or hunching
              </span>
            </div>
            <button
              onClick={() => onUpdateSettings({ ...settings, soundEnabled: !settings.soundEnabled })}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                settings.soundEnabled ? 'bg-emerald-500' : 'bg-slate-300 dark:bg-slate-700'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  settings.soundEnabled ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          {/* Sound Type Selection */}
          {settings.soundEnabled && (
            <div className="space-y-2">
              <label className="font-bold text-slate-700 dark:text-slate-300 block">
                Chime Sound Profile
              </label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'zen_bell', label: 'Zen Singing Bowl' },
                  { id: 'marimba', label: 'Marimba Tap' },
                  { id: 'soft_ping', label: 'Soft Ping' },
                  { id: 'woodblock', label: 'Woodblock Knock' },
                ].map((s) => (
                  <button
                    key={s.id}
                    onClick={() => {
                      onUpdateSettings({ ...settings, soundType: s.id as any });
                      handleTestSound(s.id as any);
                    }}
                    className={`p-2.5 rounded-lg border text-left flex items-center justify-between transition-all ${
                      settings.soundType === s.id
                        ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 font-semibold'
                        : 'border-slate-200 dark:border-slate-700/60 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <span>{s.label}</span>
                    <Volume2 className="w-3.5 h-3.5 opacity-60 hover:opacity-100" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Sensitivity Setting */}
          <div className="space-y-2">
            <label className="font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
              <Sliders className="w-4 h-4 text-slate-500" />
              Tracking Sensitivity
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'relaxed', title: 'Relaxed', desc: 'Allows wider movement' },
                { id: 'standard', title: 'Standard', desc: 'Recommended default' },
                { id: 'sensitive', title: 'Sensitive', desc: 'Strict posture check' },
              ].map((sens) => (
                <button
                  key={sens.id}
                  onClick={() => onUpdateSettings({ ...settings, sensitivity: sens.id as any })}
                  className={`p-2.5 rounded-lg border text-center transition-all ${
                    settings.sensitivity === sens.id
                      ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-900 dark:text-indigo-200 font-bold'
                      : 'border-slate-200 dark:border-slate-700/60 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  <div className="text-xs">{sens.title}</div>
                  <div className="text-[10px] text-slate-400 mt-0.5">{sens.desc}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Visual Ambient Border Pulse */}
          <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/60">
            <div>
              <span className="font-bold text-slate-800 dark:text-slate-200 block">
                Visual Border Glow Pulse
              </span>
              <span className="text-slate-500 dark:text-slate-400 text-[11px]">
                Subtle screen edge highlight when posture degrades
              </span>
            </div>
            <button
              onClick={() => onUpdateSettings({ ...settings, visualPulseEnabled: !settings.visualPulseEnabled })}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                settings.visualPulseEnabled ? 'bg-emerald-500' : 'bg-slate-300 dark:bg-slate-700'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  settings.visualPulseEnabled ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          {/* Alert Cooldown Interval */}
          <div className="space-y-1.5">
            <div className="flex justify-between font-bold text-slate-700 dark:text-slate-300">
              <span>Alert Delay Interval</span>
              <span className="text-emerald-600 dark:text-emerald-400">
                {settings.alertCooldownSeconds}s delay
              </span>
            </div>
            <input
              type="range"
              min="3"
              max="20"
              value={settings.alertCooldownSeconds}
              onChange={(e) => onUpdateSettings({ ...settings, alertCooldownSeconds: parseInt(e.target.value) })}
              className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-emerald-600"
            />
            <p className="text-[10px] text-slate-400">
              Prevents alert fatigue by waiting {settings.alertCooldownSeconds} seconds before playing repeated nudges.
            </p>
          </div>
        </div>

        <div className="p-4 bg-zinc-950 border-t border-zinc-800 text-right shrink-0">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-black text-xs uppercase tracking-wider transition-all shadow-md cursor-pointer"
          >
            Save & Close
          </button>
        </div>
      </div>
    </div>
  );
};
