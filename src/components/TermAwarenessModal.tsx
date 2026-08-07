import React, { useState } from 'react';
import { BookOpen, Check, X, Search, ShieldCheck, AlertCircle, Info, Laptop, Compass, Award } from 'lucide-react';
import { TermDefinition } from '../types';

interface TermAwarenessModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const GLOSSARY_TERMS: TermDefinition[] = [
  {
    id: 'shoulder_5_options',
    term: 'Shoulder Position Taxonomy (5 States)',
    category: 'Anatomy & Biomechanics',
    badge: 'Joint Symmetry',
    definition:
      'Pose AI evaluates shoulder alignment into 5 distinct biomechanical states: 1) Symmetric & Level (0-4°), 2) Left Dropped, 3) Right Dropped, 4) High Elevation/Hunched, and 5) Rounded Slumping Forward.',
    whyItMatters:
      'Shoulder symmetry directly impacts trapezius muscle fatigue and prevents unilateral nerve pinching.',
    idealValue: 'State 1: Symmetric & Level (Left/Right height difference < 5°).',
    wrongImpact: 'States 2-5 cause levator scapulae strain, shoulder impingement, and spinal tilt.',
  },
  {
    id: 'spine_5_options',
    term: 'Spine Alignment Taxonomy (5 States)',
    category: 'Anatomy & Biomechanics',
    badge: 'Vertebral Health',
    definition:
      'Spine curvature is categorized into 5 biomechanical levels: 1) Neutral S-Curve Upright, 2) Mild Upper Back Curve, 3) Moderate Thoracic Hunch, 4) Severe Back Slouching, and 5) Lumbar Support Slump.',
    whyItMatters:
      'Maintaining the natural S-curve prevents excessive pressure on lumbar discs and keeps respiratory pathways open.',
    idealValue: 'State 1: Neutral S-Curve with chest open and core engaged.',
    wrongImpact: 'States 3-5 reduce respiratory airflow by 30% and increase disc herniation risk.',
  },
  {
    id: 'neck_5_options',
    term: 'Neck Position Taxonomy (5 States)',
    category: 'Anatomy & Biomechanics',
    badge: 'Cervical Spine',
    definition:
      'Cervical head tilt is categorized into 5 states: 1) Centered Over Shoulders, 2) Slight Downward Incline, 3) Forward Head (Tech Neck L1), 4) Cervical Strain (Tech Neck L2), and 5) Lateral Neck Compensation.',
    whyItMatters:
      'Forward head posture dramatically increases the gravitational leverage on neck vertebrae.',
    idealValue: 'State 1: Ear canal aligned vertically directly above center of shoulder joint.',
    wrongImpact: 'States 3-4 add up to 50 lbs of artificial force on upper spine, causing tension headaches.',
  },
  {
    id: 'tech_neck',
    term: 'Tech Neck (Cervical Flexion Strain)',
    category: 'Anatomy & Biomechanics',
    badge: 'High Impact',
    definition:
      'The stress exerted on the cervical spine when leaning head forward toward screens. Every inch of forward head protrusion adds ~10 lbs of additional pressure on neck vertebrae.',
    whyItMatters:
      'Prolonged tech neck leads to tension headaches, upper trapezius spasms, and premature disc degeneration.',
    idealValue: 'Head aligned directly over shoulders with chin parallel to desk.',
    wrongImpact: 'Cervical spine load increases from 12 lbs (neutral) up to 60 lbs at 60° angle.',
  },
  {
    id: 'thoracic_kyphosis',
    term: 'Thoracic Kyphosis & Slouching',
    category: 'Anatomy & Biomechanics',
    badge: 'Spinal Alignment',
    definition:
      'The excessive outward rounding of the upper back and chest collapse, usually caused by fatigue, low screen placement, or soft lumbar support.',
    whyItMatters:
      'Reduces lung expansion capacity by up to 30%, leading to shallow breathing, fatigue, and lower back soreness.',
    idealValue: 'Shoulders retracted back and down; chest open with active core engagement.',
    wrongImpact: 'Compresses abdominal organs and strains lower lumbar spinal discs.',
  },
  {
    id: 'shoulder_tilt',
    term: 'Shoulder Asymmetry & Lateral Tilt',
    category: 'Anatomy & Biomechanics',
    badge: 'Posture Imbalance',
    definition:
      'An uneven height between left and right shoulders, frequently caused by resting on one elbow, uneven armrests, or off-center laptop placement.',
    whyItMatters:
      'Creates unilateral muscle tightness in levator scapulae and uneven spinal lateral curvature.',
    idealValue: 'Left and right shoulder joints level within 5° tolerance.',
    wrongImpact: 'Chronic shoulder impingement and scoliosis-like functional muscle imbalance.',
  },
  {
    id: 'movenet_keypoints',
    term: 'MoveNet Pose Keypoints (17 Landmarks)',
    category: 'Pose AI Metrics',
    badge: 'AI Vision Technology',
    definition:
      'A ultra-fast neural network running locally inside your browser to estimate 17 2D skeletal body joint coordinates (Nose, Ears, Shoulders, Elbows, Wrists) at 60 FPS.',
    whyItMatters:
      'Guarantees 100% privacy because video frames never leave your local device or upload to any cloud server.',
    idealValue: 'High confidence score (>0.75) across nose, ears, and shoulders.',
    wrongImpact: 'Obstructed camera lens or low lighting reduces keypoint tracking accuracy.',
  },
  {
    id: 'laptop_table_ergonomics',
    term: 'Laptop Table & Low Desk Angle',
    category: 'Workstation Setup',
    badge: 'Hardware Setup',
    definition:
      'Working on a laptop resting directly on a low desk, bed table, or lap forces a downward gaze angle because the screen and keyboard are joined together.',
    whyItMatters:
      'Forces neck flexion unless an external keyboard/mouse or laptop riser stand is utilized.',
    idealValue: 'Elevated laptop on riser stand with external keyboard at elbow height.',
    wrongImpact: 'Continuous downward cervical strain when looking down at lap height.',
  },
  {
    id: 'rule_90_90_90',
    term: 'The 90-90-90 Seating Rule',
    category: 'Workstation Setup',
    badge: 'Gold Standard',
    definition:
      'Ergonomic golden ratio where elbows, hips, and knees are maintained at 90° right angles while resting feet flat on the floor.',
    whyItMatters:
      'Distributes upper body weight evenly across seat cushion, reducing pressure points on thighs and tailbone.',
    idealValue: 'Elbows rested at desk height (90°), knees at 90°, hips at 90°-100°.',
    wrongImpact: 'Hanging feet or hunched elbows cause blood circulation drop and hip flexor tightness.',
  },
  {
    id: 'cervical_eyeline',
    term: 'Top 1/3 Eye Line Alignment',
    category: 'Workstation Setup',
    badge: 'Visual Distance',
    definition:
      'Positioning your display so the top third of the monitor aligns with your horizontal eye level when sitting upright.',
    whyItMatters:
      'Allows natural downward eye movement of 15° without bending the neck or tilting the head.',
    idealValue: 'Screen distance 20-28 inches away; top line of text at eye level.',
    wrongImpact: 'Low monitors cause forward head drooping; overly high monitors cause neck hyperextension.',
  },
  {
    id: 'rule_20_20_20',
    term: '20-20-20 Vision & Micro-Break Rule',
    category: 'Workstation Setup',
    badge: 'Rest Protocol',
    definition:
      'Every 20 minutes, focus your eyes on an object at least 20 feet away for 20 seconds to relax ciliary eye muscles.',
    whyItMatters:
      'Prevents digital eye strain, dry eyes, and cognitive burnout during long coding or editing sessions.',
    idealValue: 'Consistent micro-breaks every 20-30 minutes during work shifts.',
    wrongImpact: 'Eye fatigue, blurred vision, and involuntary slouching due to eye strain.',
  },
];

export const TermAwarenessModal: React.FC<TermAwarenessModalProps> = ({ isOpen, onClose }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  if (!isOpen) return null;

  const filteredTerms = GLOSSARY_TERMS.filter((t) => {
    const matchesSearch =
      t.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.definition.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat = selectedCategory === 'All' || t.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
      <div className="bg-[#0A0A0B] rounded-2xl border border-zinc-800 shadow-2xl max-w-3xl w-full h-[85vh] flex flex-col overflow-hidden text-white">
        {/* Header */}
        <div className="p-5 border-b border-zinc-800 flex items-center justify-between bg-zinc-950 shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-emerald-400">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-black uppercase tracking-tight text-white">
                ERGONOMICS TERM AWARENESS & KNOWLEDGE BASE
              </h3>
              <p className="text-[10px] font-extrabold uppercase tracking-widest text-zinc-500">
                ESSENTIAL CONCEPTS, BIOMETRICS & WORKSTATION RULES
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

        {/* Search & Filter Controls */}
        <div className="p-4 border-b border-zinc-800 bg-zinc-900/50 flex flex-col sm:flex-row gap-3 items-center justify-between shrink-0">
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
            <input
              type="text"
              placeholder="Search terms (e.g. Tech Neck, 90-90-90)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-zinc-950 border border-zinc-800 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div className="flex items-center gap-1.5 w-full sm:w-auto overflow-x-auto text-xs">
            {['All', 'Anatomy & Biomechanics', 'Workstation Setup', 'Pose AI Metrics'].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? 'bg-emerald-500 text-black'
                    : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Terms List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {filteredTerms.map((t) => (
            <div
              key={t.id}
              className="p-5 rounded-2xl bg-zinc-950 border border-zinc-800/80 hover:border-zinc-700 transition-all space-y-3"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      {t.category}
                    </span>
                    <span className="text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded bg-zinc-900 text-zinc-400 border border-zinc-800">
                      {t.badge}
                    </span>
                  </div>
                  <h4 className="text-base font-black text-white tracking-tight">{t.term}</h4>
                </div>
              </div>

              <p className="text-xs text-zinc-300 leading-relaxed font-medium">{t.definition}</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                <div className="p-3 rounded-xl bg-emerald-500/5 border border-emerald-500/20 space-y-1">
                  <div className="text-[10px] font-black uppercase tracking-wider text-emerald-400 flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" /> IDEAL & RIGHT PRACTICE
                  </div>
                  <p className="text-xs text-zinc-300 font-semibold">{t.idealValue}</p>
                </div>

                <div className="p-3 rounded-xl bg-rose-500/5 border border-rose-500/20 space-y-1">
                  <div className="text-[10px] font-black uppercase tracking-wider text-rose-400 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" /> WRONG PRACTICE IMPACT
                  </div>
                  <p className="text-xs text-zinc-300 font-semibold">{t.wrongImpact}</p>
                </div>
              </div>

              <div className="text-[11px] text-zinc-400 bg-zinc-900/60 p-2.5 rounded-lg border border-zinc-800/50 flex items-center gap-2">
                <Info className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>
                  <strong className="text-white font-bold">Why it matters:</strong> {t.whyItMatters}
                </span>
              </div>
            </div>
          ))}

          {filteredTerms.length === 0 && (
            <div className="py-16 text-center text-zinc-500 text-xs">
              No matching ergonomic terms found for "{searchTerm}".
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
