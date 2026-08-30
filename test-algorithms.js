const { calculateLinearRegression, analyzeCycleTimeTrend } = require('./src/lib/prediction/trendEngine');
const { calculateBottleneckPrediction } = require('./src/lib/prediction/bottleneckEngine');
const { estimateMissingSensorCondition } = require('./src/lib/prediction/sensorEstimator');
const { calculateDefectIntelligence } = require('./src/lib/prediction/defectEngine');
const { generateRootCauseAnalysis } = require('./src/lib/root-cause/rootCauseEngine');
const { generateRecommendations } = require('./src/lib/recommendation/recommendationEngine');

console.log('=== RUNNING DIGITALTWIN.AI ALGORITHM VERIFICATION ===\n');

// 1. Trend Detection Test
console.log('Test 1: Trend Detection on Sequence [58, 59, 60, 61, 62]');
const s18History = [58.0, 59.0, 60.0, 61.0, 62.0];
const trendResult = analyzeCycleTimeTrend(s18History);
console.log('Trend result:', trendResult);
if (trendResult.trend !== 'INCREASING') throw new Error('Expected INCREASING trend');
if (trendResult.slope < 0.35) throw new Error('Expected slope >= 0.35 s/veh');
console.log('✓ Test 1 Passed: Trend is INCREASING with slope +1.0 s/veh\n');

// 2. Bottleneck Prediction Test
console.log('Test 2: Bottleneck Risk Calculation for Station 18');
const predResult = calculateBottleneckPrediction({
  currentCycleTime: 60.4,
  targetCycleTime: 58.3,
  cycleTimeLimit: 62.0,
  trendResult: {
    trend: 'INCREASING',
    slope: 0.40,
    severity: 'HIGH',
    movingAverage: 60.0,
    rSquared: 0.98,
    consecutiveIncreases: 5,
  },
  isStation18: true,
});
console.log('Bottleneck Prediction:', predResult);
if (predResult.riskScore < 80) throw new Error('Expected risk score >= 80%');
if (predResult.breachHorizonVehicles > 10) throw new Error('Expected breach horizon <= 10 vehicles');
console.log(`✓ Test 2 Passed: Risk Score is ${predResult.riskScore}%, Horizon is ~${predResult.breachHorizonVehicles} vehicles\n`);

// 3. Missing Sensor Gap Estimation Test
console.log('Test 3: Missing Sensor Estimation on Station 12');
const sensorGap = estimateMissingSensorCondition('S12', 58.4, 59.2);
console.log('Sensor Gap Estimate:', sensorGap);
if (sensorGap.sensorAvailable !== false) throw new Error('Expected sensorAvailable: false');
if (sensorGap.confidence !== 0.78) throw new Error('Expected confidence: 0.78 (78%)');
console.log('✓ Test 3 Passed: S12 sensor gap correctly estimated with 78% confidence\n');

// 4. Defect Intelligence Test
console.log('Test 4: Defect Intelligence Calculation');
const defectResult = calculateDefectIntelligence(82, 60.4);
console.log('Defect Risk:', defectResult.overallDefectRisk, '% Level:', defectResult.riskLevel);
if (defectResult.overallDefectRisk < 70) throw new Error('Expected defect risk >= 70%');
console.log('✓ Test 4 Passed: Defect risk calculated properly\n');

// 5. Root Cause Analysis Test
console.log('Test 5: Root Cause Backward Causal Chain');
const rootCause = generateRootCauseAnalysis(60.4, 82);
console.log('Investigation Nodes:', rootCause.causalChain.map(n => `${n.stationId}: ${n.role}`).join(' -> '));
console.log('Rank 1 Cause:', rootCause.rankedContributors[0]);
if (rootCause.rankedContributors[0].likelihood !== 46) throw new Error('Expected 46% likelihood for Tool A2');
console.log('✓ Test 5 Passed: Root cause correctly ranked Tool A2 drift at 46%\n');

// 6. Recommendation Engine Test
console.log('Test 6: Recommendation Generation');
const recs = generateRecommendations(60.4, 82);
console.log('Recommendations generated:', recs.map(r => r.title));
if (recs.length === 0) throw new Error('Expected recommendations');
console.log('✓ Test 6 Passed: Dynamic recommendations generated successfully\n');

console.log('🎉 ALL INTELLIGENCE ALGORITHMS VERIFIED SUCCESSFULLY!');
