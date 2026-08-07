export interface Keypoint {
  x: number;
  y: number;
  score?: number;
  name?: string;
}

export interface PoseLandmarks {
  nose?: Keypoint;
  leftEye?: Keypoint;
  rightEye?: Keypoint;
  leftEar?: Keypoint;
  rightEar?: Keypoint;
  leftShoulder?: Keypoint;
  rightShoulder?: Keypoint;
  leftElbow?: Keypoint;
  rightElbow?: Keypoint;
  leftWrist?: Keypoint;
  rightWrist?: Keypoint;
}

export interface PostureCalibration {
  isCalibrated: boolean;
  calibratedAt: number; // timestamp
  noseY: number;
  shoulderY: number;
  shoulderWidth: number;
  earNoseDistanceY: number; // Ear-Nose vertical alignment
  neckAngle: number; // Angle between nose and shoulders midpoint
  idealSnapshotUrl?: string; // Captured photo snapshot of user in best posture
}

export interface PostureMetrics {
  score: number; // 0 to 100
  status: 'optimal' | 'warning' | 'slouching' | 'tech_neck' | 'shoulder_tilt' | 'combined_hunch' | 'no_person';
  statusText: string;

  // Granular Shoulder, Spine, and Neck Statuses
  shoulderStatus: 'balanced' | 'tilt_left' | 'tilt_right' | 'elevated' | 'rounded';
  shoulderStatusText: string;

  spineStatus: 'optimal_upright' | 'mild_slouch' | 'moderate_hunch' | 'severe_collapse' | 'lumbar_slump';
  spineStatusText: string;

  neckStatus: 'centered_neutral' | 'slight_chin_tilt' | 'forward_head' | 'cervical_hyperextension' | 'lateral_neck_tilt';
  neckStatusText: string;

  forwardHeadAngle: number; // Head forward tilt angle
  slouchRatio: number; // Shoulder drop vs calibration
  shoulderTiltAngle: number; // Left vs Right shoulder height difference angle
  distanceScale: number; // Screen distance indicator (0.5 to 2.0)
  isSlouching: boolean;
  isForwardHead: boolean;
  isShoulderTilted: boolean;
  isTooClose: boolean;
  isTooFar: boolean;
}

export interface AlertSettings {
  soundEnabled: boolean;
  soundType: 'zen_bell' | 'marimba' | 'soft_ping' | 'woodblock';
  soundVolume: number; // 0 to 1
  visualPulseEnabled: boolean;
  sensitivity: 'relaxed' | 'standard' | 'sensitive'; // thresholds
  alertCooldownSeconds: number; // delay before next alert (e.g., 5s)
  breakReminderMinutes: number; // e.g. 30 mins
  autoPauseWhenAway: boolean;
  workstationMode: 'desktop' | 'laptop_table'; // Workstation preset (Laptop Table vs Desktop)
  targetShiftHours: number; // 0.5, 1, 2, 4, 8 hours work shift goal
}

export interface PostureRightWrongDiagnostic {
  rights: Array<{
    category: string;
    title: string;
    description: string;
    impact: string;
  }>;
  wrongs: Array<{
    category: string;
    title: string;
    reason: string; // What was wrong
    rootCause: string; // Why it happened (e.g. Laptop screen too low)
    fixSuggestion: string; // Actionable fix
  }>;
}

export interface TermDefinition {
  id: string;
  term: string;
  category: 'Anatomy & Biomechanics' | 'Workstation Setup' | 'Pose AI Metrics';
  badge: string;
  definition: string;
  whyItMatters: string;
  idealValue: string;
  wrongImpact: string;
}

export interface SessionStats {
  id: string;
  startTime: number;
  endTime?: number;
  durationSeconds: number;
  goodPostureSeconds: number;
  slouchCount: number;
  forwardHeadCount: number;
  shoulderTiltCount: number;
  averageScore: number;
  scoresHistory: Array<{ timestamp: number; score: number; status: string }>;
}

export interface HistoricalSession {
  date: string;
  durationMinutes: number;
  goodPosturePercentage: number;
  totalNudges: number;
  averageScore: number;
}

export interface StretchExercise {
  name: string;
  duration: string;
  targetMuscle: string;
  description: string;
  tip: string;
}

export interface StretchRoutine {
  targetArea: string;
  totalDuration: string;
  exercises: StretchExercise[];
}

export interface ErgonomicAnalysis {
  scoreGrade: 'A' | 'B' | 'C' | 'D';
  summary: string;
  keyObservations: string[];
  ergonomicAdjustments: Array<{ area: string; suggestion: string }>;
  recommendedMicroBreak: {
    title: string;
    duration: string;
    instructions: string[];
  };
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}
