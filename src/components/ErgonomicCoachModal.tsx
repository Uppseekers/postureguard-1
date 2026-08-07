import React, { useState, useEffect } from 'react';
import {
  Bot,
  Brain,
  CheckCircle,
  Clock,
  Play,
  RotateCcw,
  Send,
  Sparkles,
  User,
  X,
  Zap,
  Laptop,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  BookOpen,
  HelpCircle,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import { ChatMessage, ErgonomicAnalysis, StretchRoutine, PostureRightWrongDiagnostic } from '../types';

interface ErgonomicCoachModalProps {
  isOpen: boolean;
  onClose: () => void;
  sessionDurationMinutes: number;
  goodPosturePercentage: number;
  slouchCount: number;
  forwardHeadCount: number;
  shoulderTiltCount: number;
  workstationMode?: 'desktop' | 'laptop_table';
  targetShiftHours?: number;
}

export const ErgonomicCoachModal: React.FC<ErgonomicCoachModalProps> = ({
  isOpen,
  onClose,
  sessionDurationMinutes,
  goodPosturePercentage,
  slouchCount,
  forwardHeadCount,
  shoulderTiltCount,
  workstationMode = 'desktop',
  targetShiftHours = 2,
}) => {
  const [activeTab, setActiveTab] = useState<'report' | 'laptop' | 'stretches' | 'chat'>('report');
  const [analysis, setAnalysis] = useState<ErgonomicAnalysis | null>(null);
  const [isLoadingAnalysis, setIsLoadingAnalysis] = useState(false);

  // Chat State
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content:
        'Hello! I am your AI Posture & Ergonomic Coach. Ask me anything about laptop table positioning, neck strain prevention, chair lumbar support, or custom stretches!',
      timestamp: Date.now(),
    },
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isSendingMessage, setIsSendingMessage] = useState(false);

  // Stretch Routine State
  const [stretchRoutine, setStretchRoutine] = useState<StretchRoutine | null>(null);
  const [isLoadingRoutine, setIsLoadingRoutine] = useState(false);
  const [timerSeconds, setTimerSeconds] = useState<number | null>(null);
  const [isTimerRunning, setIsTimerRunning] = useState(false);

  useEffect(() => {
    if (isOpen && activeTab === 'report' && !analysis) {
      fetchAnalysis();
    }
  }, [isOpen, activeTab]);

  const fetchAnalysis = async () => {
    setIsLoadingAnalysis(true);
    try {
      const res = await fetch('/api/ai/posture-coach', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionDurationMinutes,
          goodPosturePercentage,
          slouchCount,
          forwardHeadCount,
          shoulderTiltCount,
          workstationMode,
        }),
      });
      const data = await res.json();
      if (
        data.success &&
        data.analysis &&
        Array.isArray(data.analysis.keyObservations) &&
        Array.isArray(data.analysis.ergonomicAdjustments)
      ) {
        setAnalysis({
          scoreGrade: data.analysis.scoreGrade || 'B',
          summary: data.analysis.summary || 'Ergonomic analysis completed.',
          keyObservations: data.analysis.keyObservations,
          ergonomicAdjustments: data.analysis.ergonomicAdjustments,
          recommendedMicroBreak: data.analysis.recommendedMicroBreak || generateFallbackAnalysis().recommendedMicroBreak,
        });
      } else {
        setAnalysis(generateFallbackAnalysis());
      }
    } catch (e) {
      console.error('Failed to fetch AI posture analysis, using fallback:', e);
      setAnalysis(generateFallbackAnalysis());
    } finally {
      setIsLoadingAnalysis(false);
    }
  };

  const generateFallbackAnalysis = (): ErgonomicAnalysis => {
    let grade: 'A' | 'B' | 'C' | 'D' = 'A';
    if (goodPosturePercentage < 60) grade = 'D';
    else if (goodPosturePercentage < 75) grade = 'C';
    else if (goodPosturePercentage < 90) grade = 'B';

    return {
      scoreGrade: grade,
      summary: `You maintained upright posture for ${goodPosturePercentage}% of your ${sessionDurationMinutes}-minute session (${workstationMode === 'laptop_table' ? 'Laptop Table Mode' : 'Desktop Mode'}). ${
        slouchCount + forwardHeadCount > 0
          ? `Logged ${slouchCount} slouching and ${forwardHeadCount} forward head strain instances.`
          : 'Outstanding postural alignment consistency!'
      }`,
      keyObservations: [
        `Upright Posture Consistency: ${goodPosturePercentage}% of active work shift.`,
        slouchCount > 0
          ? `Slouching Instances: ${slouchCount} times flagged during shift.`
          : 'No major spinal slouching detected.',
        forwardHeadCount > 0
          ? `Forward Head Position: ${forwardHeadCount} instances (tech neck risk).`
          : 'Head position remained well-centered above shoulders.',
      ],
      ergonomicAdjustments: [
        {
          area: workstationMode === 'laptop_table' ? 'Laptop Display Elevation' : 'Monitor Elevation',
          suggestion:
            workstationMode === 'laptop_table'
              ? 'Raise laptop screen on a portable stand or books to bring display top to eye level.'
              : 'Position the top 1/3 of your primary display at eye level to reduce cervical tilt.',
        },
        {
          area: 'Lumbar & Seating Support',
          suggestion:
            'Adjust seat height so feet rest flat on floor with hips level or slightly higher than knees.',
        },
      ],
      recommendedMicroBreak: {
        title: 'Seated Spine Extension & Doorway Chest Opener',
        duration: '1 minute',
        instructions: [
          'Inhale deeply, interlace fingers overhead, and reach upward toward ceiling.',
          'Roll shoulders backward and downward away from your ears 5 times.',
          'Gently perform 5 chin tucks to neutralize neck curvature.',
        ],
      },
    };
  };

  // Right vs Wrong Diagnostics Generator
  const getRightWrongDiagnostics = (): PostureRightWrongDiagnostic => {
    const rights = [];
    const wrongs = [];

    // Right practices
    if (goodPosturePercentage >= 75) {
      rights.push({
        category: 'Spinal Alignment',
        title: 'High Postural Consistency',
        description: `Maintained optimal posture for ${goodPosturePercentage}% of your shift.`,
        impact: 'Reduces vertebral compression and keeps core engagement active.',
      });
    }
    if (shoulderTiltCount === 0) {
      rights.push({
        category: 'Symmetry',
        title: 'Balanced Shoulder Leveling',
        description: 'No significant left-right shoulder tilt detected.',
        impact: 'Prevents unilateral levator muscle tension and spinal twisting.',
      });
    }
    if (slouchCount < 3) {
      rights.push({
        category: 'Thoracic Core',
        title: 'Open Chest & Upright Thoracic Spine',
        description: 'Rarely collapsed forward into upper back slouching.',
        impact: 'Preserves full 100% lung expansion volume.',
      });
    }

    // Wrong practices & reasons
    if (forwardHeadCount > 0) {
      wrongs.push({
        category: 'Neck Biomechanics',
        title: 'Forward Head Protrusion (Tech Neck)',
        reason: `Flagged ${forwardHeadCount} instances of head leaning toward display.`,
        rootCause:
          workstationMode === 'laptop_table'
            ? 'Laptop display is positioned too low or text scaling is too small.'
            : 'Monitor is too far away or positioned below eye line.',
        fixSuggestion:
          workstationMode === 'laptop_table'
            ? 'Place laptop on an elevated riser stand or box, and zoom text to 125%.'
            : 'Move monitor closer (20-24 inches) and raise stand height by 2 inches.',
      });
    }

    if (slouchCount > 0) {
      wrongs.push({
        category: 'Lumbar Core',
        title: 'Upper Back & Lumbar Slouching',
        reason: `Flagged ${slouchCount} slouching incidents during work shift.`,
        rootCause:
          'Abdominal core fatigue or chair seat cushion tilting backward without lower back cushion.',
        fixSuggestion:
          'Place a small lumbar pillow behind your lower back and take a 30-second stand break.',
      });
    }

    if (shoulderTiltCount > 0) {
      wrongs.push({
        category: 'Shoulder Alignment',
        title: 'Uneven Shoulder Resting Height',
        reason: `Flagged ${shoulderTiltCount} shoulder asymmetry instances.`,
        rootCause: 'Leaning heavily on one armrest, desk edge, or elbow while typing.',
        fixSuggestion: 'Level both armrests to equal height and keep both elbows lightly supported.',
      });
    }

    return { rights, wrongs };
  };

  const diagnostics = getRightWrongDiagnostics();

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim() || isSendingMessage) return;

    const userMsg: ChatMessage = {
      id: String(Date.now()),
      role: 'user',
      content: inputMessage,
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, userMsg]);
    const currentQuery = inputMessage.trim();
    setInputMessage('');
    setIsSendingMessage(true);

    try {
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: currentQuery,
          history: messages.map((m) => ({ role: m.role, content: m.content })),
        }),
      });
      const data = await res.json();
      if (data.success && data.reply) {
        const assistantMsg: ChatMessage = {
          id: String(Date.now() + 1),
          role: 'assistant',
          content: data.reply,
          timestamp: Date.now(),
        };
        setMessages((prev) => [...prev, assistantMsg]);
      } else {
        const assistantMsg: ChatMessage = {
          id: String(Date.now() + 1),
          role: 'assistant',
          content: generateFallbackChatReply(currentQuery),
          timestamp: Date.now(),
        };
        setMessages((prev) => [...prev, assistantMsg]);
      }
    } catch (err) {
      console.error('Failed to send chat message:', err);
      const assistantMsg: ChatMessage = {
        id: String(Date.now() + 1),
        role: 'assistant',
        content: generateFallbackChatReply(currentQuery),
        timestamp: Date.now(),
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } finally {
      setIsSendingMessage(false);
    }
  };

  const generateFallbackChatReply = (query: string): string => {
    const q = query.toLowerCase();
    if (q.includes('laptop') || q.includes('table') || q.includes('desk')) {
      return `Here is how to optimize a Laptop / Desk Table setup:
1. Elevate the Laptop: Place laptop on a stand, box, or stack of books so screen top is at eye level.
2. External Keyboard & Mouse: Connect an external keyboard at elbow height so you don't hunch over the trackpad.
3. Seating Angle: Keep hips at or slightly above knee level with feet resting flat on the floor.`;
    }
    if (q.includes('neck') || q.includes('head') || q.includes('pain') || q.includes('strain')) {
      return `To relieve tech neck and cervical spine tension:
• Perform Chin Tucks: Pull head straight back as if making a double chin, hold 3 seconds, repeat 10 times.
• Upper Trap Stretch: Gently tilt ear toward shoulder while reaching opposite arm toward floor.
• Take 30-Second Micro-Breaks: Look away at an object 20 feet away every 20 minutes.`;
    }
    return `Great question regarding posture and ergonomics!
Key recommendations for long desk sessions:
1. Maintain 90° angles at knees, hips, and elbows.
2. Keep your chin parallel to floor rather than protruding forward toward the screen.
3. Take a 60-second movement or stretch break every 30 minutes to boost circulation and focus.`;
  };

  const loadStretchRoutine = async (targetArea: string) => {
    setIsLoadingRoutine(true);
    try {
      const res = await fetch('/api/ai/stretch-routine', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ targetArea }),
      });
      const data = await res.json();
      if (data.success && data.routine) {
        setStretchRoutine(data.routine);
      } else {
        setStretchRoutine(generateFallbackStretch(targetArea));
      }
    } catch (err) {
      console.error('Failed to load stretch routine:', err);
      setStretchRoutine(generateFallbackStretch(targetArea));
    } finally {
      setIsLoadingRoutine(false);
    }
  };

  const generateFallbackStretch = (area: string): StretchRoutine => {
    const areaTitle = area.charAt(0).toUpperCase() + area.slice(1);
    return {
      targetArea: `${areaTitle} Relief Routine`,
      totalDuration: '3 minutes',
      exercises: [
        {
          name: `${areaTitle} Release & Hold`,
          duration: '45 seconds',
          targetMuscle: `${areaTitle} Flexors`,
          description:
            'Sit upright in chair, lengthen spine, and gently tilt head or torso until mild release is felt.',
          tip: 'Breathe slowly and deeply through your nose. Do not force or bounce.',
        },
        {
          name: 'Seated Scapular Retraction',
          duration: '45 seconds',
          targetMuscle: 'Rhomboids & Mid Trapezius',
          description:
            'Squeeze shoulder blades together as if holding a pencil between them. Hold 5 seconds, repeat 8 times.',
          tip: 'Keep shoulders relaxed down away from ears while squeezing.',
        },
        {
          name: 'Thoracic Extension Stretch',
          duration: '45 seconds',
          targetMuscle: 'Upper Spine & Chest',
          description:
            'Place hands behind head, arch upper back over backrest gently, and open elbows wide.',
          tip: 'Focus on bending from upper back, not lower back lumbar curve.',
        },
      ],
    };
  };

  // Timer countdown hook for micro-stretches
  useEffect(() => {
    if (!isTimerRunning || timerSeconds === null) return;
    if (timerSeconds > 0) {
      const interval = setInterval(() => setTimerSeconds((prev) => (prev ? prev - 1 : 0)), 1000);
      return () => clearInterval(interval);
    } else {
      setIsTimerRunning(false);
    }
  }, [isTimerRunning, timerSeconds]);

  const startStretchTimer = (seconds: number) => {
    setTimerSeconds(seconds);
    setIsTimerRunning(true);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
      <div className="bg-[#0A0A0B] rounded-2xl border border-zinc-800 shadow-2xl max-w-3xl w-full h-[85vh] flex flex-col overflow-hidden text-white">
        {/* Header */}
        <div className="p-5 border-b border-zinc-800 flex items-center justify-between bg-zinc-950 shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-emerald-400">
              <Sparkles className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-black uppercase tracking-tight text-white">
                  AI ERGONOMIC COACH
                </h3>
                <span className="text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  {workstationMode === 'laptop_table' ? 'LAPTOP TABLE MODE' : 'DESKTOP MODE'}
                </span>
              </div>
              <p className="text-[10px] font-extrabold uppercase tracking-widest text-zinc-500">
                WORK SHIFT DIAGNOSTICS & ERGONOMIC GUIDANCE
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

        {/* Navigation Tabs */}
        <div className="flex border-b border-zinc-800 px-5 bg-zinc-950 shrink-0 text-xs font-black overflow-x-auto">
          <button
            onClick={() => setActiveTab('report')}
            className={`py-3.5 px-4 border-b-2 uppercase tracking-wider transition-all flex items-center gap-2 whitespace-nowrap ${
              activeTab === 'report'
                ? 'border-emerald-500 text-emerald-400'
                : 'border-transparent text-zinc-500 hover:text-zinc-300'
            }`}
          >
            <Brain className="w-4 h-4" />
            Shift Report & Diagnostics
          </button>
          <button
            onClick={() => setActiveTab('laptop')}
            className={`py-3.5 px-4 border-b-2 uppercase tracking-wider transition-all flex items-center gap-2 whitespace-nowrap ${
              activeTab === 'laptop'
                ? 'border-emerald-500 text-emerald-400'
                : 'border-transparent text-zinc-500 hover:text-zinc-300'
            }`}
          >
            <Laptop className="w-4 h-4" />
            Laptop Table Guide
          </button>
          <button
            onClick={() => setActiveTab('stretches')}
            className={`py-3.5 px-4 border-b-2 uppercase tracking-wider transition-all flex items-center gap-2 whitespace-nowrap ${
              activeTab === 'stretches'
                ? 'border-emerald-500 text-emerald-400'
                : 'border-transparent text-zinc-500 hover:text-zinc-300'
            }`}
          >
            <Zap className="w-4 h-4" />
            Micro-Stretches
          </button>
          <button
            onClick={() => setActiveTab('chat')}
            className={`py-3.5 px-4 border-b-2 uppercase tracking-wider transition-all flex items-center gap-2 whitespace-nowrap ${
              activeTab === 'chat'
                ? 'border-emerald-500 text-emerald-400'
                : 'border-transparent text-zinc-500 hover:text-zinc-300'
            }`}
          >
            <Bot className="w-4 h-4" />
            Gemini Assistant
          </button>
        </div>

        {/* Tab 1: AI Shift Report & Diagnostics */}
        {activeTab === 'report' && (
          <div className="flex-1 overflow-y-auto p-6 space-y-6 text-xs">
            <div className="flex items-center justify-between bg-zinc-900/60 p-3 rounded-xl border border-zinc-800">
              <span className="text-xs text-zinc-400 font-medium">
                Active shift duration: <strong className="text-white font-bold">{sessionDurationMinutes} mins</strong> / Target: <strong className="text-emerald-400 font-bold">{targetShiftHours * 60} mins</strong>
              </span>
              <button
                onClick={fetchAnalysis}
                disabled={isLoadingAnalysis}
                className="text-xs text-emerald-400 font-bold hover:underline flex items-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Refresh AI Analysis
              </button>
            </div>

            {isLoadingAnalysis ? (
              <div className="py-16 text-center space-y-3">
                <div className="w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto" />
                <p className="text-xs font-semibold text-zinc-400">
                  Gemini AI is analyzing your biomechanics & alignment telemetry...
                </p>
              </div>
            ) : analysis ? (
              <div className="space-y-6">
                {/* Score Grade Banner */}
                <div className="p-5 rounded-2xl bg-zinc-950 border border-zinc-800 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] uppercase font-black tracking-widest text-emerald-400">
                      Work Shift Ergonomic Grade
                    </span>
                    <h4 className="text-sm font-bold text-white mt-1 leading-relaxed">
                      {analysis.summary}
                    </h4>
                  </div>
                  <div className="w-14 h-14 rounded-2xl bg-emerald-500 text-black font-black text-3xl flex items-center justify-center shadow-lg shrink-0">
                    {analysis.scoreGrade}
                  </div>
                </div>

                {/* Right vs Wrong Diagnostics Table */}
                <div className="space-y-3">
                  <h4 className="text-xs font-black uppercase tracking-wider text-zinc-300 flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    Shift Posture Diagnostics: Right vs Wrong Reasons
                  </h4>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Rights Column */}
                    <div className="p-4 rounded-2xl bg-emerald-500/5 border border-emerald-500/20 space-y-3">
                      <div className="flex items-center gap-2 text-emerald-400 font-black text-xs uppercase tracking-wider">
                        <CheckCircle2 className="w-4 h-4" /> WHAT YOU DID RIGHT ({diagnostics.rights.length})
                      </div>
                      {diagnostics.rights.length > 0 ? (
                        diagnostics.rights.map((r, i) => (
                          <div key={i} className="p-3 rounded-xl bg-zinc-900 border border-emerald-500/30 space-y-1">
                            <span className="text-[9px] font-black uppercase tracking-widest text-emerald-400 block">
                              {r.category}
                            </span>
                            <div className="font-bold text-white text-xs">{r.title}</div>
                            <p className="text-zinc-300 text-[11px]">{r.description}</p>
                            <div className="text-[10px] text-zinc-400 italic">Impact: {r.impact}</div>
                          </div>
                        ))
                      ) : (
                        <p className="text-zinc-500 text-[11px] italic">Focus on posture consistency to build right habits.</p>
                      )}
                    </div>

                    {/* Wrongs Column */}
                    <div className="p-4 rounded-2xl bg-rose-500/5 border border-rose-500/20 space-y-3">
                      <div className="flex items-center gap-2 text-rose-400 font-black text-xs uppercase tracking-wider">
                        <XCircle className="w-4 h-4" /> WHAT WENT WRONG & REASONS ({diagnostics.wrongs.length})
                      </div>
                      {diagnostics.wrongs.length > 0 ? (
                        diagnostics.wrongs.map((w, i) => (
                          <div key={i} className="p-3 rounded-xl bg-zinc-900 border border-rose-500/30 space-y-2">
                            <div>
                              <span className="text-[9px] font-black uppercase tracking-widest text-rose-400 block">
                                {w.category}
                              </span>
                              <div className="font-bold text-white text-xs">{w.title}</div>
                            </div>
                            <div className="text-[11px] text-rose-300 font-medium">
                              ❌ <strong>Issue:</strong> {w.reason}
                            </div>
                            <div className="text-[11px] text-amber-300 bg-amber-500/10 p-2 rounded-lg border border-amber-500/20">
                              🔍 <strong>Root Cause:</strong> {w.rootCause}
                            </div>
                            <div className="text-[11px] text-emerald-300 bg-emerald-500/10 p-2 rounded-lg border border-emerald-500/20">
                              💡 <strong>Fix for Next Shift:</strong> {w.fixSuggestion}
                            </div>
                          </div>
                        ))
                      ) : (
                        <p className="text-emerald-400 text-[11px] font-bold">No posture violations detected during this shift!</p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Key Observations */}
                <div className="space-y-2">
                  <h4 className="font-black text-zinc-300 uppercase tracking-wider text-[11px]">
                    Detailed Telemetry Breakdown
                  </h4>
                  <div className="grid gap-2">
                    {(analysis.keyObservations || []).map((obs, idx) => (
                      <div
                        key={idx}
                        className="p-3 rounded-xl bg-zinc-950 border border-zinc-800 flex items-start gap-2.5 text-zinc-300"
                      >
                        <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{obs}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Workstation Adjustments */}
                <div className="space-y-2">
                  <h4 className="font-black text-zinc-300 uppercase tracking-wider text-[11px]">
                    Recommended Hardware & Desk Setup
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                    {(analysis.ergonomicAdjustments || []).map((adj, idx) => (
                      <div
                        key={idx}
                        className="p-3.5 rounded-xl bg-zinc-950 border border-zinc-800 space-y-1"
                      >
                        <span className="font-bold text-emerald-400 block">{adj.area}</span>
                        <p className="text-zinc-300 leading-normal text-[11px]">{adj.suggestion}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-12 text-zinc-500">
                Click Refresh to generate your personalized AI Posture Assessment.
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Laptop Table Guide */}
        {activeTab === 'laptop' && (
          <div className="flex-1 overflow-y-auto p-6 space-y-6 text-xs">
            <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-2">
              <div className="flex items-center gap-2 text-emerald-400 font-black uppercase text-xs">
                <Laptop className="w-4 h-4" />
                HOW TO ACHIEVE OPTIMAL POSTURE ON A LAPTOP / DESK TABLE
              </div>
              <p className="text-zinc-300 text-xs leading-relaxed">
                Working directly on a laptop table (or low desk) forces your neck to tilt downward because the keyboard and screen are connected. Here is how to achieve the best ergonomic alignment:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-3">
                <div className="font-black text-white uppercase tracking-wider text-xs flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-emerald-500 text-black flex items-center justify-center font-black">1</span>
                  Elevate Laptop Screen Height
                </div>
                <p className="text-zinc-400 text-[11px] leading-relaxed">
                  Use a portable laptop riser stand or a stack of sturdy books to lift the top third of your laptop screen to horizontal eye level.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-3">
                <div className="font-black text-white uppercase tracking-wider text-xs flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-emerald-500 text-black flex items-center justify-center font-black">2</span>
                  Use External Keyboard & Mouse
                </div>
                <p className="text-zinc-400 text-[11px] leading-relaxed">
                  When the laptop is elevated, connect a compact wireless keyboard and mouse resting at desk height so your shoulders stay relaxed at 90°.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-3">
                <div className="font-black text-white uppercase tracking-wider text-xs flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-emerald-500 text-black flex items-center justify-center font-black">3</span>
                  Enable Laptop Mode Preset
                </div>
                <p className="text-zinc-400 text-[11px] leading-relaxed">
                  In PostureGuard alert preferences, switch to <strong>Laptop / Desk Table Mode</strong>. This adjusts algorithm thresholds for lower screen angles.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-3">
                <div className="font-black text-white uppercase tracking-wider text-xs flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-emerald-500 text-black flex items-center justify-center font-black">4</span>
                  Increase Text Scaling to 125%
                </div>
                <p className="text-zinc-400 text-[11px] leading-relaxed">
                  Small displays make users lean forward ("Tech Neck") to read code. Increase display resolution zoom so text is effortless to view from 24 inches away.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Micro-Stretches */}
        {activeTab === 'stretches' && (
          <div className="flex-1 overflow-y-auto p-6 space-y-5 text-xs">
            <div>
              <h4 className="font-bold text-zinc-300 text-xs uppercase tracking-wider mb-2">
                Select Your Tension Focus Area:
              </h4>
              <div className="flex flex-wrap gap-2">
                {[
                  { id: 'neck', label: 'Neck & Tech Neck' },
                  { id: 'shoulders', label: 'Upper Back & Shoulders' },
                  { id: 'lower-back', label: 'Lower Back & Spine' },
                  { id: 'wrists', label: 'Wrists & Forearms' },
                ].map((area) => (
                  <button
                    key={area.id}
                    onClick={() => loadStretchRoutine(area.id)}
                    className="px-3.5 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 font-bold text-zinc-300 border border-zinc-800 transition-all text-xs"
                  >
                    {area.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Active Stretch Timer */}
            {timerSeconds !== null && (
              <div className="p-4 rounded-xl bg-emerald-500 text-black flex items-center justify-between shadow-lg">
                <div className="flex items-center gap-3">
                  <Clock className="w-6 h-6 animate-pulse" />
                  <div>
                    <div className="font-black text-sm">Desk Stretch Timer</div>
                    <div className="text-xs font-bold opacity-90">
                      {isTimerRunning ? 'Hold position gently...' : 'Timer Complete! Take a deep breath.'}
                    </div>
                  </div>
                </div>
                <div className="text-2xl font-black font-mono bg-black/20 px-4 py-1.5 rounded-lg">
                  {timerSeconds}s
                </div>
              </div>
            )}

            {isLoadingRoutine ? (
              <div className="py-12 text-center text-zinc-500 font-medium">
                Loading stretch routine from Gemini...
              </div>
            ) : stretchRoutine ? (
              <div className="space-y-3">
                <h4 className="font-bold text-white text-sm">
                  {stretchRoutine.targetArea} Desk Routine ({stretchRoutine.totalDuration})
                </h4>
                {(stretchRoutine?.exercises || []).map((ex, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="font-black text-white text-sm">
                          {idx + 1}. {ex.name}
                        </span>
                        <span className="ml-2 text-[10px] font-black px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                          {ex.targetMuscle}
                        </span>
                      </div>
                      <button
                        onClick={() => startStretchTimer(45)}
                        className="px-3 py-1.5 rounded-lg bg-emerald-500 text-black font-black text-xs flex items-center gap-1 shadow-sm"
                      >
                        <Play className="w-3.5 h-3.5" /> Start 45s Timer
                      </button>
                    </div>
                    <p className="text-zinc-300 leading-relaxed text-xs">{ex.description}</p>
                    <div className="text-[11px] text-amber-400 font-semibold">
                      💡 Pro Tip: {ex.tip}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 text-zinc-500 text-center">
                Select a tension area above to load a guided micro-stretch routine.
              </div>
            )}
          </div>
        )}

        {/* Tab 4: AI Chat */}
        {activeTab === 'chat' && (
          <div className="flex-1 flex flex-col min-h-0 bg-zinc-950">
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex items-start gap-2.5 max-w-[85%] ${
                    m.role === 'user' ? 'ml-auto flex-row-reverse' : ''
                  }`}
                >
                  <div
                    className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                      m.role === 'user'
                        ? 'bg-zinc-800 text-white'
                        : 'bg-emerald-500 text-black font-black'
                    }`}
                  >
                    {m.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                  </div>
                  <div
                    className={`p-3 rounded-2xl text-xs leading-relaxed whitespace-pre-wrap ${
                      m.role === 'user'
                        ? 'bg-emerald-500 text-black font-bold rounded-tr-none'
                        : 'bg-zinc-900 text-zinc-200 border border-zinc-800 rounded-tl-none shadow-xs'
                    }`}
                  >
                    {m.content}
                  </div>
                </div>
              ))}
              {isSendingMessage && (
                <div className="flex items-center gap-2 text-xs text-zinc-400 font-medium">
                  <Bot className="w-4 h-4 text-emerald-400 animate-spin" />
                  Posture Assistant is typing...
                </div>
              )}
            </div>

            <form
              onSubmit={handleSendMessage}
              className="p-3 bg-zinc-900 border-t border-zinc-800 flex items-center gap-2"
            >
              <input
                type="text"
                placeholder="Ask about laptop table setup, neck pain, chair settings..."
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                className="flex-1 py-2 px-3.5 rounded-xl border border-zinc-800 bg-zinc-950 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-emerald-500"
              />
              <button
                type="submit"
                disabled={!inputMessage.trim() || isSendingMessage}
                className="p-2 rounded-xl bg-emerald-500 text-black font-black disabled:opacity-50 transition-all shadow-sm"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
