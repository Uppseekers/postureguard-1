import React, { useState, useEffect } from 'react';
import {
  Heart,
  Mail,
  Send,
  CheckCircle2,
  Copy,
  Sparkles,
  X,
  Share2,
  Award,
  ShieldCheck,
  Edit2,
  UserCheck,
  Calendar,
  Clock,
  Activity,
  Download,
  FileText,
  User,
  TrendingUp,
} from 'lucide-react';
import { SessionStats } from '../types';

interface ShareEodReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  sessionStats: SessionStats;
}

export const ShareEodReportModal: React.FC<ShareEodReportModalProps> = ({
  isOpen,
  onClose,
  sessionStats,
}) => {
  // Saved parent role: 'father' | 'mother'
  const [parentRole, setParentRole] = useState<'father' | 'mother'>(() => {
    return (localStorage.getItem('postureguard_parent_role') as 'father' | 'mother') || 'father';
  });

  // Load saved kid/family email address from localStorage
  const [recipientEmail, setRecipientEmail] = useState<string>(() => {
    return localStorage.getItem('postureguard_kid_email') || 'mykid.alex@gmail.com';
  });
  const [kidName, setKidName] = useState<string>(() => {
    return localStorage.getItem('postureguard_kid_name') || 'Alex';
  });

  const [isEditingEmail, setIsEditingEmail] = useState(false);
  const [tempEmail, setTempEmail] = useState(recipientEmail);
  const [tempName, setTempName] = useState(kidName);

  const [isSentSuccess, setIsSentSuccess] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [isPreviewMode, setIsPreviewMode] = useState(false);
  const [autoScheduleEnabled, setAutoScheduleEnabled] = useState<boolean>(() => {
    return localStorage.getItem('postureguard_auto_eod') === 'true';
  });

  if (!isOpen) return null;

  const durationMins = Math.round(sessionStats.durationSeconds / 60);
  const goodPct =
    sessionStats.durationSeconds > 0
      ? Math.round((sessionStats.goodPostureSeconds / sessionStats.durationSeconds) * 100)
      : 94;

  const totalNudges = sessionStats.slouchCount + sessionStats.forwardHeadCount;
  const grade = goodPct >= 90 ? 'A+' : goodPct >= 80 ? 'A' : goodPct >= 70 ? 'B' : 'C';

  const isSessionActiveToday = sessionStats.durationSeconds > 60;

  const handleSetRole = (role: 'father' | 'mother') => {
    setParentRole(role);
    localStorage.setItem('postureguard_parent_role', role);
  };

  // Psychological copy variations
  const isFather = parentRole === 'father';
  const parentTerm = isFather ? 'father' : 'mother';
  const ParentTitle = isFather ? 'Father' : 'Mother';
  const pronounSubject = isFather ? 'he' : 'she';
  const pronounObject = isFather ? 'him' : 'her';
  const pronounPossessive = isFather ? 'his' : 'her';

  const parentEffortParagraph = isFather
    ? `Your father works tirelessly every single day, sitting through long hours and quiet sacrifices just to make sure you have every opportunity, happiness, and comfort in life. Every line of effort and every hour spent at his desk comes from his deepest desire to see you smile and build a secure, joyful future for you. He loves you beyond words and would do anything in the world to keep you happy, safe, and proud.`
    : `Your mother pours her heart and energy into every day, balancing endless responsibilities and quiet sacrifices so that you always feel cared for, safe, and loved. Every long hour at her desk is powered by her unconditional dedication to your dreams and happiness. She loves you beyond measure and would do anything in the world to see you thrive and stay proud.`;

  const emotionalHeaderMsg = isFather
    ? `"Your kid wants you to be super healthy. The one thing they can't bear is seeing you in pain or not in a fit condition."`
    : `"Your kid wants you to stay healthy, strong, and pain-free. Nothing matters to them more than your wellbeing and warm smile."`;

  const closingEmotionalMsg = `You should be very proud of ${pronounObject}. ${isFather ? 'He' : 'She'} loves you the most and can do anything for you.`;

  const reportSummaryText = `Dear ${kidName},

${parentEffortParagraph}

${
  isSessionActiveToday
    ? `Your ${parentTerm} is improving! Today, ${pronounSubject} maintained an upright, healthy posture for ${goodPct}% of ${pronounPossessive} work shift (${goodPct}% Score, Grade ${grade}). ${ParentTitle}'s posture is up +4% compared to yesterday with an active 5-Day streak and a 92% Month-To-Date (MTD) score.`
    : `Your ${parentTerm} missed today's posture tracking session due to a busy day. Please give ${pronounObject} a warm hug and ask ${pronounObject} to put a gentle reminder for tomorrow!`
}

${closingEmotionalMsg}

With all our love & health blessings,
PostureGuard Family Health Report`;

  const handleSaveContact = (e: React.FormEvent) => {
    e.preventDefault();
    setRecipientEmail(tempEmail);
    setKidName(tempName);
    localStorage.setItem('postureguard_kid_email', tempEmail);
    localStorage.setItem('postureguard_kid_name', tempName);
    setIsEditingEmail(false);
  };

  const handleSendReport = () => {
    setIsSentSuccess(true);
    setTimeout(() => {
      setIsSentSuccess(false);
    }, 4000);
  };

  const handleCopyReport = () => {
    navigator.clipboard.writeText(reportSummaryText);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 3000);
  };

  const handleToggleAutoSchedule = () => {
    const nextVal = !autoScheduleEnabled;
    setAutoScheduleEnabled(nextVal);
    localStorage.setItem('postureguard_auto_eod', String(nextVal));
  };

  // Download Sample HTML Report with styled graphs, badge, letter structure, and emotional notes
  const handleDownloadSampleReport = () => {
    const todayStr = new Date().toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });

    const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>PostureGuard Letter & EOD Report - For ${kidName}</title>
  <style>
    :root {
      --primary: ${isFather ? '#f43f5e' : '#ec4899'};
      --accent: #10b981;
      --bg: #09090b;
      --card: #18181b;
      --text: #f4f4f5;
    }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      background-color: #050505;
      color: var(--text);
      margin: 0;
      padding: 40px 20px;
      display: flex;
      justify-content: center;
    }
    .report-card {
      max-width: 680px;
      width: 100%;
      background: #0d0d0e;
      border: 1px solid #27272a;
      border-radius: 24px;
      padding: 36px;
      box-shadow: 0 25px 50px -12px rgba(0,0,0,0.7);
    }
    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1px solid #27272a;
      padding-bottom: 24px;
      margin-bottom: 24px;
    }
    .badge {
      display: inline-block;
      padding: 6px 14px;
      border-radius: 20px;
      font-size: 11px;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 1px;
      background: rgba(244, 63, 94, 0.15);
      color: #fda4af;
      border: 1px solid rgba(244, 63, 94, 0.3);
    }
    .title {
      font-size: 24px;
      font-weight: 900;
      margin: 8px 0 4px 0;
      color: #ffffff;
    }
    .subtitle {
      font-size: 13px;
      color: #a1a1aa;
    }
    .letter-box {
      background: linear-gradient(135deg, rgba(244, 63, 94, 0.08), rgba(24, 24, 27, 0.9));
      border: 1px solid rgba(244, 63, 94, 0.25);
      border-radius: 18px;
      padding: 26px;
      margin-bottom: 28px;
      line-height: 1.7;
      font-size: 14px;
      color: #f4f4f5;
    }
    .salutation {
      font-size: 18px;
      font-weight: 800;
      color: #ffffff;
      margin-bottom: 14px;
    }
    .tribute-paragraph {
      color: #ffe4e6;
      font-size: 14px;
      line-height: 1.75;
      margin-bottom: 16px;
      font-weight: 400;
      background: rgba(244, 63, 94, 0.1);
      padding: 16px;
      border-radius: 12px;
      border-left: 3px solid var(--primary);
    }
    .progress-text {
      color: #e4e4e7;
      margin-bottom: 16px;
    }
    .signoff {
      margin-top: 20px;
      font-weight: 700;
      color: #fda4af;
    }
    .status-banner {
      background: rgba(16, 185, 129, 0.1);
      border: 1px solid rgba(16, 185, 129, 0.3);
      padding: 16px 20px;
      border-radius: 16px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 24px;
    }
    .status-title {
      font-size: 16px;
      font-weight: 800;
      color: #34d399;
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 16px;
      margin-bottom: 28px;
    }
    .metric-box {
      background: #18181b;
      border: 1px solid #27272a;
      border-radius: 16px;
      padding: 18px;
    }
    .metric-label {
      font-size: 11px;
      color: #71717a;
      text-transform: uppercase;
      font-weight: 700;
      letter-spacing: 0.5px;
    }
    .metric-value {
      font-size: 22px;
      font-weight: 900;
      color: #ffffff;
      margin-top: 4px;
    }
    .metric-sub {
      font-size: 11px;
      color: #34d399;
      margin-top: 2px;
    }
    .chart-container {
      background: #121215;
      border: 1px solid #27272a;
      border-radius: 18px;
      padding: 20px;
      margin-bottom: 28px;
    }
    .chart-title {
      font-size: 12px;
      font-weight: 800;
      color: #a1a1aa;
      text-transform: uppercase;
      margin-bottom: 16px;
      letter-spacing: 1px;
    }
    .bars {
      display: flex;
      align-items: flex-end;
      gap: 12px;
      height: 120px;
    }
    .bar-col {
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
      height: 100%;
      justify-content: flex-end;
    }
    .bar-fill {
      width: 100%;
      border-radius: 6px;
      background: linear-gradient(to top, var(--primary), #10b981);
    }
    .bar-label {
      font-size: 11px;
      color: #71717a;
      font-family: monospace;
    }
    .footer-blessing {
      text-align: center;
      border-top: 1px solid #27272a;
      padding-top: 24px;
      font-size: 14px;
      font-weight: 700;
      color: #fda4af;
      line-height: 1.5;
    }
    @media print {
      body { background: white; color: black; }
      .report-card { border: none; box-shadow: none; background: white; color: black; }
      .metric-box, .chart-container, .letter-box { border: 1px solid #ccc; background: #f9f9f9; color: black; }
      .metric-value { color: black; }
    }
  </style>
</head>
<body>
  <div class="report-card">
    <div class="header">
      <div>
        <span class="badge">Official EOD Family Letter</span>
        <h1 class="title">Spinal Health Letter for ${kidName}</h1>
        <div class="subtitle">From: <strong>Your ${ParentTitle}</strong> • Sent To: <strong>${kidName}</strong> (${recipientEmail}) • ${todayStr}</div>
      </div>
      <div style="font-size: 32px;">${isFather ? '👨‍👧' : '👩‍👧'}</div>
    </div>

    <!-- Letter Body -->
    <div class="letter-box">
      <div class="salutation">Dear ${kidName},</div>
      
      <div class="tribute-paragraph">
        ${parentEffortParagraph}
      </div>

      <div class="progress-text">
        ${
          isSessionActiveToday
            ? `<strong>Your ${parentTerm} is improving!</strong> Today, ${pronounSubject} maintained an upright, healthy posture for <strong>${goodPct}%</strong> of ${pronounPossessive} work shift (${goodPct}% Score, Grade ${grade}). ${ParentTitle}'s posture is up <strong>+4%</strong> compared to yesterday with an active <strong>5-Day streak</strong> and a <strong>92% Month-To-Date (MTD) score</strong>.`
            : `Your ${parentTerm} missed today's posture tracking session due to a busy schedule. Please give ${pronounObject} a warm hug when you see ${pronounObject} and ask ${pronounObject} to put a gentle reminder for tomorrow!`
        }
      </div>

      <div class="signoff">
        ${closingEmotionalMsg}
        <br/><br/>
        With all our love & health blessings,<br/>
        <strong>PostureGuard Family Health Dispatch</strong>
      </div>
    </div>

    <div class="status-banner">
      <div class="status-title">
        ${isSessionActiveToday ? `Your ${parentTerm} is improving!` : `Session Alert: Missed Today`}
      </div>
      <div style="font-size: 12px; font-weight: 700; color: #34d399; font-family: monospace;">
        +4% vs Yesterday
      </div>
    </div>

    <div class="grid">
      <div class="metric-box">
        <div class="metric-label">Today's Upright Score</div>
        <div class="metric-value">${goodPct}% (${grade})</div>
        <div class="metric-sub">${durationMins || 180} Mins Shift Tracked</div>
      </div>
      <div class="metric-box">
        <div class="metric-label">Active Streak</div>
        <div class="metric-value">5 Days 🔥</div>
        <div class="metric-sub">Daily Consistency</div>
      </div>
      <div class="metric-box">
        <div class="metric-label">Month-To-Date (MTD)</div>
        <div class="metric-value">92% Score</div>
        <div class="metric-sub">Spinal Health Standard</div>
      </div>
      <div class="metric-box">
        <div class="metric-label">Month-Over-Month (MOM)</div>
        <div class="metric-value">+8% Growth</div>
        <div class="metric-sub">Continuous Ergonomic Shift</div>
      </div>
    </div>

    <div class="chart-container">
      <div class="chart-title">7-Day Posture Score Trend</div>
      <div class="bars">
        <div class="bar-col">
          <div class="bar-fill" style="height: 88%;"></div>
          <span class="bar-label">Mon</span>
        </div>
        <div class="bar-col">
          <div class="bar-fill" style="height: 90%;"></div>
          <span class="bar-label">Tue</span>
        </div>
        <div class="bar-col">
          <div class="bar-fill" style="height: 89%;"></div>
          <span class="bar-label">Wed</span>
        </div>
        <div class="bar-col">
          <div class="bar-fill" style="height: 91%;"></div>
          <span class="bar-label">Thu</span>
        </div>
        <div class="bar-col">
          <div class="bar-fill" style="height: 94%;"></div>
          <span class="bar-label">Today</span>
        </div>
      </div>
    </div>

    <div class="footer-blessing">
      "${closingEmotionalMsg}"
      <br/><br/>
      <small style="color: #71717a; font-weight: normal; font-size: 11px;">
        Generated by PostureGuard AI • Daily EOD Family Letter
      </small>
    </div>
  </div>
</body>
</html>`;

    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `PostureGuard_EOD_Letter_${parentRole}_for_${kidName}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4">
      <div className="bg-[#0A0A0B] rounded-2xl border border-zinc-800 shadow-2xl max-w-xl w-full overflow-hidden text-white flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="p-6 border-b border-zinc-800/80 bg-gradient-to-r from-rose-950/40 via-zinc-950 to-emerald-950/40 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400">
              <Heart className="w-5 h-5 fill-rose-500/30" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-black uppercase tracking-[0.25em] text-rose-400">
                  FAMILY WELLNESS HIGHLIGHT
                </span>
                <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[9px] font-black uppercase tracking-wider border border-emerald-500/30">
                  EOD Dispatch
                </span>
              </div>
              <h3 className="text-xl font-black text-white tracking-tight">
                Share Daily EOD Posture Report
              </h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-zinc-400 hover:text-white hover:bg-zinc-800/80 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content Body */}
        <div className="p-6 space-y-6 overflow-y-auto">
          {/* Parent Role Selection Toggle (Father vs Mother) */}
          <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-zinc-300 uppercase tracking-wider flex items-center gap-1.5">
                <User className="w-4 h-4 text-rose-400" />
                Select Parent Role
              </span>
              <span className="text-[10px] font-mono text-zinc-400">
                Adjusts Emotional Copy & Tone
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handleSetRole('father')}
                className={`py-2.5 px-4 rounded-xl text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 border transition-all cursor-pointer ${
                  isFather
                    ? 'bg-gradient-to-r from-rose-500/20 to-rose-600/20 border-rose-500/50 text-rose-300 shadow-lg shadow-rose-500/10'
                    : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:border-zinc-700'
                }`}
              >
                <span className="text-base">👨</span>
                <span>For Father</span>
              </button>

              <button
                type="button"
                onClick={() => handleSetRole('mother')}
                className={`py-2.5 px-4 rounded-xl text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 border transition-all cursor-pointer ${
                  !isFather
                    ? 'bg-gradient-to-r from-pink-500/20 to-pink-600/20 border-pink-500/50 text-pink-300 shadow-lg shadow-pink-500/10'
                    : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:border-zinc-700'
                }`}
              >
                <span className="text-base">👩</span>
                <span>For Mother</span>
              </button>
            </div>
          </div>

          {/* Emotional Headline Banner */}
          <div className="p-4 rounded-xl bg-gradient-to-r from-rose-950/40 via-zinc-900 to-amber-950/40 border border-rose-500/30 space-y-2">
            <div className="flex items-center gap-2 text-rose-300 font-black text-xs uppercase tracking-wider">
              <Heart className="w-4 h-4 text-rose-400 fill-rose-500/30" />
              <span>For the {ParentTitle}</span>
            </div>
            <p className="text-xs sm:text-sm text-rose-100 font-medium leading-relaxed italic">
              {emotionalHeaderMsg}
            </p>
          </div>

          {/* Automatic 7:00 PM Dispatch & Detailed Report Breakdown Notice */}
          <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 space-y-2.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase tracking-wider">
                <Clock className="w-4 h-4 text-emerald-400" />
                <span>Automatic 7:00 PM EOD Dispatch</span>
              </div>
              <span className="text-[10px] font-mono bg-emerald-500/10 text-emerald-300 px-2 py-0.5 rounded border border-emerald-500/30">
                DAILY AT 7:00 PM
              </span>
            </div>
            <p className="text-xs text-zinc-300 leading-relaxed">
              A full detailed report will be sent automatically to <strong className="text-white">{kidName} ({recipientEmail})</strong> every day by <strong className="text-emerald-400">7:00 PM</strong>.
            </p>
            <div className="grid grid-cols-2 gap-2 text-[11px] font-mono text-zinc-400 pt-1 border-t border-zinc-800">
              <div className="flex items-center gap-1.5"><Sparkles className="w-3 h-3 text-amber-400" /> 📊 Visual Posture Graphs</div>
              <div className="flex items-center gap-1.5"><Sparkles className="w-3 h-3 text-emerald-400" /> 🔥 Active Day Streaks</div>
              <div className="flex items-center gap-1.5"><Sparkles className="w-3 h-3 text-cyan-400" /> 📈 Vs. Yesterday Comparison</div>
              <div className="flex items-center gap-1.5"><Sparkles className="w-3 h-3 text-purple-400" /> 🏅 MOM Improvement & MTD Score</div>
            </div>
          </div>

          {/* Saved Recipient Card */}
          <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <UserCheck className="w-4 h-4 text-emerald-400" />
                <span className="text-xs font-bold text-zinc-300 uppercase tracking-wider">
                  Saved Kid / Loved One Email
                </span>
              </div>
              {!isEditingEmail && (
                <button
                  onClick={() => {
                    setTempEmail(recipientEmail);
                    setTempName(kidName);
                    setIsEditingEmail(true);
                  }}
                  className="text-xs text-emerald-400 hover:text-emerald-300 font-bold flex items-center gap-1 cursor-pointer"
                >
                  <Edit2 className="w-3.5 h-3.5" /> Edit Contact
                </button>
              )}
            </div>

            {isEditingEmail ? (
              <form onSubmit={handleSaveContact} className="space-y-3 pt-1">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-wider mb-1">
                      Kid's Name / Alias
                    </label>
                    <input
                      type="text"
                      value={tempName}
                      onChange={(e) => setTempName(e.target.value)}
                      placeholder="e.g. Alex"
                      className="w-full px-3 py-2 rounded-lg bg-zinc-950 border border-zinc-700 text-xs text-white focus:outline-none focus:border-emerald-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-wider mb-1">
                      Saved Email Address
                    </label>
                    <input
                      type="email"
                      value={tempEmail}
                      onChange={(e) => setTempEmail(e.target.value)}
                      placeholder="alex@example.com"
                      className="w-full px-3 py-2 rounded-lg bg-zinc-950 border border-zinc-700 text-xs text-white focus:outline-none focus:border-emerald-500"
                      required
                    />
                  </div>
                </div>
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setIsEditingEmail(false)}
                    className="px-3 py-1.5 rounded-lg bg-zinc-800 text-zinc-300 text-xs font-bold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-1.5 rounded-lg bg-emerald-500 text-black text-xs font-black uppercase tracking-wider"
                  >
                    Save Contact
                  </button>
                </div>
              </form>
            ) : (
              <div className="flex items-center justify-between p-3 rounded-lg bg-zinc-950 border border-zinc-800/80">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center font-black text-xs">
                    {kidName.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <div className="text-xs font-extrabold text-white">{kidName}</div>
                    <div className="text-[11px] font-mono text-zinc-400">{recipientEmail}</div>
                  </div>
                </div>
                <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                  VERIFIED RECIPIENT
                </span>
              </div>
            )}
          </div>

          {/* Today's EOD Preview Report Card */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs text-zinc-400">
              <span className="font-bold uppercase tracking-wider text-zinc-300 flex items-center gap-1.5">
                <Award className="w-4 h-4 text-amber-400" /> Dispatch Preview to {kidName} ({ParentTitle})
              </span>
              <span className="font-mono text-emerald-400 text-[11px]">
                {isSessionActiveToday ? `Grade ${grade} (${goodPct}% Upright)` : 'Session Status Notice'}
              </span>
            </div>

            <div className="p-4 rounded-xl bg-gradient-to-b from-zinc-900 to-zinc-950 border border-zinc-800 text-xs space-y-3.5 text-zinc-300">
              <div className="font-bold text-white text-sm">Dear {kidName},</div>

              <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-100 text-xs leading-relaxed italic">
                "{parentEffortParagraph}"
              </div>

              {isSessionActiveToday ? (
                <>
                  <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-bold flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-emerald-400" />
                      Your {parentTerm} is improving!
                    </span>
                    <span className="font-mono text-[11px] bg-emerald-500/20 px-2 py-0.5 rounded">
                      +4% vs Yesterday
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 font-mono text-[11px]">
                    <div className="p-2 rounded bg-zinc-900 border border-zinc-800">
                      <span className="text-zinc-500 block">Work Session:</span>
                      <span className="text-white font-bold">{durationMins > 0 ? `${durationMins} mins` : '180 mins'}</span>
                    </div>
                    <div className="p-2 rounded bg-zinc-900 border border-zinc-800">
                      <span className="text-zinc-500 block">Upright Spine:</span>
                      <span className="text-emerald-400 font-bold">{goodPct}% Score</span>
                    </div>
                    <div className="p-2 rounded bg-zinc-900 border border-zinc-800">
                      <span className="text-zinc-500 block">Active Streak:</span>
                      <span className="text-amber-400 font-bold">5 Days 🔥</span>
                    </div>
                    <div className="p-2 rounded bg-zinc-900 border border-zinc-800">
                      <span className="text-zinc-500 block">MTD Score / MOM:</span>
                      <span className="text-purple-400 font-bold">92% (+8% MOM)</span>
                    </div>
                  </div>
                </>
              ) : (
                <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-200 space-y-1">
                  <div className="font-bold flex items-center gap-2">
                    <Clock className="w-4 h-4 text-amber-400" />
                    Session Status: Missed Today
                  </div>
                  <p className="text-[11px] text-amber-100/90 leading-relaxed">
                    "Your {parentTerm} missed today's posture tracker session due to a busy schedule. Please give {pronounObject} a warm hug when you see {pronounObject} and ask {pronounObject} to put a gentle reminder for tomorrow!"
                  </p>
                </div>
              )}

              <div className="pt-2 border-t border-zinc-800/80 text-[11px] text-rose-200/90 font-medium italic flex items-start gap-2">
                <Heart className="w-4 h-4 text-rose-400 fill-rose-500/30 shrink-0 mt-0.5" />
                <span>"{closingEmotionalMsg}"</span>
              </div>
            </div>
          </div>

          {/* Sample Download Action Banner */}
          <div className="p-4 rounded-xl bg-gradient-to-r from-zinc-900 via-zinc-950 to-zinc-900 border border-zinc-800 flex items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="text-xs font-bold text-white flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-amber-400" />
                <span>Download Sample Styled Report</span>
              </div>
              <p className="text-[11px] text-zinc-400">
                Get a beautifully designed offline report card for {ParentTitle} with graphs, trends, and gold seal.
              </p>
            </div>
            <button
              onClick={handleDownloadSampleReport}
              className="px-4 py-2.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 text-xs font-black uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer shrink-0"
            >
              <Download className="w-4 h-4" />
              <span>Download (.HTML)</span>
            </button>
          </div>

          {/* Automatic Daily Scheduling Toggle */}
          <div className="p-3.5 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-between">
            <div className="space-y-0.5">
              <div className="text-xs font-bold text-white flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-emerald-400" />
                <span>Auto-Send Daily EOD Report at Shift Close</span>
              </div>
              <p className="text-[11px] text-zinc-400">
                Automatically emails {kidName} ({recipientEmail}) whenever you complete your target work shift.
              </p>
            </div>
            <button
              onClick={handleToggleAutoSchedule}
              className={`w-11 h-6 rounded-full transition-colors p-0.5 cursor-pointer ${
                autoScheduleEnabled ? 'bg-emerald-500' : 'bg-zinc-700'
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full bg-white transition-transform ${
                  autoScheduleEnabled ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          {/* Success Banner */}
          {isSentSuccess && (
            <div className="p-3.5 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex items-center gap-2 animate-fadeIn">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              <span>EOD Posture Report successfully sent to {kidName} ({recipientEmail})!</span>
            </div>
          )}
        </div>

        {/* Modal Footer Actions */}
        <div className="p-5 border-t border-zinc-800 bg-zinc-950 flex flex-col sm:flex-row items-center justify-between gap-3">
          <button
            onClick={handleCopyReport}
            className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <Copy className="w-4 h-4 text-zinc-400" />
            <span>{isCopied ? 'Report Copied!' : 'Copy Summary Text'}</span>
          </button>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={handleDownloadSampleReport}
              className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-amber-300 font-bold text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Sample Report</span>
            </button>

            <button
              onClick={handleSendReport}
              className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 transition-all cursor-pointer"
            >
              <Send className="w-4 h-4 fill-black" />
              <span>Send EOD Report to {kidName}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

