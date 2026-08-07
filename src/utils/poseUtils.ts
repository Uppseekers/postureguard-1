import { Keypoint, PoseLandmarks, PostureCalibration, PostureMetrics } from '../types';

export function extractLandmarks(keypoints: Keypoint[]): PoseLandmarks {
  const landmarks: PoseLandmarks = {};
  keypoints.forEach((kp) => {
    // Lower threshold to 0.10 so MoveNet keypoints aren't dropped prematurely
    if (!kp.name || (kp.score !== undefined && kp.score < 0.10)) return;
    switch (kp.name) {
      case 'nose':
        landmarks.nose = kp;
        break;
      case 'left_eye':
        landmarks.leftEye = kp;
        break;
      case 'right_eye':
        landmarks.rightEye = kp;
        break;
      case 'left_ear':
        landmarks.leftEar = kp;
        break;
      case 'right_ear':
        landmarks.rightEar = kp;
        break;
      case 'left_shoulder':
        landmarks.leftShoulder = kp;
        break;
      case 'right_shoulder':
        landmarks.rightShoulder = kp;
        break;
      case 'left_elbow':
        landmarks.leftElbow = kp;
        break;
      case 'right_elbow':
        landmarks.rightElbow = kp;
        break;
      case 'left_wrist':
        landmarks.leftWrist = kp;
        break;
      case 'right_wrist':
        landmarks.rightWrist = kp;
        break;
    }
  });
  return landmarks;
}

export function evaluatePosture(
  landmarks: PoseLandmarks,
  calibration: PostureCalibration | null,
  sensitivity: 'relaxed' | 'standard' | 'sensitive' = 'standard'
): PostureMetrics {
  const { nose, leftShoulder, rightShoulder, leftEar, rightEar } = landmarks;

  // Check if key landmarks are detected
  if (!nose || (!leftShoulder && !rightShoulder)) {
    return {
      score: 0,
      status: 'no_person',
      statusText: 'Position yourself in center of camera view',
      forwardHeadAngle: 0,
      slouchRatio: 0,
      shoulderTiltAngle: 0,
      distanceScale: 1,
      isSlouching: false,
      isForwardHead: false,
      isShoulderTilted: false,
      isTooClose: false,
      isTooFar: false,
      shoulderStatus: 'balanced',
      shoulderStatusText: 'Awaiting subject',
      spineStatus: 'optimal_upright',
      spineStatusText: 'Awaiting subject',
      neckStatus: 'centered_neutral',
      neckStatusText: 'Awaiting subject',
    };
  }

  // Handle single shoulder detection fallback if needed
  const lSh = leftShoulder || rightShoulder!;
  const rSh = rightShoulder || leftShoulder!;

  const currentShoulderY = (lSh.y + rSh.y) / 2;
  const currentShoulderWidth = Math.max(
    30,
    Math.sqrt(Math.pow(rSh.x - lSh.x, 2) + Math.pow(rSh.y - lSh.y, 2))
  );

  // Calculate shoulder tilt angle relative to horizontal plane
  let shoulderTiltAngle = 0;
  if (leftShoulder && rightShoulder) {
    const dy = Math.abs(leftShoulder.y - rightShoulder.y);
    const dx = Math.abs(leftShoulder.x - rightShoulder.x);
    if (dx > 10) {
      shoulderTiltAngle = Math.atan2(dy, dx) * (180 / Math.PI);
    }
  }

  // Default thresholds based on sensitivity
  let slouchThreshold = 0.08;
  let forwardHeadThreshold = 18;
  let tiltThreshold = 8;

  if (sensitivity === 'sensitive') {
    slouchThreshold = 0.05;
    forwardHeadThreshold = 12;
    tiltThreshold = 5;
  } else if (sensitivity === 'relaxed') {
    slouchThreshold = 0.12;
    forwardHeadThreshold = 25;
    tiltThreshold = 12;
  }

  // Default or fallback baseline values if uncalibrated
  const baseline = calibration && calibration.isCalibrated ? calibration : {
    isCalibrated: false,
    calibratedAt: 0,
    noseY: nose.y,
    shoulderY: (lSh.y + rSh.y) / 2,
    shoulderWidth: currentShoulderWidth,
    earNoseDistanceY: (leftEar && rightEar) ? (nose.y - (leftEar.y + rightEar.y) / 2) : 30,
    neckAngle: 0,
  };

  // Calculate distance scale relative to calibration
  const distanceScale = currentShoulderWidth / (baseline.shoulderWidth || currentShoulderWidth);
  const isTooClose = distanceScale > 1.45;
  const isTooFar = distanceScale < 0.65;

  // Slouch Ratio calculation
  const expectedShoulderY = baseline.shoulderY;
  const shoulderDrop = currentShoulderY - expectedShoulderY;
  const slouchRatio = shoulderDrop / (baseline.shoulderWidth || 200);

  const isSlouching = slouchRatio > slouchThreshold;

  // Forward Head / Neck Calculation
  const currentShoulderMidX = (lSh.x + rSh.x) / 2;
  const currentShoulderMidY = currentShoulderY;
  const noseToShoulderDistance = Math.sqrt(
    Math.pow(nose.x - currentShoulderMidX, 2) + Math.pow(nose.y - currentShoulderMidY, 2)
  );

  let earAvgY = currentShoulderMidY - 90;
  let earAvgX = nose.x;
  if (leftEar && rightEar) {
    earAvgY = (leftEar.y + rightEar.y) / 2;
    earAvgX = (leftEar.x + rightEar.x) / 2;
  } else if (leftEar) {
    earAvgY = leftEar.y;
    earAvgX = leftEar.x;
  } else if (rightEar) {
    earAvgY = rightEar.y;
    earAvgX = rightEar.x;
  }

  const earNoseDrop = nose.y - earAvgY;
  const forwardHeadDelta = earNoseDrop - baseline.earNoseDistanceY;
  const forwardHeadAngle = Math.round(Math.min(45, Math.max(0, forwardHeadDelta * 1.5)));

  const isForwardHead =
    forwardHeadDelta > forwardHeadThreshold ||
    noseToShoulderDistance < baseline.shoulderWidth * 0.45;

  const isShoulderTilted = shoulderTiltAngle > tiltThreshold;

  // Granular Component Option Determinations (5 options for Shoulder)
  let shoulderStatus: 'balanced' | 'tilt_left' | 'tilt_right' | 'elevated' | 'rounded' = 'balanced';
  let shoulderStatusText = '1. Symmetric & Level';

  if (leftShoulder && rightShoulder && (leftShoulder.y - rightShoulder.y) > 4) {
    shoulderStatus = 'tilt_left';
    shoulderStatusText = '2. Left Shoulder Dropped';
  } else if (leftShoulder && rightShoulder && (rightShoulder.y - leftShoulder.y) > 4) {
    shoulderStatus = 'tilt_right';
    shoulderStatusText = '3. Right Shoulder Dropped';
  } else if (isShoulderTilted) {
    shoulderStatus = 'tilt_left';
    shoulderStatusText = '2. Uneven Shoulder Tilt';
  } else if (slouchRatio < -0.04) {
    shoulderStatus = 'elevated';
    shoulderStatusText = '4. High Shoulder Tension';
  } else if (slouchRatio >= 0.05) {
    shoulderStatus = 'rounded';
    shoulderStatusText = '5. Rounded Slumping Forward';
  }

  // Granular Component Option Determinations (5 options for Spine)
  let spineStatus: 'optimal_upright' | 'mild_slouch' | 'moderate_hunch' | 'severe_collapse' | 'lumbar_slump' = 'optimal_upright';
  let spineStatusText = '1. Neutral S-Curve Upright';

  if (slouchRatio > 0.09) {
    spineStatus = 'severe_collapse';
    spineStatusText = '4. Severe Back Slouching';
  } else if (slouchRatio > 0.05) {
    spineStatus = 'moderate_hunch';
    spineStatusText = '3. Moderate Thoracic Hunch';
  } else if (slouchRatio > 0.02) {
    if (forwardHeadDelta > 6) {
      spineStatus = 'lumbar_slump';
      spineStatusText = '5. Lumbar Support Slump';
    } else {
      spineStatus = 'mild_slouch';
      spineStatusText = '2. Mild Upper Back Curve';
    }
  } else {
    spineStatus = 'optimal_upright';
    spineStatusText = '1. Neutral S-Curve Upright';
  }

  // Granular Component Option Determinations (5 options for Neck)
  let neckStatus: 'centered_neutral' | 'slight_chin_tilt' | 'forward_head' | 'cervical_hyperextension' | 'lateral_neck_tilt' = 'centered_neutral';
  let neckStatusText = '1. Centered Over Shoulders';

  const lateralNoseOffset = Math.abs(nose.x - currentShoulderMidX);

  if (lateralNoseOffset > 14) {
    neckStatus = 'lateral_neck_tilt';
    neckStatusText = '5. Lateral Neck Compensation';
  } else if (forwardHeadDelta > 14) {
    neckStatus = 'cervical_hyperextension';
    neckStatusText = '4. Cervical Strain (Tech Neck L2)';
  } else if (isForwardHead || forwardHeadDelta > 7) {
    neckStatus = 'forward_head';
    neckStatusText = '3. Forward Head (Tech Neck L1)';
  } else if (forwardHeadDelta > 3) {
    neckStatus = 'slight_chin_tilt';
    neckStatusText = '2. Slight Downward Incline';
  }

  // Compute Overall Score (0-100)
  let score = 100;
  if (isSlouching) {
    score -= Math.min(40, Math.round(slouchRatio * 220));
  }
  if (isForwardHead) {
    score -= 30;
  }
  if (isShoulderTilted) {
    score -= Math.min(25, Math.round(shoulderTiltAngle * 2.5));
  }
  if (isTooClose || isTooFar) {
    score -= 10;
  }

  score = Math.max(0, Math.min(100, Math.round(score)));

  let status: 'optimal' | 'warning' | 'slouching' | 'tech_neck' | 'shoulder_tilt' | 'combined_hunch' | 'no_person' = 'optimal';
  let statusText = 'Optimal Alignment';

  if (isSlouching && isForwardHead) {
    status = 'combined_hunch';
    statusText = 'Hunching Forward & Slouching';
  } else if (isSlouching) {
    status = 'slouching';
    statusText = spineStatusText;
  } else if (isForwardHead) {
    status = 'tech_neck';
    statusText = neckStatusText;
  } else if (isShoulderTilted) {
    status = 'shoulder_tilt';
    statusText = shoulderStatusText;
  } else if (score < 82) {
    status = 'warning';
    statusText = 'Minor Postural Drift';
  }

  return {
    score,
    status,
    statusText,
    shoulderStatus,
    shoulderStatusText,
    spineStatus,
    spineStatusText,
    neckStatus,
    neckStatusText,
    forwardHeadAngle: Math.round(forwardHeadDelta),
    slouchRatio: parseFloat(slouchRatio.toFixed(3)),
    shoulderTiltAngle: Math.round(shoulderTiltAngle),
    distanceScale: parseFloat(distanceScale.toFixed(2)),
    isSlouching,
    isForwardHead,
    isShoulderTilted,
    isTooClose,
    isTooFar,
  };
}

export function drawPoseCanvas(
  ctx: CanvasRenderingContext2D,
  landmarks: PoseLandmarks,
  metrics: PostureMetrics,
  canvasWidth: number,
  canvasHeight: number,
  showSkeleton = true
) {
  ctx.clearRect(0, 0, canvasWidth, canvasHeight);

  if (!landmarks.nose) {
    return;
  }

  // Determine line & joint colors based on posture status
  let strokeColor = '#10B981'; // Emerald Green
  let fillColor = '#10B981';
  if (metrics.status === 'warning') {
    strokeColor = '#F59E0B'; // Amber
    fillColor = '#F59E0B';
  } else if (metrics.status === 'slouching') {
    strokeColor = '#EF4444'; // Red
    fillColor = '#EF4444';
  }

  if (!showSkeleton) {
    // Target indicator on nose
    const nose = landmarks.nose;
    ctx.beginPath();
    ctx.arc(nose.x, nose.y, 8, 0, 2 * Math.PI);
    ctx.fillStyle = fillColor;
    ctx.fill();
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 2;
    ctx.stroke();
    return;
  }

  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.strokeStyle = strokeColor;

  const keypointConnections: Array<[Keypoint | undefined, Keypoint | undefined]> = [
    // Head / Neck
    [landmarks.leftEar, landmarks.leftEye],
    [landmarks.rightEar, landmarks.rightEye],
    [landmarks.leftEye, landmarks.nose],
    [landmarks.rightEye, landmarks.nose],
    [landmarks.leftEar, landmarks.leftShoulder],
    [landmarks.rightEar, landmarks.rightShoulder],
    // Shoulders
    [landmarks.leftShoulder, landmarks.rightShoulder],
    // Arms
    [landmarks.leftShoulder, landmarks.leftElbow],
    [landmarks.leftElbow, landmarks.leftWrist],
    [landmarks.rightShoulder, landmarks.rightElbow],
    [landmarks.rightElbow, landmarks.rightWrist],
  ];

  // Draw Skeleton Lines
  keypointConnections.forEach(([p1, p2]) => {
    if (p1 && p2) {
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.stroke();
    }
  });

  // Draw Keypoint Nodes
  const keypointsToDraw = [
    landmarks.nose,
    landmarks.leftEye,
    landmarks.rightEye,
    landmarks.leftEar,
    landmarks.rightEar,
    landmarks.leftShoulder,
    landmarks.rightShoulder,
    landmarks.leftElbow,
    landmarks.rightElbow,
    landmarks.leftWrist,
    landmarks.rightWrist,
  ];

  keypointsToDraw.forEach((kp) => {
    if (kp) {
      ctx.beginPath();
      ctx.arc(kp.x, kp.y, 6, 0, 2 * Math.PI);
      ctx.fillStyle = fillColor;
      ctx.fill();
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  });

  // Draw Center Alignment Guideline if shoulders exist
  if (landmarks.leftShoulder && landmarks.rightShoulder) {
    const shoulderMidX = (landmarks.leftShoulder.x + landmarks.rightShoulder.x) / 2;

    ctx.beginPath();
    ctx.setLineDash([6, 6]);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
    ctx.lineWidth = 2;
    ctx.moveTo(shoulderMidX, 0);
    ctx.lineTo(shoulderMidX, canvasHeight);
    ctx.stroke();
    ctx.setLineDash([]); // Reset line dash
  }
}
