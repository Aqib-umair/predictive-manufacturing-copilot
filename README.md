# DigitalTwin.ai — Predictive Manufacturing Copilot 🏭⚡

> **Industrial Predictive Intelligence & Decision-Support Platform for Vehicle Assembly Lines**

[![Next.js](https://img.shields.io/badge/Next.js-14.2.15-black?style=flat&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-3.4-38bdf8?style=flat&logo=tailwind-css)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

---

## 🌟 Overview

**DigitalTwin.ai** is an industrial predictive intelligence platform that creates a high-fidelity virtual representation of an automotive assembly line. It transforms continuous factory telemetry into early trend detection, bottleneck forecasting, defect risk assessment, root cause isolation, and actionable recommendations for line supervisors.

### 💡 Core Operating Principle
> **"System recommends. Human decides."**  
> The system detects micro-drifts and generates ranked mitigations, but **never automatically controls physical machinery**. The human supervisor maintains final operational authority.

---

## 🔄 End-to-End Decision Support Pipeline

```
                    DIGITALTWIN.AI
                         │
                         ▼
              ┌────────────────────┐
              │ Production Simulator│  (40 stations, continuous vehicle stream)
              └─────────┬──────────┘
                        │
                        ▼
              ┌────────────────────┐
              │    Digital Twin    │  (Virtual Assembly Line, Zones A–D)
              └─────────┬──────────┘
                        │
            ┌───────────┼────────────┐
            ▼           ▼            ▼
       Trend Engine  Quality       Sensor
      (Slope, Drift)  Engine      Estimator (S12 Gap, 78% Conf)
            │           │            │
            └───────────┼────────────┘
                        ▼
              ┌────────────────────┐
              │ Intelligence Engine│
              │  - Bottleneck Risk │  (Station 18: 82% Risk, ~7 veh breach)
              │  - Defect Risk     │  (78% Elevated Quality Risk)
              │  - Root Cause Path │  (S31 -> S25 -> S20 -> S18)
              └─────────┬──────────┘
                        ▼
              ┌────────────────────┐
              │ Recommendation     │  ("Inspect Torque Tool A2", "Rebalance Flow")
              │      Engine        │
              └─────────┬──────────┘
                        ▼
              ┌────────────────────┐
              │ Supervisor UI      │  (Kinetic Precision Design System)
              └─────────┬──────────┘
                        ▼
             HUMAN SUPERVISOR DECISION ("System recommends. Human decides.")
```

---

## 🚀 Application Modules & Screens

1. **Overview — Command Center (`/`)**
   - Top KPI Bento Cards (Vehicles Produced, Line Efficiency, Predicted Issues, Critical Stations).
   - Live Assembly Line Topology (S01–S40) with color-coded health states and pulsating critical ring on S18.
   - Top Risk Alert (82% Predicted Risk, cycle time 60.4s vs. 58.3s baseline).
   - Primary Risk Contributors bar breakdown (Cycle Drift 45%, Torque Variance 35%, Upstream 20%).
   - Real-time Cycle Time Prediction Timeline chart with measured data, predicted trajectory, and breach horizon (~7 vehicles).
   - AI Recommended Action card with direct dispatch triggers.

2. **Line Twin — Digital Factory (`/line-twin`)**
   - Multi-zone digital factory canvas across Zones A, B, C, and D (40 assembly cells).
   - Live buffer saturation gauges, telemetry indicators, and slide-out station inspection drawer.

3. **Station Intelligence — S18 Door Assembly (`/station-intelligence`)**
   - Deep-dive station telemetry and interactive station switcher.
   - Cycle-time trend & trajectory chart with breach annotations.
   - Risk signal explainability (Cycle Drift HIGH, Vision Latency MED).
   - Direct Measured vs. AI-Inferred sensor lineage (PLC Timestamps vs. J3 Joint Friction 92% Conf, Thermal 78% Conf).

4. **Defect Intelligence (`/defect-intelligence`)**
   - Circular SVG overall defect risk gauge (78% Elevated).
   - Failure modes breakdown (Door gap & flush alignment 42%, Fastener under-torque 31%, Seam bead 15%, Weld spatter 12%).
   - Cross-station AI signal correlation matrix.

5. **Root Cause Analysis (`/root-cause`)**
   - Backward causal investigation path ($\text{S31 Quality Event} \rightarrow \text{S25} \rightarrow \text{S20} \rightarrow \text{S18 Likely Contributor} \rightarrow \text{S17}$).
   - Probable root causes ranked by likelihood (Tool A2 Calibration Drift 46%, S17 Bracket Tolerance 27%, Thermal 14%, Shift 8%, Other 5%).

6. **Recommendations Decision Hub (`/recommendations`)**
   - Actionable AI recommendation cards with diagnostic reason, impact analysis, urgency level, and confidence scores.
   - Interactive supervisor decision triggers (*Dispatch Maintenance*, *Acknowledge & Monitor*, *Dismiss*).
   - Immutable supervisor decision audit trail.

7. **Simulation Control Center (`/simulation`)**
   - Scenario switcher (*Normal Production*, *Station 18 Slowdown*, *Sensor Failure*, *Defect Propagation*, *Cascading Multi-Bottlenecks*).
   - **Interactive Station 18 Cycle Time Controller Slider** ($56.0\text{s}$ to $66.0\text{s}$).
   - PRD demo sequence buttons ($58 \rightarrow 59 \rightarrow 60 \rightarrow 61 \rightarrow 62\text{s}$).
   - Simulation clock speed controls ($1\times, 2\times, 5\times, 10\times$), Step $+1$ Vehicle, Play/Pause.

8. **Production Stream Table (`/production`)**
   - Live simulated vehicle stream recording VINs, timestamps, cycle times, torque, temperature, vibration, and QA gate results with search and filtering.

---

## 🛠️ Technology Stack

| Layer | Technology |
|---|---|
| **Framework** | Next.js 14 (App Router) |
| **Language** | TypeScript (Strict Types) |
| **Styling** | Tailwind CSS (Kinetic Precision Design Tokens) |
| **Data Visualization** | Recharts & SVG Precision Renderers |
| **Icons & Typography** | Google Material Symbols & Lucide React, Inter, JetBrains Mono |
| **State Management** | React Context + In-Memory Reactive Simulation Layer |
| **Deployment** | Vercel Ready (Self-contained, Zero-Config) |

---

## ⚡ Quick Start

### 1. Clone the repository
```bash
git clone https://github.com/Aqib-umair/predictive-manufacturing-copilot.git
cd predictive-manufacturing-copilot
```

### 2. Install dependencies
```bash
npm install
```

### 3. Run development server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) with your browser.

### 4. Build for production
```bash
npm run build
npm run start
```

### 5. Run algorithm test suite
```bash
npx ts-node test-algorithms.js
```

---

## 🏆 Key Demonstration Scenarios

* **Station 18 Slowdown**: Observe Station 18 cycle time rise from $58\text{s} \rightarrow 62\text{s}$. The trend engine detects upward linear drift ($+0.4\text{s/veh}$), risk surges to $82\%$, and predicts a bottleneck breach within $\sim 7$ vehicles.
* **Sensor Gap Estimation**: Station 12 torque transducer is offline. The system infers condition from neighbor cells with $78\%$ confidence and explicitly labels it `INFERRED`.
* **Decision Support Loop**: Click *"Dispatch Maintenance"* in Recommendations to execute the human supervisor decision and watch the digital factory stabilize back to $58.2\text{s}$ baseline.

---

## 📄 License
This project is licensed under the MIT License.
