export interface TrendResult {
  trend: 'STABLE' | 'INCREASING' | 'DECREASING' | 'ABNORMAL';
  slope: number; // Seconds per vehicle
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  movingAverage: number;
  rSquared: number;
  consecutiveIncreases: number;
}

/**
 * Calculates ordinary least squares linear regression over cycle time sequence
 */
export function calculateLinearRegression(values: number[]): { slope: number; intercept: number; r2: number } {
  const n = values.length;
  if (n < 2) {
    return { slope: 0, intercept: values[0] || 0, r2: 1 };
  }

  let sumX = 0;
  let sumY = 0;
  let sumXY = 0;
  let sumXX = 0;
  let sumYY = 0;

  for (let i = 0; i < n; i++) {
    const x = i + 1;
    const y = values[i];
    sumX += x;
    sumY += y;
    sumXY += x * y;
    sumXX += x * x;
    sumYY += y * y;
  }

  const denominator = n * sumXX - sumX * sumX;
  if (denominator === 0) {
    return { slope: 0, intercept: sumY / n, r2: 0 };
  }

  const slope = (n * sumXY - sumX * sumY) / denominator;
  const intercept = (sumY - slope * sumX) / n;

  // Correlation coefficient
  const numeratorR = n * sumXY - sumX * sumY;
  const denomR = Math.sqrt((n * sumXX - sumX * sumX) * (n * sumYY - sumY * sumY));
  const r = denomR === 0 ? 0 : numeratorR / denomR;
  const r2 = Math.min(1, Math.max(0, r * r));

  return { slope: Number(slope.toFixed(3)), intercept: Number(intercept.toFixed(2)), r2: Number(r2.toFixed(3)) };
}

/**
 * Statistical trend detection analyzing slope, consecutive drift, and moving averages
 */
export function analyzeCycleTimeTrend(history: number[]): TrendResult {
  if (!history || history.length === 0) {
    return {
      trend: 'STABLE',
      slope: 0,
      severity: 'LOW',
      movingAverage: 58.0,
      rSquared: 1,
      consecutiveIncreases: 0,
    };
  }

  const values = history.slice(-10); // Analyze recent window up to 10 points
  const { slope, r2 } = calculateLinearRegression(values);
  const movingAverage = Number((values.reduce((a, b) => a + b, 0) / values.length).toFixed(2));

  // Count consecutive increases from tail
  let consecutiveIncreases = 0;
  for (let i = values.length - 1; i > 0; i--) {
    if (values[i] > values[i - 1]) {
      consecutiveIncreases++;
    } else {
      break;
    }
  }

  let trend: 'STABLE' | 'INCREASING' | 'DECREASING' | 'ABNORMAL' = 'STABLE';
  if (slope > 0.08 || consecutiveIncreases >= 3) {
    trend = 'INCREASING';
  } else if (slope < -0.08) {
    trend = 'DECREASING';
  }

  // Determine severity based on slope steepness and consecutive drift
  let severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL' = 'LOW';
  if (slope >= 0.35 || (slope > 0.2 && consecutiveIncreases >= 4)) {
    severity = 'CRITICAL';
  } else if (slope >= 0.15 || consecutiveIncreases >= 3) {
    severity = 'HIGH';
  } else if (slope > 0.05 || consecutiveIncreases >= 2) {
    severity = 'MEDIUM';
  }

  return {
    trend,
    slope,
    severity,
    movingAverage,
    rSquared: r2,
    consecutiveIncreases,
  };
}
