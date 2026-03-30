# CFRP Circular Lab

An application-style interactive learning experience on the recyclability of carbon fiber composites (CFRP).

## What this is

This is not a slide deck. It is a self-contained interactive web application that teaches CFRP recyclability through:

- scenario choice
- material-layer exploration
- waste accumulation simulation
- recycling method trade-off modeling
- guided what-if missions
- a gamified engineering decision challenge
- a circular economy future-state model

## Files

- `index.html` - application layout and modules
- `styles.css` - dark glassmorphism UI and responsive visuals
- `script.js` - simulation logic, interaction wiring, and learning feedback

## Run locally

Open `index.html` in a browser.

If you want a local server:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Application Overview

The experience is designed like a product demo plus simulation tool:

1. Intro Experience
   The user chooses how to handle real CFRP waste streams and sees immediate consequences.
2. Material Explorer
   The user toggles CFRP layers to understand why the material is both high-performance and hard to recycle.
3. Problem Simulator
   The user changes production, recycling rate, and time horizon to see waste accumulation and landfill pressure.
4. Recycling Lab
   The user tunes recycling method, process intensity, energy, and budget and watches quality, cost, environmental impact, and scalability update in real time.
5. What-If Scenario Engine
   Preset missions load realistic priorities and explain why different methods dominate under different constraints.
6. Decision Challenge
   The user selects a recycling strategy under constraints and gets a scored outcome.
7. Future Vision Module
   The user explores how technology maturity, policy, and market demand change circularity outcomes.

## Module-by-Module Breakdown

### 1. Intro Experience

- Purpose:
  Create a hook using real waste streams and force an immediate decision.
- UI layout:
  Split view with a visual waste-source selector on the left and action cards on the right.
- User interactions:
  Click a waste source, then choose landfill, incineration, mechanical recovery, or advanced recycling.
- Visual elements:
  Highlight cards, urgency metrics, and narrative feedback box.
- Logic:
  Different waste sources change framing and urgency; pathway selection shows qualitative system-level outcomes.
- Learning:
  CFRP waste is context-dependent, and disposal choices can destroy embedded material value.

### 2. Material Explorer

- Purpose:
  Reveal that CFRP recyclability is controlled by the interaction of fibers, resin, and laminate structure.
- UI layout:
  3D-styled layered stack on the left, live property cards and explanations on the right.
- User interactions:
  Toggle Fiber, Resin, and Structure layers on and off.
- Visual elements:
  Layered stack with perspective, dynamic property cards, contextual explanation tiles.
- Logic:
  Visible layers alter strength-to-weight, mass efficiency, recyclability, and repair complexity scores.
- Learning:
  The resin matrix is central to the recycling challenge, while fiber integrity determines recovered value.

### 3. Problem Simulator

- Purpose:
  Show how waste grows when production outpaces recycling.
- UI layout:
  Controls on the left, animated bar chart and landfill pressure meter on the right.
- User interactions:
  Adjust production rate, recycling rate, and time horizon.
- Visual elements:
  Multi-year grouped bars for generated, recovered, and lost waste plus landfill pressure progress bar.
- Logic:
  Annual waste scales with production and modest growth over time; recovered waste equals waste multiplied by recycling fraction.
- Learning:
  Even moderate recycling rates can fail if CFRP adoption grows faster than recovery infrastructure.

### 4. Recycling Lab

- Purpose:
  Teach the core engineering trade-offs among mechanical recycling, pyrolysis, and solvolysis.
- UI layout:
  Method selector and process controls on the left, output dashboard and trade-off bars on the right.
- User interactions:
  Switch recycling method and adjust temperature/process intensity, energy input, and budget cap.
- Visual elements:
  Segmented control, sliders, KPI cards, and animated bar tracks.
- Logic:
  Each method has different baselines and sensitivities for quality, cost, impact, and scalability.
- Learning:
  Better fiber retention usually costs more and can reduce scalability; low-cost methods often downcycle.

### 5. What-If Scenario Engine

- Purpose:
  Turn the lab into guided missions with realistic priorities.
- UI layout:
  Preset scenario cards on top, scenario output and explanation panels below.
- User interactions:
  Click a mission to preload lab settings and compare outcomes.
- Visual elements:
  Mission cards, loaded recommendation panel, explanation panel.
- Logic:
  Each scenario sets method, intensity, energy, and budget based on sector priorities.
- Learning:
  Best recycling strategy depends on application value, budget pressure, and sustainability goals.

### 6. Decision Challenge

- Purpose:
  Test whether the learner can choose a method under constraints.
- UI layout:
  Challenge brief on the left, radial score display and breakdown on the right.
- User interactions:
  Select one method and view scoring.
- Visual elements:
  Circular score ring and score components.
- Logic:
  Final score is a weighted sum of cost fit, quality fit, and sustainability fit.
- Learning:
  Engineering decisions are multi-objective, and no single recycling pathway is always optimal.

### 7. Future Vision Module

- Purpose:
  Show how systemic progress changes CFRP circularity.
- UI layout:
  three system sliders on the left, circular flow diagram and future metrics on the right.
- User interactions:
  Adjust technology maturity, policy support, and market demand.
- Visual elements:
  Animated loop diagram and circularity KPIs.
- Logic:
  Closed-loop recovery rises when technical readiness, regulation, and market pull rise together.
- Learning:
  Recyclability is not only a chemistry problem; it is also a systems, policy, and market problem.

## Simulator Logic

### Recycling method relationships

- Mechanical:
  low cost, low quality retention, high scalability
- Pyrolysis:
  medium cost, medium-high quality retention, moderate scalability, higher thermal impact
- Solvolysis:
  high cost, high quality retention, lower current scalability, strong circularity potential

### Core equations used in the lab

For a chosen method with method-specific coefficients:

```text
quality = clamp(baseQuality + (temperature - 50)*temperatureGain + (energy - 50)*energyGain)

cost = clamp(baseCost + temperature*costTemp + energy*costEnergy + methodPenalty)

impact = clamp(baseImpact + temperature*impactTemp + energy*impactEnergy - methodCredit)

scalability = clamp(baseScale - temperature*scalePenalty + budget*0.12 - cost*0.18)
```

### Waste accumulation logic

```text
annualWaste(year) = productionRate * (0.72 + 0.026*year)
annualRecovered = annualWaste * recyclingRate
annualLost = annualWaste - annualRecovered
```

### Challenge scoring logic

```text
totalScore = 0.35*costScore + 0.35*qualityScore + 0.30*impactScore
```

This keeps trade-offs realistic without overloading the learner with opaque math.

## UI/UX Design Description

- Dark theme with layered gradients and subtle grid texture
- Glassmorphism panels with blur and soft borders
- Large product-style typography using `Syne`
- Minimal text blocks and short narrative prompts
- Responsive single-page flow
- Animated feedback on every interaction
- App-like side navigation instead of slide pagination

### Narrative layer examples used in the app

- "Try increasing production faster than recycling."
- "Notice how the same matrix that protects fibers also blocks easy separation."
- "Push temperature higher and watch quality improve while cost rises."
- "This is the core industrial tension: better recovery can fail if economics do not align."

## Implementation Plan

### Option A: Streamlit (Python)

- Architecture:
  one `app.py` with session state for module state and scenario presets
- Components:
  sidebar navigation, slider controls, Plotly charts, custom HTML/CSS blocks for premium styling
- Best for:
  fast prototyping, classroom demos, engineering teams already using Python

### Option B: Web app (HTML/CSS/JS)

- Architecture:
  single-page app with semantic sections, CSS-driven visuals, and a central JS state store
- Components:
  module navigation, simulation engine, scenario presets, chart renderer, scoring system
- Best for:
  lightweight sharing, easy hosting, clean visual control, no framework requirement

### Option C: React-based UI

- Architecture:
  `App` shell, module route/state layer, reusable controls, chart components, simulation hooks
- Components:
  `SidebarNav`, `IntroModule`, `MaterialExplorer`, `WasteSimulator`, `RecyclingLab`, `ScenarioEngine`, `DecisionChallenge`, `FutureVision`
- Best for:
  scaling into a production educational product with state management and analytics

## Example Pseudo-Code

### Generic simulation engine

```js
state = {
  method: "pyrolysis",
  temperature: 60,
  energy: 55,
  budget: 70
}

function computeOutputs(state, model) {
  quality = clamp(model.baseQuality + (state.temperature - 50) * model.tempGain)
  cost = clamp(model.baseCost + state.temperature * model.costTemp + state.energy * model.costEnergy)
  impact = clamp(model.baseImpact + state.temperature * model.impactTemp + state.energy * model.impactEnergy)
  scalability = clamp(model.baseScale - state.temperature * model.scalePenalty + state.budget * 0.12 - cost * 0.18)
  return { quality, cost, impact, scalability }
}
```

### React component sketch

```jsx
function RecyclingLab() {
  const [method, setMethod] = useState("mechanical");
  const [temperature, setTemperature] = useState(38);
  const [energy, setEnergy] = useState(42);
  const [budget, setBudget] = useState(65);

  const outputs = computeOutputs({ method, temperature, energy, budget }, models[method]);

  return (
    <LabLayout>
      <MethodSelector value={method} onChange={setMethod} />
      <Slider label="Temperature" value={temperature} onChange={setTemperature} />
      <Slider label="Energy" value={energy} onChange={setEnergy} />
      <Slider label="Budget" value={budget} onChange={setBudget} />
      <OutputCards outputs={outputs} />
      <TradeoffBars outputs={outputs} />
    </LabLayout>
  );
}
```

### Streamlit sketch

```python
method = st.segmented_control("Method", ["Mechanical", "Pyrolysis", "Solvolysis"])
temperature = st.slider("Temperature", 20, 100, 38)
energy = st.slider("Energy", 10, 100, 42)
budget = st.slider("Budget", 20, 120, 65)

outputs = compute_outputs(method, temperature, energy, budget)
st.metric("Fiber quality retained", f"{outputs['quality']:.0f}%")
st.metric("Cost", f"${outputs['cost']:.1f}/kg")
st.metric("Environmental impact", f"{outputs['impact']:.0f}/100")
st.metric("Scalability", f"{outputs['scalability']:.0f}/100")
```

## Next upgrade ideas

- Replace the layer stack with WebGL or Three.js fiber/resin geometry
- Add real dataset overlays for aerospace and wind waste volumes
- Add sound design and guided voice narration
- Save learner decisions and compare strategy paths over time
