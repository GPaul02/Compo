const state = {
  activeModule: "intro",
  introScenario: "aircraft",
  selectedLayers: {
    fiber: true,
    resin: true,
    structure: true,
  },
  lab: {
    method: "mechanical",
    temperature: 38,
    energy: 42,
    budget: 65,
  },
  challenge: {
    feedstock: "Offshore blade decommissioning waste",
    budget: 58,
    quality: 62,
    impactCap: 48,
  },
};

const introScenarios = {
  aircraft: {
    source: "Aircraft manufacturing scrap",
    volume: "24,000 t/yr",
    urgency: "High",
    narration: "Aerospace scrap is fiber-rich and expensive. Throwing it away means losing premium embedded value.",
  },
  turbine: {
    source: "Retired wind turbine blades",
    volume: "43,000 t/yr",
    urgency: "Very high",
    narration: "Blade waste is bulky and difficult to cut, transport, and separate, so logistics become part of recycling.",
  },
  auto: {
    source: "Automotive trim and structural scrap",
    volume: "17,500 t/yr",
    urgency: "Medium",
    narration: "Automotive scrap is diverse and cost-sensitive. Recycling must be fast and affordable to make sense.",
  },
};

const introChoices = {
  landfill: "Landfill solves the problem only on paper. CFRP stays durable, occupies volume, and loses all future material value.",
  incinerate: "Incineration can recover some energy from resin, but valuable fibers are destroyed and carbon intensity remains high.",
  downcycle: "Mechanical recovery is accessible and cheap, but chopped fibers lose length and performance, limiting applications.",
  recover: "Advanced recycling keeps more value in circulation. It costs more up front but can preserve fiber function for reuse.",
};

const methodModels = {
  mechanical: {
    baseQuality: 46,
    baseCost: 18,
    baseImpact: 28,
    baseScale: 82,
    temperatureGain: 0.08,
    energyGain: 0.05,
    costTemp: 0.06,
    costEnergy: 0.05,
    impactTemp: 0.05,
    impactEnergy: 0.08,
    scalePenalty: 0.03,
  },
  pyrolysis: {
    baseQuality: 71,
    baseCost: 40,
    baseImpact: 45,
    baseScale: 64,
    temperatureGain: 0.22,
    energyGain: 0.11,
    costTemp: 0.16,
    costEnergy: 0.12,
    impactTemp: 0.18,
    impactEnergy: 0.15,
    scalePenalty: 0.08,
  },
  solvolysis: {
    baseQuality: 82,
    baseCost: 58,
    baseImpact: 38,
    baseScale: 48,
    temperatureGain: 0.16,
    energyGain: 0.09,
    costTemp: 0.18,
    costEnergy: 0.16,
    impactTemp: 0.12,
    impactEnergy: 0.08,
    scalePenalty: 0.12,
  },
};

const scenarioPresets = {
  aircraftWing: {
    title: "Recycle aircraft wing waste",
    method: "solvolysis",
    temperature: 72,
    energy: 66,
    budget: 92,
    outcome: "High fiber retention with premium operating cost",
    explanation: "Aircraft waste contains high-value fibers, so preserving tensile performance matters more than minimizing cost. Solvolysis uses chemistry to separate resin more gently, which protects fiber quality.",
  },
  autoScrap: {
    title: "Low-cost automotive scrap",
    method: "mechanical",
    temperature: 34,
    energy: 28,
    budget: 42,
    outcome: "Affordable throughput with lower-value material output",
    explanation: "Automotive scrap usually needs speed and cost control. Mechanical processing works because the business case favors volume handling even if recovered fibers become shorter and less structurally useful.",
  },
  sustainabilityMax: {
    title: "Maximize sustainability",
    method: "solvolysis",
    temperature: 61,
    energy: 54,
    budget: 105,
    outcome: "Low waste leakage and strong circularity, but scale is slower",
    explanation: "This mission prioritizes closed-loop recovery and minimizing landfill leakage. Solvolysis scores well because it preserves material value while avoiding the highest thermal damage pathways.",
  },
};

const layerNarratives = {
  fiber: "Carbon fibers deliver stiffness and strength. If they shorten or oxidize, reused performance drops sharply.",
  resin: "The thermoset resin locks the system together, which is why CFRP is durable and why separation is difficult.",
  structure: "Layup orientation creates anisotropic performance. Recycling often breaks this carefully engineered architecture apart.",
};

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function $(id) {
  return document.getElementById(id);
}

function setLearningMode(text) {
  $("learningMode").textContent = text;
}

function activateModule(target) {
  document.querySelectorAll(".module").forEach((module) => {
    module.classList.toggle("active", module.id === target);
  });
  document.querySelectorAll(".nav-item").forEach((button) => {
    button.classList.toggle("active", button.dataset.target === target);
  });
  state.activeModule = target;

  const labels = {
    intro: "Explore the waste problem",
    explorer: "Inspect the material system",
    simulator: "Model waste accumulation",
    lab: "Tune recycling trade-offs",
    scenarios: "Run guided engineering missions",
    challenge: "Make a constrained decision",
    future: "Project a circular future",
  };
  setLearningMode(labels[target]);
}

function updateIntroScenario(scenarioKey) {
  state.introScenario = scenarioKey;
  const scenario = introScenarios[scenarioKey];
  $("introSource").textContent = scenario.source;
  $("introVolume").textContent = scenario.volume;
  $("introUrgency").textContent = scenario.urgency;
  $("introNarration").textContent = scenario.narration;

  document.querySelectorAll(".waste-card").forEach((card) => {
    card.classList.toggle("active", card.dataset.scenario === scenarioKey);
  });
}

function updateExplorer() {
  const selected = state.selectedLayers;
  document.querySelector(".fiber-layer").classList.toggle("hidden", !selected.fiber);
  document.querySelector(".resin-layer").classList.toggle("hidden", !selected.resin);
  document.querySelector(".structure-layer").classList.toggle("hidden", !selected.structure);

  let strength = 4.8;
  let weight = 4.4;
  let recycle = 8.5;
  let repair = 3.8;

  if (selected.fiber) {
    strength += 3.8;
    weight += 2.4;
    recycle -= 1.6;
    repair += 1.4;
  }
  if (selected.resin) {
    strength += 1.6;
    weight += 1.8;
    recycle -= 2.7;
    repair += 2.1;
  }
  if (selected.structure) {
    strength += 1.0;
    weight += 0.2;
    recycle -= 0.8;
    repair += 0.4;
  }

  $("propStrength").textContent = `${clamp(strength, 0, 10).toFixed(1)} / 10`;
  $("propWeight").textContent = `${clamp(weight, 0, 10).toFixed(1)} / 10`;
  $("propRecycle").textContent = `${clamp(recycle, 0, 10).toFixed(1)} / 10`;
  $("propRepair").textContent = `${clamp(repair, 0, 10).toFixed(1)} / 10`;

  const visibleNarratives = Object.entries(selected)
    .filter(([, active]) => active)
    .map(([key]) => `<div class="explainer-item">${layerNarratives[key]}</div>`)
    .join("");

  $("explainerList").innerHTML =
    visibleNarratives ||
    `<div class="explainer-item">Hide everything and the engineered composite disappears. CFRP performance comes from the interaction of all three layers.</div>`;
}

function updateProblemSimulator() {
  const production = Number($("productionRate").value);
  const recycling = Number($("recyclingRate").value);
  const horizon = Number($("timeHorizon").value);

  $("productionValue").textContent = production;
  $("recyclingValue").textContent = recycling;
  $("timeValue").textContent = horizon;

  const chart = $("wasteChart");
  chart.innerHTML = "";

  let totalWaste = 0;
  let recovered = 0;
  let lost = 0;
  const points = [];

  for (let year = 1; year <= horizon; year += 1) {
    const annualWaste = production * (0.72 + year * 0.026);
    const annualRecovered = annualWaste * (recycling / 100);
    const annualLost = annualWaste - annualRecovered;

    totalWaste += annualWaste;
    recovered += annualRecovered;
    lost += annualLost;
    points.push({ annualWaste, annualRecovered, annualLost });
  }

  const maxWaste = Math.max(...points.map((p) => p.annualWaste), 1);
  points.forEach((point) => {
    const group = document.createElement("div");
    group.className = "bar-group";
    const generated = document.createElement("div");
    generated.className = "bar generated";
    generated.style.height = `${(point.annualWaste / maxWaste) * 100}%`;
    const rec = document.createElement("div");
    rec.className = "bar recovered";
    rec.style.height = `${(point.annualRecovered / maxWaste) * 100}%`;
    const ls = document.createElement("div");
    ls.className = "bar lost";
    ls.style.height = `${(point.annualLost / maxWaste) * 100}%`;
    group.append(generated, rec, ls);
    chart.append(group);
  });

  $("totalWaste").textContent = `${Math.round(totalWaste)} kt`;
  $("recoveredWaste").textContent = `${Math.round(recovered)} kt`;
  $("lostWaste").textContent = `${Math.round(lost)} kt`;

  const landfillPressure = clamp((lost / totalWaste) * 100, 0, 100);
  $("landfillFill").style.width = `${landfillPressure}%`;
  $("impactBadge").textContent =
    landfillPressure > 70
      ? "Landfill pressure: Severe"
      : landfillPressure > 45
        ? "Landfill pressure: Elevated"
        : "Landfill pressure: Moderate";
  $("simNarration").textContent =
    recycling > 60
      ? "Recovery is keeping up with growth. Notice how the lost-waste bars flatten and the landfill meter relaxes."
      : "Production is outrunning recovery. Waste leakage compounds over time because each year adds more unrecovered composite.";
}

function computeLabOutputs() {
  const { method, temperature, energy, budget } = state.lab;
  const model = methodModels[method];

  const quality = clamp(
    model.baseQuality +
      (temperature - 50) * model.temperatureGain +
      (energy - 50) * model.energyGain,
    20,
    96
  );

  const cost = clamp(
    model.baseCost +
      temperature * model.costTemp +
      energy * model.costEnergy +
      (method === "solvolysis" ? 4 : 0),
    10,
    120
  );

  const impact = clamp(
    model.baseImpact +
      temperature * model.impactTemp +
      energy * model.impactEnergy -
      (method === "solvolysis" ? 6 : 0),
    10,
    100
  );

  const scalability = clamp(
    model.baseScale - temperature * model.scalePenalty + budget * 0.12 - cost * 0.18,
    12,
    96
  );

  return { quality, cost, impact, scalability, withinBudget: cost <= budget };
}

function labInsightText(method, outputs) {
  const names = {
    mechanical: "Mechanical recycling",
    pyrolysis: "Pyrolysis",
    solvolysis: "Solvolysis",
  };

  if (!outputs.withinBudget) {
    return `${names[method]} is breaching the budget cap. This is the core industrial tension: technically better recovery can fail if economics are not aligned.`;
  }

  if (outputs.quality > 80 && outputs.impact < 55) {
    return `${names[method]} is hitting a strong balance here. High retained fiber quality means the recovered material can compete for higher-value reuse.`;
  }

  if (outputs.scalability > 75) {
    return `${names[method]} is operationally attractive at scale, but the quality bar shows why easy rollout does not always equal best circular performance.`;
  }

  return `Notice the trade-off: pushing process intensity helps separation and fiber retention, but cost and environmental load rise with it.`;
}

function updateLab() {
  const { method } = state.lab;
  document.querySelectorAll(".method-button").forEach((button) => {
    button.classList.toggle("active", button.dataset.method === method);
  });

  $("temperature").value = state.lab.temperature;
  $("energy").value = state.lab.energy;
  $("budget").value = state.lab.budget;
  $("temperatureValue").textContent = state.lab.temperature;
  $("energyValue").textContent = state.lab.energy;
  $("budgetValue").textContent = state.lab.budget;

  const outputs = computeLabOutputs();
  $("fiberQuality").textContent = `${outputs.quality.toFixed(0)}%`;
  $("processCost").textContent = `$${outputs.cost.toFixed(1)}/kg`;
  $("envImpact").textContent = `${outputs.impact.toFixed(0)} / 100`;
  $("scalability").textContent = `${outputs.scalability.toFixed(0)} / 100`;

  $("qualityBar").style.width = `${outputs.quality}%`;
  $("costBar").style.width = `${Math.min(outputs.cost, 100)}%`;
  $("impactBar").style.width = `${outputs.impact}%`;
  $("scaleBar").style.width = `${outputs.scalability}%`;

  $("labInsight").textContent = labInsightText(method, outputs);
  $("labNarration").textContent =
    method === "mechanical"
      ? "Mechanical recycling is accessible and scalable, but fiber length damage limits future structural reuse."
      : method === "pyrolysis"
        ? "Pyrolysis burns away resin at elevated temperature. Good recovery is possible, but thermal damage and energy demand stay in play."
        : "Solvolysis uses solvents to separate resin and often protects fibers better, though cost, chemistry handling, and throughput remain challenges.";
}

function loadScenarioPreset(key) {
  const preset = scenarioPresets[key];
  document.querySelectorAll(".scenario-select").forEach((button) => {
    button.classList.toggle("selected", button.dataset.scenarioPreset === key);
  });

  state.lab.method = preset.method;
  state.lab.temperature = preset.temperature;
  state.lab.energy = preset.energy;
  state.lab.budget = preset.budget;

  $("scenarioTitle").textContent = preset.title;
  $("scenarioMethod").textContent = preset.method[0].toUpperCase() + preset.method.slice(1);
  $("scenarioOutcome").textContent = preset.outcome;
  $("scenarioExplanation").textContent = preset.explanation;
  $("scenarioNarration").textContent = `Scenario loaded. Compare the preset values in the Recycling Lab and ask why this engineering priority changes the best method.`;

  updateLab();
}

function scoreChallenge(method) {
  const challengeProfiles = {
    mechanical: { quality: 48, cost: 28, impact: 34 },
    pyrolysis: { quality: 74, cost: 56, impact: 52 },
    solvolysis: { quality: 84, cost: 72, impact: 39 },
  };

  const profile = challengeProfiles[method];
  const costScore = clamp(100 - Math.max(profile.cost - state.challenge.budget, 0) * 4, 10, 100);
  const qualityScore = clamp(100 - Math.max(state.challenge.quality - profile.quality, 0) * 3.5, 10, 100);
  const impactScore = clamp(100 - Math.max(profile.impact - state.challenge.impactCap, 0) * 4.2, 10, 100);
  const total = Math.round(costScore * 0.35 + qualityScore * 0.35 + impactScore * 0.3);

  return {
    total,
    costScore: Math.round(costScore),
    qualityScore: Math.round(qualityScore),
    impactScore: Math.round(impactScore),
    profile,
  };
}

function updateChallenge(method) {
  document.querySelectorAll(".challenge-choice").forEach((button) => {
    button.classList.toggle("selected", button.dataset.answer === method);
  });

  const result = scoreChallenge(method);
  $("challengeScore").textContent = result.total;
  $("scoreRing").style.background = `radial-gradient(circle at center, rgba(8, 19, 31, 0.9) 52%, transparent 53%), conic-gradient(var(--accent) ${result.total * 3.6}deg, rgba(255, 255, 255, 0.08) 0deg 360deg)`;

  const summary =
    result.total > 82
      ? "Excellent match. You balanced practical cost with quality and sustainability requirements."
      : result.total > 60
        ? "Workable decision, but one constraint is underperforming."
        : "This choice misses too many constraints. Revisit the budget, quality floor, and environmental cap together.";

  $("challengeBreakdown").innerHTML = `
    <div class="explainer-item">Cost efficiency: <strong>${result.costScore}</strong></div>
    <div class="explainer-item">Quality fit: <strong>${result.qualityScore}</strong></div>
    <div class="explainer-item">Sustainability fit: <strong>${result.impactScore}</strong></div>
    <div class="explainer-item">${summary}</div>
  `;

  $("challengeNarration").textContent =
    method === "pyrolysis"
      ? "Pyrolysis often becomes the compromise option: good quality, borderline emissions, and manageable cost."
      : method === "solvolysis"
        ? "Solvolysis wins on material preservation but can fail under tighter budget caps."
        : "Mechanical recycling protects the budget, but low retained performance may violate the application needs.";
}

function updateFutureVision() {
  const maturity = Number($("maturity").value);
  const policy = Number($("policy").value);
  const demand = Number($("demand").value);

  $("maturityValue").textContent = maturity;
  $("policyValue").textContent = policy;
  $("demandValue").textContent = demand;

  const closedLoop = clamp(maturity * 5 + policy * 0.22 + demand * 0.18, 5, 92);
  const virginDisplacement = clamp(maturity * 3.5 + demand * 0.32 + policy * 0.1, 4, 84);
  const leakage = clamp(95 - closedLoop * 0.78 - policy * 0.18, 6, 92);

  $("closedLoopRate").textContent = `${closedLoop.toFixed(0)}%`;
  $("virginDisplacement").textContent = `${virginDisplacement.toFixed(0)}%`;
  $("wasteLeakage").textContent = `${leakage.toFixed(0)}%`;

  const svg = document.querySelector(".loop-svg");
  svg.classList.toggle("flowing", closedLoop > 40);
  const strokeAlpha = clamp(0.18 + closedLoop / 120, 0.2, 0.92);
  document.querySelectorAll(".loop-svg path").forEach((path) => {
    path.style.stroke = `rgba(105, 210, 255, ${strokeAlpha})`;
  });

  $("futureNarration").textContent =
    closedLoop > 65
      ? "The system is approaching a real circular economy. More recovered fiber replaces virgin material, and waste leakage shrinks."
      : "The loop is still weak. Technology, policy, and demand must rise together before recovered fiber can flow back into manufacturing at scale.";
}

function attachEvents() {
  document.querySelectorAll(".nav-item").forEach((button) => {
    button.addEventListener("click", () => activateModule(button.dataset.target));
  });

  document.querySelectorAll(".waste-card").forEach((card) => {
    card.addEventListener("click", () => updateIntroScenario(card.dataset.scenario));
  });

  document.querySelectorAll("#introChoices .choice-card").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll("#introChoices .choice-card").forEach((item) => item.classList.remove("selected"));
      button.classList.add("selected");
      $("introFeedback").textContent = introChoices[button.dataset.choice];
    });
  });

  document.querySelectorAll(".toggle").forEach((button) => {
    button.addEventListener("click", () => {
      const layer = button.dataset.layer;
      state.selectedLayers[layer] = !state.selectedLayers[layer];
      button.classList.toggle("active", state.selectedLayers[layer]);
      updateExplorer();
    });
  });

  ["productionRate", "recyclingRate", "timeHorizon"].forEach((id) => {
    $(id).addEventListener("input", updateProblemSimulator);
  });

  document.querySelectorAll(".method-button").forEach((button) => {
    button.addEventListener("click", () => {
      state.lab.method = button.dataset.method;
      updateLab();
    });
  });

  $("temperature").addEventListener("input", (event) => {
    state.lab.temperature = Number(event.target.value);
    updateLab();
  });
  $("energy").addEventListener("input", (event) => {
    state.lab.energy = Number(event.target.value);
    updateLab();
  });
  $("budget").addEventListener("input", (event) => {
    state.lab.budget = Number(event.target.value);
    updateLab();
  });

  document.querySelectorAll(".scenario-select").forEach((button) => {
    button.addEventListener("click", () => loadScenarioPreset(button.dataset.scenarioPreset));
  });

  document.querySelectorAll(".challenge-choice").forEach((button) => {
    button.addEventListener("click", () => updateChallenge(button.dataset.answer));
  });

  ["maturity", "policy", "demand"].forEach((id) => {
    $(id).addEventListener("input", updateFutureVision);
  });
}

function init() {
  attachEvents();
  updateIntroScenario(state.introScenario);
  updateExplorer();
  updateProblemSimulator();
  updateLab();
  updateFutureVision();
  activateModule("intro");
}

init();
