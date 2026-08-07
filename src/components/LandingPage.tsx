import React from 'react';
import {
  Activity,
  AlertCircle,
  Award,
  BarChart2,
  CheckCircle2,
  Clock,
  Compass,
  Dumbbell,
  Heart,
  HelpCircle,
  Info,
  Lock,
  Mail,
  Play,
  Send,
  Shield,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react';

interface LandingPageProps {
  onStartSession: () => void;
  onOpenCoach: () => void;
  onOpenTerms: () => void;
  onOpenEodModal: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onStartSession,
  onOpenCoach,
  onOpenTerms,
  onOpenEodModal,
}) => {
  return (
    <div className="space-y-16 pb-16 text-slate-900 dark:text-slate-100">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-zinc-900 via-zinc-950 to-[#0A0A0B] border border-zinc-800 p-8 sm:p-12 md:p-16 text-white shadow-2xl">
        {/* Ambient glow background */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-64 bg-emerald-500/10 blur-[120px] pointer-events-none rounded-full" />

        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-8">
          {/* Heartfelt Origin Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-bold tracking-wide uppercase shadow-inner">
            <Heart className="w-4 h-4 text-rose-400 fill-rose-500/20" />
            <span>Inspired by a Father's Fight with Chronic Back Pain</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.1] text-white">
            1 Hour of Gym Cannot Undo <br />
            <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
              10 Hours of Micro-Slouching.
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-zinc-300 max-w-2xl mx-auto font-normal leading-relaxed">
            Strength training builds superficial muscle, but continuous desk work deconditions deep spinal stabilizers.
            <strong> PostureGuard</strong> is your silent AI vision guardian that monitors your spine, cervical angle, and shoulder symmetry in real-time — without uploading a single frame.
          </p>

          {/* Primary Call To Actions */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button
              onClick={onStartSession}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-black font-black text-sm uppercase tracking-wider transition-all transform hover:-translate-y-0.5 shadow-xl shadow-emerald-500/25 flex items-center justify-center gap-3 cursor-pointer group"
            >
              <Play className="w-5 h-5 fill-black group-hover:scale-110 transition-transform" />
              <span>Launch Live Posture Tracker</span>
            </button>

            <button
              onClick={onOpenCoach}
              className="w-full sm:w-auto px-6 py-4 rounded-2xl bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-700 font-bold text-sm tracking-wide transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-emerald-400" />
              <span>Ask AI Ergonomic Coach</span>
            </button>
          </div>

          {/* Key USP Quick Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-8 border-t border-zinc-800/80 text-left">
            <div className="p-3.5 rounded-xl bg-zinc-900/60 border border-zinc-800/60">
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase tracking-wider">
                <Lock className="w-4 h-4" />
                <span>100% Private</span>
              </div>
              <p className="text-[11px] text-zinc-400 mt-1">Zero video upload. On-device browser vision only.</p>
            </div>

            <div className="p-3.5 rounded-xl bg-zinc-900/60 border border-zinc-800/60">
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase tracking-wider">
                <Activity className="w-4 h-4" />
                <span>Sub-degree Precision</span>
              </div>
              <p className="text-[11px] text-zinc-400 mt-1">Tracks neck, shoulder tilt & thoracic slouch ratio.</p>
            </div>

            <div className="p-3.5 rounded-xl bg-zinc-900/60 border border-zinc-800/60">
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4" />
                <span>No Rigid Braces</span>
              </div>
              <p className="text-[11px] text-zinc-400 mt-1">Trains natural neuromuscular memory micro-nudges.</p>
            </div>

            <div className="p-3.5 rounded-xl bg-zinc-900/60 border border-zinc-800/60">
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase tracking-wider">
                <Zap className="w-4 h-4" />
                <span>Zero Latency</span>
              </div>
              <p className="text-[11px] text-zinc-400 mt-1">Subtle ambient chime alerts keep you in flow state.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. The Heartfelt Origin Story */}
      <section className="bg-zinc-950 border border-zinc-800 rounded-3xl p-8 sm:p-10 space-y-6 text-white shadow-xl relative overflow-hidden">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-400">
            <Heart className="w-6 h-6 fill-rose-500/20" />
          </div>
          <div>
            <h2 className="text-xs font-black uppercase tracking-[0.2em] text-rose-400">Personal Backstory</h2>
            <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
              Why I Built PostureGuard: A Son's Story
            </h3>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center pt-2">
          <div className="md:col-span-8 space-y-4 text-zinc-300 text-sm leading-relaxed">
            <p>
              Growing up, I watched my father suffer through excruciating, recurring lower back spasms and severe neck stiffness. Over decades of long, dedicated desk work, his spine paid the quiet price. I remember driving him to endless physiotherapy appointments, watching him undergo painful traction therapy, back extension drills, and anti-inflammatory injections.
            </p>
            <p>
              Yet, despite thousands of dollars and hundreds of rehab hours, his pain kept returning. The reason was painfully simple: <strong className="text-white">45 minutes of daily physiotherapy could never win against 10 hours of daily micro-slouching at his computer.</strong> Within 20 minutes of sitting down to work, his body would unconsciously collapse into a forward neck and slumped shoulders.
            </p>
            <p className="text-emerald-300 font-semibold italic bg-emerald-950/40 border-l-2 border-emerald-500 p-3 rounded-r-xl">
              "He didn't need another uncomfortable physical brace or more evening exercises. He needed an active, gentle guardian that protected him *during* the long work hours where habits compound."
            </p>
            <p>
              That realization inspired PostureGuard. Built with browser-native AI, it acts as a silent guardian for anyone sitting at a desk — providing subtle, respectful nudges the instant posture deteriorates, preserving spinal longevity before damage becomes irreversible.
            </p>
          </div>

          <div className="md:col-span-4 bg-zinc-900/90 border border-zinc-800 rounded-2xl p-6 space-y-4 text-center">
            <div className="w-16 h-16 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-400 flex items-center justify-center mx-auto text-xl font-bold">
              👨‍👦
            </div>
            <div className="space-y-1">
              <h4 className="font-bold text-white text-base">From Rehab to Real-Time Prevention</h4>
              <p className="text-xs text-zinc-400">
                Shifted from reactive physiotherapy to active, continuous, micro-correction monitoring.
              </p>
            </div>
            <div className="pt-2 border-t border-zinc-800 text-[11px] font-mono text-emerald-400 flex items-center justify-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              <span>Used daily by long-hour knowledge workers</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. The "Gym Myth" & Active Passive Monitoring */}
      <section className="space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-black uppercase tracking-wider">
            <Dumbbell className="w-4 h-4 text-amber-400" />
            <span>Biomechanical Truth</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900 dark:text-white">
            The "Strength Training" Myth: Why Gym Alone Isn't Enough
          </h2>
          <p className="text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
            Many believe that lifting weights or doing back extensions 3 times a week immunizes them against desk posture damage. Here is why biomechanics proves otherwise:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 space-y-4 text-white">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center font-black">
              1:10
            </div>
            <h3 className="text-lg font-bold text-white">The Time Deficit</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              45 minutes of evening workouts cannot outweigh 10 hours (600 minutes) of static slouching. Superficial gym muscle strength collapses under hours of sustained static posture.
            </p>
          </div>

          <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 space-y-4 text-white">
            <div className="w-10 h-10 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 flex items-center justify-center font-black">
              185%
            </div>
            <h3 className="text-lg font-bold text-white">Viscoelastic Creep</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              When spinal ligaments are stretched under static load for hours, they lose elastic tension (ligament creep). Your spine remains deformed even after you stand up from your chair.
            </p>
          </div>

          <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 space-y-4 text-white">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center font-black">
              100%
            </div>
            <h3 className="text-lg font-bold text-white">Active Micro-Monitoring</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Continuous monitoring during work hours builds automatic neuromuscular reflex cues. You correct your posture *before* ligaments overstretch and disc pressure spikes.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Sub-Degree Scientific Anatomy Breakdown */}
      <section className="bg-zinc-950 border border-zinc-800 rounded-3xl p-8 sm:p-12 space-y-10 text-white">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="px-3 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-black uppercase tracking-widest">
            Spinal Science & Anatomy
          </span>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
            How Posture Affects Your Spine & Overall Physiology
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400">
            A comprehensive breakdown of biomechanical loads on your Cervical, Thoracic, and Lumbar spine during extended sitting.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Tech Neck Physics */}
          <div className="p-6 rounded-2xl bg-zinc-900/80 border border-zinc-800 space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-widest">Cervical Spine (C1-C7)</span>
                <span className="px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 text-[10px] font-bold">Tech Neck</span>
              </div>
              <h3 className="text-xl font-black text-white">Head Load Multiplier</h3>
              <p className="text-xs text-zinc-300 leading-relaxed">
                Your head weighs 10-12 lbs in neutral position. For every inch your head shifts forward:
              </p>
              <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-800 space-y-2 text-xs font-mono">
                <div className="flex justify-between text-zinc-400"><span>0° Neutral Tilt:</span> <span className="text-emerald-400 font-bold">10 - 12 lbs</span></div>
                <div className="flex justify-between text-zinc-400"><span>15° Forward Tilt:</span> <span className="text-amber-400 font-bold">27 lbs load</span></div>
                <div className="flex justify-between text-zinc-400"><span>30° Forward Tilt:</span> <span className="text-amber-500 font-bold">40 lbs load</span></div>
                <div className="flex justify-between text-zinc-400"><span>45° Forward Tilt:</span> <span className="text-rose-400 font-bold">49 lbs load</span></div>
              </div>
            </div>
            <p className="text-[11px] text-zinc-400 italic border-t border-zinc-800 pt-3">
              Consequences: Occipital tension headaches, suboccipital nerve pinching, premature cervical disc erosion.
            </p>
          </div>

          {/* Thoracic Kyphosis & Lung Capacity */}
          <div className="p-6 rounded-2xl bg-zinc-900/80 border border-zinc-800 space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-widest">Thoracic Spine (T1-T12)</span>
                <span className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 text-[10px] font-bold">Lung Capacity</span>
              </div>
              <h3 className="text-xl font-black text-white">30% Diaphragm Restriction</h3>
              <p className="text-xs text-zinc-300 leading-relaxed">
                Slumping compresses the chest cavity, depressing the sternum and restricting intercostal rib movement.
              </p>
              <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-800 space-y-2 text-xs font-mono">
                <div className="flex justify-between text-zinc-400"><span>Upright Expansion:</span> <span className="text-emerald-400 font-bold">100% O2 Flow</span></div>
                <div className="flex justify-between text-zinc-400"><span>Slumped Chest:</span> <span className="text-rose-400 font-bold">-30% Lung Capacity</span></div>
                <div className="flex justify-between text-zinc-400"><span>Brain Oxygenation:</span> <span className="text-amber-400 font-bold">Reduced Focus</span></div>
              </div>
            </div>
            <p className="text-[11px] text-zinc-400 italic border-t border-zinc-800 pt-3">
              Consequences: Midday brain fog, chronic fatigue, shallow chest breathing, upper back burning.
            </p>
          </div>

          {/* Lumbar Lordosis & Intra-Discal Pressure */}
          <div className="p-6 rounded-2xl bg-zinc-900/80 border border-zinc-800 space-y-4 flex flex-col justify-between md:col-span-2 lg:col-span-1">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-widest">Lumbar Spine (L1-L5)</span>
                <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[10px] font-bold">Disc Herniation</span>
              </div>
              <h3 className="text-xl font-black text-white">185% Pressure Spikes</h3>
              <p className="text-xs text-zinc-300 leading-relaxed">
                Slumping flattens the natural lumbar lordotic curve, shifting load directly onto L4-L5 gelatinous disc centers.
              </p>
              <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-800 space-y-2 text-xs font-mono">
                <div className="flex justify-between text-zinc-400"><span>Standing Neutral:</span> <span className="text-emerald-400 font-bold">100% Baseline</span></div>
                <div className="flex justify-between text-zinc-400"><span>Sitting Ergonomic:</span> <span className="text-emerald-300 font-bold">140% Load</span></div>
                <div className="flex justify-between text-zinc-400"><span>Sitting Slouched:</span> <span className="text-rose-400 font-bold">185% Max Pressure</span></div>
              </div>
            </div>
            <p className="text-[11px] text-zinc-400 italic border-t border-zinc-800 pt-3">
              Consequences: Sciatica, lumbar disc bulge, nerve impingement, chronic lower back spasms.
            </p>
          </div>
        </div>

        {/* Why Physical Posture Harnesses/Braces Fail */}
        <div className="p-6 sm:p-8 rounded-2xl bg-rose-950/20 border border-rose-900/50 space-y-4">
          <div className="flex items-center gap-3">
            <AlertCircle className="w-6 h-6 text-rose-400" />
            <h3 className="text-lg font-bold text-rose-200">Why Rigid Physical Posture Harnesses & Braces Fail</h3>
          </div>
          <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
            Many people try wearing elastic physical posture harnesses or rigid braces while working. Medical research shows these devices cause <strong className="text-white">muscle atrophy and dependency</strong>. Because the harness artificially holds your frame, your postural stabilizer muscles (rhomboids, serratus anterior, deep cervical flexors) stop firing completely. When you remove the brace, your posture collapses even worse. PostureGuard trains your <strong>nervous system and muscular awareness naturally</strong> without passive crutches.
          </p>
        </div>
      </section>

      {/* 5. Unique Value Propositions (USPs) */}
      <section className="space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-black uppercase tracking-wider">
            <Award className="w-4 h-4" />
            <span>Why PostureGuard is Different</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900 dark:text-white">
            Architected for Privacy, Precision & Seamless Workflow
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-3 text-white">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center">
              <Lock className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-black">100% On-Device Browser Privacy</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Your camera feed never leaves your local browser sandbox. PostureGuard uses WebAssembly-compiled MediaPipe landmark models locally on your GPU/CPU. Zero server calls, zero video recording.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-3 text-white">
            <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 flex items-center justify-center">
              <Compass className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-black">Sub-Degree Telemetry Calibration</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Custom baseline calibration captures your unique sitting height, neck angle, and shoulder structure in 3 seconds, ensuring zero false alarms when taking a drink or leaning back.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-3 text-white">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center">
              <BarChart2 className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-black">Non-Intrusive Ambient Nudges</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Select soft Zen Bell, Marimba, or Woodblock audio tones with intelligent alert cooldowns. Keeps you in deep flow state while prompting natural self-corrections.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-3 text-white">
            <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-400 flex items-center justify-center">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-black">AI Ergonomic Coach & Micro-Stretches</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Get personalized workplace setup advice, monitor height adjustments, and guided 1-minute desk stretches tailored specifically to your shift duration.
            </p>
          </div>
        </div>
      </section>

      {/* 6. The Core Emotional Selling Point: EOD Family Dispatch */}
      <section className="bg-gradient-to-r from-rose-950/60 via-zinc-950 to-emerald-950/60 border border-rose-500/30 rounded-3xl p-8 sm:p-12 text-white space-y-6 shadow-2xl relative overflow-hidden">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-rose-500/20 border border-rose-500/40 text-rose-400">
            <Heart className="w-6 h-6 fill-rose-500/30 animate-pulse" />
          </div>
          <div>
            <span className="text-xs font-black uppercase tracking-[0.25em] text-rose-400">Family Health & Peace of Mind</span>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
              Automated 7:00 PM Daily EOD Kid Posture Dispatch
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-8 space-y-4 text-zinc-300 text-xs sm:text-sm leading-relaxed">
            <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-100 font-medium italic text-sm">
              "For the father: Your kid wants you to be super healthy — the one thing they can't bear is seeing you in pain or not in a fit condition."
            </div>
            <p>
              Save your child's email address once in PostureGuard. Full details will be sent automatically to your kid every day by <strong className="text-emerald-400">7:00 PM</strong>.
            </p>
            <p>
              This includes a detailed report with posture trend graphs, active streak counters, comparison with yesterday, and Month-Over-Month (MOM) improvement with your Month-To-Date (MTD) score.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={onOpenEodModal}
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-rose-500 to-rose-600 hover:from-rose-400 hover:to-rose-500 text-white font-black text-xs uppercase tracking-wider flex items-center gap-2.5 shadow-xl shadow-rose-500/25 transition-all cursor-pointer"
              >
                <Mail className="w-4 h-4" />
                <span>Configure Saved Kid Email & View Dispatch</span>
              </button>

              <span className="text-[11px] font-mono text-zinc-400 bg-zinc-900 border border-zinc-800 px-3 py-2 rounded-xl flex items-center gap-2">
                <Clock className="w-4 h-4 text-emerald-400" /> Auto-dispatches daily at 7:00 PM
              </span>
            </div>
          </div>

          <div className="md:col-span-4 bg-zinc-900/90 border border-zinc-800 rounded-2xl p-5 space-y-3 font-mono text-xs">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-2 text-[10px] text-zinc-400 uppercase tracking-wider">
              <span>AUTOMATIC 7:00 PM LETTER</span>
              <span className="text-emerald-400">SCHEDULED</span>
            </div>
            <div className="text-zinc-300 space-y-1">
              <div className="font-bold text-white">To: mykid.alex@gmail.com</div>
              <div className="text-emerald-400 font-bold text-[11px]">Subject: Dear Alex, A Letter From Your Father</div>
            </div>
            <div className="p-3 rounded-lg bg-zinc-950 border border-zinc-800 text-[11px] text-zinc-300 space-y-2">
              <div className="text-rose-300 italic text-[10px] leading-relaxed border-b border-zinc-800/80 pb-1.5">
                "Your father works tirelessly every day, sitting through long hours and quiet sacrifices just to make sure you have every opportunity and happiness in life..."
              </div>
              <p className="text-emerald-400 font-bold">• 94% Upright (+4% vs yesterday)</p>
              <p>• Active Streak: 5 Days 🔥 | MTD: 92%</p>
              <p className="pt-1 text-rose-300 italic border-t border-zinc-800 text-[10px]">
                "You should be very proud of him. He loves you the most and can do anything for you."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Long-Term Life Benefits */}
      <section className="bg-gradient-to-r from-emerald-950/60 via-zinc-950 to-teal-950/60 border border-emerald-900/40 rounded-3xl p-8 sm:p-12 text-white space-y-8">
        <div className="max-w-3xl space-y-2">
          <span className="text-emerald-400 font-extrabold text-xs uppercase tracking-widest">Life-Changing Outcomes</span>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
            Long-Term Life Benefits of Active Posture Preservation
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-5 rounded-2xl bg-zinc-900/90 border border-zinc-800 space-y-2">
            <div className="text-emerald-400 font-bold text-sm">✨ Preserved Spinal Hydration</div>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Prevents early intervertebral disc degeneration and keeps spinal cushions supple well into senior years.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-zinc-900/90 border border-zinc-800 space-y-2">
            <div className="text-emerald-400 font-bold text-sm">⚡ Natural Daytime Energy</div>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Unrestricted diaphragmatic breathing boosts arterial blood oxygenation, eliminating 3 PM afternoon slumps.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-zinc-900/90 border border-zinc-800 space-y-2">
            <div className="text-emerald-400 font-bold text-sm">🛡️ Pain-Free Long Shifts</div>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Work 8-10 hour coding or deep work sessions without burning upper back knots or severe neck stiffness.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-zinc-900/90 border border-zinc-800 space-y-2">
            <div className="text-emerald-400 font-bold text-sm">🦁 Standing Presence & Confidence</div>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Upright physical alignment naturally boosts mood, lowers cortisol stress levels, andprojects confidence.
            </p>
          </div>
        </div>
      </section>

      {/* 7. Bottom Call To Action */}
      <section className="bg-zinc-950 border border-zinc-800 rounded-3xl p-8 sm:p-12 text-center space-y-6 text-white shadow-2xl relative overflow-hidden">
        <div className="max-w-2xl mx-auto space-y-4">
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
            Protect Your Spine During Today's Work Shift
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
            No downloads, no hardware purchases, 100% free and private. Calibration takes 3 seconds and protects your health for hours.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={onStartSession}
              className="w-full sm:w-auto px-10 py-4 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-black font-black text-sm uppercase tracking-wider transition-all transform hover:scale-105 shadow-xl shadow-emerald-500/20 flex items-center justify-center gap-3 cursor-pointer"
            >
              <Play className="w-5 h-5 fill-black" />
              <span>Start Posture Session Now</span>
            </button>

            <button
              onClick={onOpenTerms}
              className="w-full sm:w-auto px-6 py-4 rounded-2xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-800 font-bold text-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <HelpCircle className="w-4 h-4 text-emerald-400" />
              <span>Ergonomic Glossary</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
