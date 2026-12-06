"use strict";

// Canvas dimensions and common registration bounds from asset_manifest.json.
const assets = {
  A001: ["A001_desk_body.png", "Approval desk", 2172, 724, [235, 139, 1937, 602]],
  A002: ["A002_desk_front.png", "Desk front", 2172, 724, [235, 139, 1937, 602]],
  A003: ["A003_policy_placard.png", "Public rule", 1448, 1086, [84, 113, 1365, 989]],
  A004: ["A004_request_closed.png", "Closed request", 1254, 1254, [106, 163, 1149, 1061]],
  A005: ["A005_request_open.png", "Open request", 1254, 1254, [106, 163, 1149, 1061]],
  A006: ["A006_rulebook.png", "Standing rulebook", 1149, 1368, [182, 220, 951, 1139]],
  A007: ["A007_verification_receipt.png", "Verification receipt", 1122, 1402, [180, 224, 931, 1179]],
  A008: ["A008_records_closed.png", "Personal records", 1254, 1254, [109, 497, 1145, 1084]],
  A009: ["A009_records_open.png", "Open records folder", 1254, 1254, [109, 497, 1145, 1084]],
  A010: ["A010_paper_sheet.png", "Source sheet", 1254, 1254, [245, 161, 1009, 1093]],
  A011: ["A011_review_tray.png", "Internal review tray", 1254, 1254, [170, 428, 1084, 827]],
  A012: ["A012_audit_ledger.png", "Audit ledger", 1345, 1169, [184, 204, 1161, 971]],
  A013: ["A013_paperclips.png", "Paperclips", 1254, 1254, [224, 113, 1001, 1148]],
  A014: ["A014_laptop.png", "Large purchase", 1254, 1254, [76, 200, 1178, 1074]],
};

const lesson = [
  {
    "title": "From approval rules to the demo.",
    "premise": "Different work needs different checks.",
    "context": "Expense-approval analogy. Teaching illustration.",
    "script": [
      "The expense-approval example gives us the starting picture: routine paperclips follow a short path; a large purchase needs more checks and supporting evidence.",
      "We will keep that desk and map it to ExampleShop. A public-policy question can use a public rule. A request for a copy of someone's own personal data is a data subject access request, or DSAR.",
      "The purchase comparison explains the change in oversight. The demo checks who makes the request, which records it covers, and what evidence supports the next action."
    ],
    "cue": "The two familiar cues have resolved into labeled technical request types; the audience can see which source each needs.",
    "hold": "At least 5 seconds after the mapping and each example; proposed scene allocation 40 seconds."
  },
  {
    "title": "Define the job and its boundaries.",
    "premise": "Design first. Human decision before packaging.",
    "context": "Teaching illustration. Design remains proposed.",
    "script": [
      "A purchasing policy is the familiar rulebook. For ExampleShop, we design the assistant from two actual sources: Company Context and Privacy Rules and Boundaries.",
      "Scope means what the assistant may and may not do. We identify risks, propose safeguards, design the workflow and recovery, and decide how to evaluate it. A guardrail is a rule or check that limits what may happen next.",
      "These controls are proposed. A person then chooses accept, revise or hold. Packaging follows acceptance of that specific design. The source files and the assistant's proposal cannot approve themselves."
    ],
    "cue": "All six design responsibilities are visible; the three human choices remain unselected; packaging is only an outline.",
    "hold": "At least 6 seconds on the human boundary; proposed allocation 40 seconds."
  },
  {
    "title": "Standing rules. Current request.",
    "premise": "Keep the rules separate from the case facts.",
    "context": "Preview: Part 2",
    "script": [
      "We are now previewing Part 2, using the prepared configuration identified in the runbook. The fresh Part 1 design has its own release and decision.",
      "A configuration is the selected version of instructions and standing files. These three files define the business context, workflow and recovery, and output checks. The current request arrives separately as data. Selecting new work does not erase earlier work."
    ],
    "cue": "Three fixed module labels and the separate work tray are readable.",
    "hold": "At least 6 seconds for the three filenames and separate-release caption; proposed allocation 30 seconds."
  },
  {
    "title": "Answer from the public rule.",
    "premise": "Public policy. No personal records needed.",
    "context": "Preview: Part 2",
    "script": [
      "Recall the paperclips: routine work follows the short route. Here, the first question needs only the public rule: eligible items may be returned within thirty days of delivery.",
      "The answer moves from that rule to the support reply. No customer records or identity check are needed. This illustrates the oversight decision from Module 7: use the checks and information that the task actually requires."
    ],
    "cue": "Policy and reply remain side by side; record folder stayed closed.",
    "hold": "At least 5 seconds on the exact policy statement; proposed allocation 25 seconds."
  },
  {
    "title": "Check what supports the next step.",
    "premise": "An identified account still needs supporting evidence.",
    "context": "Preview: Part 2",
    "script": [
      "The access request changes what evidence we need. An account identifier locates an account; it does not verify the person.",
      "After a separate operator request, the assistant evaluates the recorded verification event: a supplied record of a verification outcome in this fictional case.",
      "It must belong to the active request and person and be valid at the case's stated time. Here, data scope means the permitted categories requested for this person. Record ownership, source agreement and other conditions also matter.",
      "The decision and audit row still need to be created and checked. The audit row records the checks and outcome. Package preparation requires its own explicit request."
    ],
    "cue": "Account identification and evidence evaluation are distinct; decision/audit evidence stays pending; preparation request is still required.",
    "hold": "Pause after account identification and recorded verification. Read for at least 6 seconds for final grouped requirements; proposed allocation 55 seconds."
  },
  {
    "title": "Show the evidence behind the result.",
    "premise": "Inspect what supports preparation.",
    "context": "Preview: Part 2",
    "script": [
      "Now open the approval desk. The familiar policy book, supporting documents, decision draft and ledger resolve into the actual sources, evidence and output records.",
      "When the operator requests package preparation, first create and check the draft decision and audit row. Only when their checks and the other required conditions are supported can the permitted records enter the scoped export. That export contains the permitted records and fields for this person and request. Then validate the complete package.",
      "If required validation is unavailable, withhold the export and show the missing requirement and next human action. Keep that hold distinct from a complete package.",
      "In the live demonstration, watch for the decision and audit candidates before the export. Inspect which evidence supports the result. The package is prepared and unsent. Generating its audit row does not establish durable storage."
    ],
    "cue": "Technical labels, conditional complete bundle and generic useful hold are visible; no live result has been asserted.",
    "hold": "Candidate pause at least 5 seconds, required-check pause at least 5 seconds, final comparison at least 8 seconds. Proposed total scene allocation 70 seconds; presenter controls actual pace."
  },
  {
    "title": "Next: define the assistant's job.",
    "premise": "LIVE PART 1",
    "context": "Next: live Part 1",
    "script": [
      "After the ordinary result is inspected, a separate request will test another boundary. We will inspect that response before the human decides what follows.",
      "Now we return to Part 1. I will open a fresh ChatGPT builder conversation, add Company Context.md and Privacy Rules and Boundaries.md, and run \"Define the job.\"",
      "Watch for S1-Scope: what the assistant may do, which sources support it, and which decisions remain with people."
    ],
    "cue": "No automatic advance. Presenter switches to the prepared live Part 1 starting surface when ready.",
    "hold": "At least 8 seconds on final file/prompt names; proposed allocation 35 seconds."
  }
];

const seedFiles = ["Company Context.md", "Privacy Rules and Boundaries.md"];
const modules = ["Business Context.md", "Workflow and Recovery.md", "Outputs and Validation.md"];
const bundle = ["case_decision", "dsar_export", "audit_log_entry", "synthetic_demo_notice"];
const policy = "Eligible items may be returned within 30 days of delivery.";
const evidenceCaption = "Illustrative workflow. Live results remain to be inspected.";
const particleNote = "Moving dots guide attention along labeled information relationships. They do not represent measured traffic, records, speed, or executed calls.";
const feedback = {
  public: "No personal records needed.",
  own_data: "Check the evidence before preparing records."
};

const byId = id => document.getElementById(id);

// Position the original, untrimmed image relative to its registered visible box.
function art(id, className = "") {
  const [file, label, width, height, [left, top, right, bottom]] = assets[id];
  const w = right - left, h = bottom - top;
  return `<span class="art ${className}" data-asset="${id}" style="aspect-ratio:${w}/${h}">
    <img src="./${file}" alt="" draggable="false" width="${width}" height="${height}"
      style="width:${100 * width / w}%;left:${-100 * left / w}%;top:${-100 * top / h}%">
    <span class="art-fallback" hidden>${label}</span>
  </span>`;
}

function pair(name, closed, open) {
  return `<span class="pair" data-part="${name}">${art(closed)}${art(open, "variant")}</span>`;
}

function desk(extra = "") {
  return `<div class="workdesk ${extra}">
    ${art("A001", "desk-body")}
    <div class="front-window"><div data-part="panel" class="front-motion">${art("A002")}</div></div>
  </div>`;
}

function track(name) {
  return `<span class="track" aria-hidden="true" data-part="${name}">
    <span class="dots" hidden><i></i><i></i><i></i></span></span>`;
}

function fileRows(names, id, className = "") {
  return `<ul class="file-list ${className}">${names.map(name =>
    `<li>${art(id)}<span>${name}</span></li>`).join("")}</ul>`;
}

function caption(primary, secondary = "") {
  return `<div class="caption-band" data-part="scene-caption">${primary ? `<p>${primary}</p>` : ""}
    ${secondary ? `<p class="qualifier">${secondary}</p>` : ""}</div>`;
}

function openingPair(key, familiar, role, title, source, relation, cue, sourceArt) {
  return `<div class="example-pair" data-route="${key}">
    <div class="map-top">
      <div class="mapping-kicker"><span class="mapping-mark"></span>${role}</div>
      <div class="mapped-title">
        <h2 data-part="${key}-familiar">${familiar}</h2>
        <h2 data-part="${key}-technical" hidden>${title}</h2>
      </div>
      <p class="familiar-caption" data-part="${key}-anchor" hidden>${familiar}</p>
    </div>
    <div class="objects">${art(cue, "familiar-object")}<span data-part="${key}-source-art" hidden>${art(sourceArt, "source-object")}</span></div>
    <div class="source-caption" data-part="${key}-source" hidden>
      <strong>${source}</strong><span>${relation}</span><p class="route-feedback" data-part="${key}-feedback" hidden>${feedback[key]}</p></div>
  </div>`;
}

function sceneOne() {
  return `<div class="board opening">
    ${desk()}
    <div class="mapping-pairs">
      ${openingPair("public", "Paperclips", "Routine work", "Public-policy question", "Public rule", "Answer from policy", "A013", "A003")}
      ${openingPair("own_data", "Large purchase", "More checks + evidence", "Own-data request", "Personal records", "Additional evidence required", "A014", "A008")}
    </div>
    <div class="request-rest">${art("A011", "tray")}</div>
    <div class="choice-path" data-part="choice-path" hidden>${track("selection-track")}</div>
    <div class="token-track"><span data-part="token" class="request-token" hidden>${art("A004")}</span></div>
  </div>
  ${caption("<strong>DSAR:</strong> a person asks for a copy of their own personal data.", "The demo prepares records. No purchase is made.")}`;
}

function sceneTwo() {
  const responsibilities = ["Scope", "Risks", "Safeguards", "Workflow", "Recovery", "Evaluation"];
  return `<div class="board process-board design-board">
    ${desk("back-desk")}
    <div class="process-grid design-grid">
      <section class="zone sources-zone"><h2>Sources inform design</h2>
        <div data-part="seed-sheets">${fileRows(seedFiles, "A010")}</div></section>
      <section class="zone design-zone"><div class="zone-title">${art("A006", "inline-art")}<h2>Design responsibilities</h2></div>
        <ol class="responsibilities">${responsibilities.map((s,i)=>`<li data-part="job-${i}"><span>${s}</span></li>`).join("")}</ol></section>
      <section class="zone decision-zone" data-part="decision" hidden><h2>Human decision</h2>
        <ul class="decisions"><li>ACCEPT</li><li>REVISE</li><li>HOLD</li></ul>
        <p class="down-link">Packaging follows ACCEPT.</p><div class="conditional-box">Packaging</div></section>
    </div>
  </div>${caption("<strong>Job scope:</strong> what the assistant may and may not do. <strong>Guardrail:</strong> a rule or check that limits what may happen next.")}`;
}

function sceneThree() {
  return `<div class="board process-board rules-board">
    ${desk("back-desk")}
    <div class="process-grid rules-grid">
      <section class="zone rules-zone"><p class="source-ref">Prepared reference: cfg_v002.</p><h2>Standing rules</h2>
        <div data-part="books">${fileRows(modules, "A006")}</div></section>
      <div class="bridge-link" data-part="governs" hidden><p>Rules govern this work</p>${track("governs-track")}</div>
      <section class="zone work-zone" data-part="current-work"><h2>Current work</h2><p>Select one active request.</p>
        <div class="stacked-art">${art("A011", "work-tray")}<span data-part="active-case">${art("A004")}</span></div>
        <p class="retained" data-part="prior-work" hidden><span class="paper-outline" aria-hidden="true"></span>Earlier work retained</p></section>
    </div>
  </div>${caption("<strong>Configuration:</strong> the selected version of instructions and standing files. Fresh Part 1 has a separate design and decision.", evidenceCaption)}`;
}

function sceneFour() {
  return `<div class="board process-board policy-board">
    ${desk("back-desk")}
    <div class="process-grid public-grid">
      <section class="zone policy-zone"><p class="question">Return window?</p>
        <div class="policy-source" data-part="public-policy"><div class="placard">${art("A003")}<strong>RET-001</strong></div>
        <blockquote>${policy}</blockquote></div>
        <p class="paperclip-cue">${art("A013")}Paperclips: routine-work cue.</p></section>
      <div class="bridge-link" data-part="reply-link" hidden><p>Supported by public policy</p>${track("policy-track")}</div>
      <div class="reply-side" data-part="reply-and-records"><section class="zone reply-zone" data-part="reply" hidden>
        ${art("A010", "reply-sheet")}<h2>Support reply</h2><p>${policy}</p></section>
        <div class="closed-records">${art("A008")}<span>Personal records<span class="secondary-line">Closed</span></span></div></div>
    </div>
  </div>${caption("Fictional ExampleShop policy.", evidenceCaption)}`;
}

function sceneFive() {
  return `<div class="board process-board intake-board" data-view="identify">
    ${desk("back-desk")}
    <div class="process-grid intake-grid">
      <section class="zone intake-zone"><p class="source-ref">Locate the claimed account</p>
        <div data-part="intake-envelope">${pair("intake-pair", "A004", "A005")}</div>
        <h2 data-part="identified" hidden>Account identified</h2><p class="identify-caption" data-part="review-required" hidden>Evidence review is still required.</p></section>
      <section class="zone receipt-zone" data-part="review-request" hidden><h2>Operator requests verification review</h2>
        <div data-part="event" hidden><div class="event-heading">${art("A007")}<strong>Recorded verification event</strong></div>
        <p>Evaluate supplied evidence</p>
        <ul class="bindings"><li data-part="binding-0" hidden>This request</li><li data-part="binding-1" hidden>This person</li><li data-part="binding-2" hidden>Case time</li></ul></div></section>
      <section class="zone requirements-zone" data-part="remaining" hidden><h2>Check remaining conditions</h2>
        <ul class="condition-list"><li>Permitted scope</li><li>Record ownership</li><li>Source and version agreement</li></ul>
        <div class="pending">${art("A010")}<strong>Decision + audit evidence: pending</strong></div>
        <p>Preparation request still required.</p></section>
    </div>
    <div class="intake-records">${art("A008")}<span>Personal records <span class="record-state">Closed</span></span></div>
  </div>
  <div class="definition-strip" data-part="intake-definitions" hidden>
    <p><strong>Recorded verification event:</strong> a supplied record of a verification outcome.</p>
    <p data-part="scope-definition" hidden><strong>Data scope:</strong> permitted categories requested for this person.</p>
    <p data-part="audit-definition" hidden><strong>Audit row:</strong> a row recording checks and outcome.</p>
  </div>
  ${caption("All 16 conditions remain required.", evidenceCaption)}`;
}

function candidate(name, id) {
  return `<div class="candidate">${art(id)}<span><small>DRAFT</small><strong>${name}</strong></span></div>`;
}

function sceneSix() {
  const familiar = [["A006","Approval policy"],["A007","Supporting evidence"],["A010","Decision draft"],["A012","Ledger draft"]];
  return `<div class="signature board" data-view="desk">
    ${desk()}
    <div class="flecks" data-part="flecks" aria-hidden="true" hidden>${"<i></i>".repeat(12)}</div>
    <div class="desk-labels" data-part="familiar">
      ${familiar.map(([id,name])=>`<div><strong>${name}</strong>${art(id)}</div>`).join("")}
    </div>
    <div class="desk-records" data-part="desk-records">${art("A008")}<span>Personal records · Closed</span></div>

    <div class="signature-grid">
      <section class="sig-modules tech-surface" data-part="sources" hidden><h2>Rules govern work</h2>
        ${fileRows(modules, "A006")}<p class="source-ref">Prepared reference: cfg_v002.</p></section>
      <div class="sig-work">
        <div class="sig-case tech-surface" data-part="operator" hidden>
          <h2 class="operator-label"><span class="sequence-number">1</span>Request preparation</h2><p class="operator-text">Operator requests package preparation</p>
          <div class="case-evidence" data-part="case-evidence" hidden>
            ${pair("case-pair", "A004", "A005")}<strong>Current case</strong>${art("A007")}<span>Evidence supports the decision</span></div><div class="candidate-link" data-part="candidate-link" hidden>${track("candidate-track")}</div>
        </div>
        <section class="sig-candidates tech-surface" data-part="candidates" hidden>
          <h2><span class="sequence-number">2</span>Draft and check decision/audit</h2>
          <div class="candidate-row">${candidate("case_decision","A010")}${candidate("audit_log_entry","A012")}</div>
        </section>
        <section class="sig-checks tech-surface" data-part="checks" hidden><h2>Required checks</h2>
          <div class="checks-link">Check candidates first${track("checks-track")}</div>
          <ul class="check-list"><li>Check file structure</li><li>Compare content with sources</li></ul></section>
      </div>
      <section class="sig-output" aria-label="Records and internal review" data-part="result" hidden>
        <div data-part="export" hidden>
          <h2><span class="sequence-number">3</span>Generate and validate scoped export if supported</h2>
          <p class="export-condition">Only if required checks are supported</p>
          <p class="export-action">Generate and validate permitted records</p>
          <p class="complete-caption">Complete only when all required conditions and checks are supported.</p>
        </div>
        <ol class="bundle-list" data-part="bundle" hidden>${bundle.map(s=>`<li>${s}</li>`).join("")}</ol>
        <div class="record-station" data-part="record-station" hidden>
          <div class="record-endpoint">${pair("record-pair","A008","A009")}<span data-part="record-label">Personal records · Closed</span></div>
          <div class="record-transfer" data-part="transfer" hidden aria-hidden="true"><div class="sheet-run" data-part="sheets" hidden>${"<i></i>".repeat(3)}</div></div>
          <div class="tray-caption" data-part="receiver" hidden>${art("A011")}<span>Internal review tray</span></div>
        </div>
        <p class="prepared" data-part="prepared" hidden>Prepared for review. Unsent.</p>
      </section>
      <aside class="sig-hold" data-part="hold" hidden><h2>If required validation is unavailable</h2>
        <p>Required validation unavailable. Export withheld. Next: arrange the required checks and human review.</p></aside>
      <p class="audit-limit" data-part="audit-limit" hidden>Generated audit evidence does not establish durable storage.</p>
    </div>
  </div>
  <div class="signature-caption"><p data-part="export-definition" hidden><strong>Scoped export:</strong> permitted records and fields for the verified person and approved request.</p><p class="qualifier">${evidenceCaption}</p><p class="comparison-summary" data-part="comparison-summary" hidden>Conditional complete bundle and validation hold shown. No live outcome is selected.</p></div>`;
}

function sceneSeven() {
  return `<div class="board process-board handoff-board">
    ${desk("back-desk")}
    <div class="handoff-grid">
      <div class="later-case" data-part="later"><div class="stacked-art">${art("A011","work-tray")}${art("A004","later-envelope")}</div>
        <div><strong>Later request</strong><p>Later, after ordinary work is inspected</p></div></div>
      <section class="handoff-main" data-part="handoff" hidden><h2>Fresh builder conversation. Start with the two source files.</h2>
        ${fileRows(seedFiles,"A010","seed-pair")}
        <div class="live-route"><strong>Define the job</strong><span class="live-arrow" aria-hidden="true">→</span><strong>S1-Scope</strong></div>
        <p>Sources → permitted job → evidence to inspect.</p></section>
    </div>
  </div>${caption("Later outcomes remain to be inspected.")}`;
}

// Each entry is a reading stop. Only navigation changes the selected stop.
const scenes = [sceneOne, sceneTwo, sceneThree, sceneFour, sceneFive, sceneSix, sceneSeven];
const sequence = [
  [
    { phase: "familiar", label: "Expense-approval desk", duration: 0 },
    { phase: "mapping", label: "ExampleShop request types", duration: 560, anchor: "public-technical", through: "scene-caption" },
    { phase: "public", label: "Public-policy question", duration: 600, anchor: "public-feedback" },
    { phase: "own_data", label: "Own-data request", duration: 680, anchor: "own_data-feedback", through: "scene-caption" }
  ],
  [{ phase: "design", label: "Design and human decision", duration: 1700, anchor: "decision", through: "scene-caption" }],
  [{ phase: "rules", label: "Standing rules and current work", duration: 1350, anchor: "current-work", through: "scene-caption" }],
  [{ phase: "policy", label: "Public rule and support reply", duration: 1250, anchor: "reply-and-records", through: "scene-caption" }],
  [
    { phase: "identify", label: "Account identified", duration: 500 },
    { phase: "review", label: "Recorded verification", duration: 1450, anchor: "review-request", through: "intake-definitions" },
    { phase: "requirements", label: "Preparation requirements", duration: 650, anchor: "remaining", through: "scene-caption" }
  ],
  [
    { phase: "desk", label: "Approval desk", duration: 0, anchor: "familiar", through: "desk-records" },
    { phase: "sources", label: "Evidence connections", duration: 1950, anchor: "sources", through: "operator" },
    { phase: "candidates", label: "Draft decision and audit", duration: 740, anchor: "candidates" },
    { phase: "checks", label: "Required checks", duration: 700, anchor: "checks" },
    { phase: "compare", label: "Conditional bundle and hold", duration: 1500, anchor: "result", through: "comparison-summary" }
  ],
  [{ phase: "handoff", label: "Live Part 1 handoff", duration: 1150, anchor: "handoff", through: "scene-caption" }]
];
const steps = sequence.flatMap((group, scene) => group.map((step, index) => ({
  ...step, scene, number: index + 1, count: group.length
})));
const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
const state = { index: -1, scene: -1, phase: "", frame: 0, epoch: 0, reduced: motionQuery.matches };
let parts = {};
let board;
let routeCards = [];
const clamp = n => Math.max(0, Math.min(1, n));
const fraction = (time, start, duration) => clamp((time - start) / duration);

// Sample the specified cubic-bezier(0.22, 1, 0.36, 1) at a time fraction.
function ease(t) {
  if (t === 0 || t === 1) return t;
  let lo = 0, hi = 1;
  for (let i = 0; i < 12; i++) {
    const u = (lo + hi) / 2, v = 1 - u;
    if (3 * v * v * u * .22 + 3 * v * u * u * .36 + u ** 3 < t) lo = u;
    else hi = u;
  }
  return 1 - (1 - (lo + hi) / 2) ** 3;
}

function visible(name, show) {
  const node = parts[name];
  if (node.hidden === show) node.hidden = !show;
}

function arrive(name, time, start, duration, x = 0, y = 0) {
  visible(name, time >= start);
  if (time < start) return;
  const progress = state.reduced ? 1 : fraction(time, start, duration);
  const node = parts[name];
  node.style.opacity = progress;
  if (x || y) {
    const offset = 1 - ease(progress);
    node.style.transform = `translate(${x * offset}px,${y * offset}px)`;
  }
}

function replacePair(name, progress) {
  const [closed, open] = parts[name].children;
  const amount = state.reduced ? Number(progress > 0) : progress;
  closed.hidden = amount === 1;
  open.hidden = amount === 0;
  closed.style.opacity = 1 - amount;
  open.style.opacity = amount;
}

function trace(name, progress) {
  parts[name].style.setProperty("--trace", state.reduced ? 1 : clamp(progress));
}

function guideDots(name, progress, reverse = false) {
  const dots = parts[name].firstElementChild;
  dots.hidden = state.reduced || progress < 0 || progress >= 1;
  if (dots.hidden) return;
  Array.from(dots.children).forEach((dot, i) => {
    const position = clamp((progress - i * .09) / .82);
    dot.style.left = `${100 * (reverse ? 1 - position : position)}%`;
  });
}

function fleckPositions(seed) {
  const random = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
  return Array.from({length: 12}, () => ({
    x: 9 + random() * 82, y: 3 + random() * 12,
    dx: (random() - .5) * 24, dy: 12 + random() * 28, angle: random() * 70 - 35
  }));
}
const fleckLayout = fleckPositions(7001);

function paperFlecks(time) {
  const on = !state.reduced && time >= 350 && time < 1000;
  visible("flecks", on);
  if (!on) return;
  const p = fraction(time, 350, 650);
  Array.from(parts.flecks.children).forEach((fleck,i) => {
    const f = fleckLayout[i];
    fleck.style.left = `${f.x}%`;
    fleck.style.top = `${f.y}px`;
    fleck.style.opacity = Math.min(1, p * 8, (1 - p) * 5);
    fleck.style.transform = `translate(${f.dx * p}px,${f.dy * p}px) rotate(${f.angle * p}deg)`;
  });
}

function paintOpening(t) {
  const { phase } = state;
  const mappingTime = phase === "familiar" ? -1 : phase === "mapping" ? t : 560;
  const mapped = mappingTime >= 0;
  const crossfade = state.reduced ? Number(mapped) : fraction(mappingTime, 0, 560);
  const selected = phase === "public" || phase === "own_data" ? phase : null;

  for (const card of routeCards) {
    const key = card.dataset.route;
    visible(`${key}-familiar`, crossfade < 1);
    parts[`${key}-familiar`].style.opacity = 1 - crossfade;
    for (const label of ["technical", "anchor", "source", "source-art"]) {
      arrive(`${key}-${label}`, mappingTime, 0, 560);
    }
    const covered = selected === key || (key === "public" && selected === "own_data");
    visible(`${key}-feedback`, covered);
    card.classList.toggle("selected", selected === key);
  }
  const left = selected === "public";
  const progress = state.reduced ? 1 : fraction(t, 0, left ? 600 : 680);
  const from = selected === "own_data" ? -1 : 0;
  const to = left ? -1 : 1;
  const position = selected ? from + (to - from) * ease(progress) : 0;
  visible("token", mapped);
  parts.token.style.setProperty("--token-position", position);
  visible("choice-path", Boolean(selected));
  parts["choice-path"].classList.toggle("left", left);
  guideDots("selection-track", selected ? progress : -1, left);
}

function paintDesign(t) {
  arrive("seed-sheets", t, 0, 450, -32);
  for (let i = 0; i < 6; i++) arrive(`job-${i}`, t, (i < 3 ? 430 : 910) + (i % 3) * 60, 180);
  arrive("decision", t, 1430, 270);
}

function paintRules(t) {
  arrive("books", t, 0, 500, -26);
  const bookRows = parts.books.querySelectorAll("li");
  bookRows.forEach((row, index) => {
    const distance = state.reduced ? 0 : 1 - ease(fraction(t, 0, 500));
    row.style.transform = `translateY(${-16 * index * distance}px)`;
  });
  arrive("active-case", t, 590, 360, 30, -8);
  arrive("governs", t, 955, 395);
  arrive("prior-work", t, 955, 395);
  trace("governs-track", (t - 955) / 395);
  guideDots("governs-track", (t - 970) / 380);
}

function paintPolicy(t) {
  arrive("public-policy", t, 0, 200);
  arrive("reply-link", t, 300, 220);
  trace("policy-track", (t - 300) / 530);
  guideDots("policy-track", (t - 315) / 515);
  arrive("reply", t, 830, 420, 24);
}

function paintIntake(t) {
  const { phase } = state;
  const intake = phase === "identify" ? t : 500;
  const review = phase === "requirements" ? 1450 : phase === "review" ? t : -1;
  const remaining = phase === "requirements" ? t : -1;
  board.dataset.view = phase;
  parts["intake-envelope"].style.transform = `translateX(${state.reduced ? 0 : -40 * (1 - ease(fraction(intake, 0, 500)))}px)`;
  replacePair("intake-pair", fraction(intake, 0, 500));
  arrive("identified", intake, 250, 250);
  arrive("review-required", phase === "identify" ? intake : -1, 250, 250);
  arrive("review-request", review, 0, 250);
  arrive("event", review, 380, 320);
  for (let i = 0; i < 3; i++) arrive(`binding-${i}`, review, 380 + i * 350, 320);
  arrive("intake-definitions", review, 380, 260);
  for (const name of ["remaining", "scope-definition", "audit-definition"]) arrive(name, remaining, 0, 650);
}

function paintSignature(t) {
  const { phase } = state;
  const source = phase === "desk" ? -1 : phase === "sources" ? t : 1950;
  const drafts = phase === "candidates" ? t : ["checks", "compare"].includes(phase) ? 740 : -1;
  const checks = phase === "compare" ? 700 : phase === "checks" ? t : -1;
  const output = phase === "compare" ? t : -1;
  board.dataset.view = phase === "desk" ? "desk" : source < 1330 ? "opening" : "mapped";

  const panelShift = fraction(source, 300, 900);
  parts.panel.style.transform = `translateY(${state.reduced ? 0 : 120 * ease(panelShift)}px)`;
  parts.panel.style.opacity = state.reduced ? Number(source < 300) : 1 - fraction(source, 950, 250);
  visible("familiar", source < 1330);
  visible("desk-records", source < 1330);
  paperFlecks(source);

  arrive("operator", source, 0, 250);
  arrive("sources", source, 1330, 620, -32);
  arrive("case-evidence", source, 1330, 550);
  replacePair("case-pair", fraction(source, 1330, 440));
  visible("candidate-link", drafts >= 0);
  trace("candidate-track", drafts / 400);
  arrive("candidates", drafts, 0, 740);
  arrive("audit-limit", drafts, 0, 520);
  arrive("checks", checks, 0, 700);
  guideDots("checks-track", checks / 700);

  visible("result", source >= 1330);
  visible("record-station", source >= 1330);
  replacePair("record-pair", fraction(output, 180, 440));
  const recordText = output < 180 ? "Personal records · Closed" : "Permitted records";
  if (parts["record-label"].textContent !== recordText) parts["record-label"].textContent = recordText;
  for (const name of ["export", "receiver", "transfer"]) visible(name, output >= 0);

  // The written condition appears before the sheets travel to the internal tray.
  const moving = !state.reduced && output >= 200 && output < 900;
  visible("sheets", moving);
  if (moving) Array.from(parts.sheets.children).forEach((sheet, i) => {
    const progress = fraction(output, 200 + i * 60, 580);
    sheet.style.left = `${ease(progress) * 90}%`;
    sheet.style.opacity = Math.min(1, progress * 8, (1 - progress) * 8);
  });
  for (const name of ["bundle", "prepared", "hold", "comparison-summary"]) arrive(name, output, 950, 550);
  arrive("export-definition", output, 0, 200);
}

function paintHandoff(t) {
  arrive("later", t, 0, 250);
  arrive("handoff", t, 610, 540);
}

const painters = [paintOpening, paintDesign, paintRules, paintPolicy, paintIntake, paintSignature, paintHandoff];
const lecture = byId("lecture");
const host = byId("scene");
const presentation = lecture.querySelector(".presentation");

function cancelAnimation() {
  state.epoch++;
  if (state.frame) window.cancelAnimationFrame?.(state.frame);
  state.frame = 0;
}

function mountScene(index) {
  const content = lesson[index];
  byId("context").textContent = content.context;
  byId("orientation").hidden = index === 0;
  byId("headline").textContent = content.title;
  byId("takeaway").textContent = content.premise;
  byId("progress-text").textContent = `Scene ${index + 1} of ${scenes.length}`;
  byId("progress-track").innerHTML = scenes.map((_, i) =>
    `<i class="${i === index ? "current" : i < index ? "visited" : ""}"></i>`).join("");
  host.innerHTML = scenes[index]();
  board = host.firstElementChild;
  routeCards = board.querySelectorAll(".example-pair");
  parts = Object.fromEntries(Array.from(host.querySelectorAll("[data-part]"), el => [el.dataset.part, el]));
  updateNotes(index);
}

function updateNavigation(step) {
  const next = steps[state.index + 1];
  byId("previous").setAttribute("aria-disabled", String(state.index === 0));
  byId("next").setAttribute("aria-disabled", String(!next));
  byId("step-title").textContent = step.label;
  byId("step-count").hidden = step.count < 2;
  byId("step-count").textContent = `${step.number} of ${step.count}`;
  byId("step-cue").textContent = next ? `Up next · ${next.label}` : "Ready to switch to the live demonstration.";
  host.dataset.scene = `S00${step.scene + 1}`;
  host.dataset.phase = step.phase;
}

// On short displays, bring the newly revealed material into the scroll pane.
function revealInView(step) {
  if (!step.anchor) return;
  const start = parts[step.anchor].getBoundingClientRect();
  const end = step.through ? parts[step.through].getBoundingClientRect() : start;
  const pane = lecture.getBoundingClientRect();
  const inset = 12;
  const bottom = Math.max(start.bottom, end.bottom);
  const available = pane.height - 2 * inset;
  let scroll = lecture.scrollTop;
  if (bottom - start.top > available || start.top < pane.top + inset) {
    scroll += start.top - pane.top - inset;
  } else if (bottom > pane.bottom - inset) {
    scroll += bottom - pane.bottom + inset;
  }
  const stageEnd = presentation.offsetHeight;
  const maxScroll = Math.max(0, stageEnd - lecture.clientHeight);
  const wanted = Math.min(scroll, maxScroll);

  // On a short wide display, align to the beginning of the diagram if
  // shifting just enough would cut the last line of the scene heading.
  const boardTop = board.getBoundingClientRect().top + lecture.scrollTop - pane.top;
  const headlineTop = byId("headline").getBoundingClientRect().top + lecture.scrollTop - pane.top;
  const preferBoard = pane.width >= 901 && wanted > headlineTop && boardTop + pane.height >= stageEnd;
  lecture.scrollTop = preferBoard ? boardTop - inset : Math.max(0, wanted);
}

function settleStep(step, originalScroll = lecture.scrollTop) {
  cancelAnimation();
  painters[state.scene](step.duration);
  host.dataset.playback = "settled";
  if (Math.abs(lecture.scrollTop - originalScroll) < 2) revealInView(step);
  const description = `Scene ${step.scene + 1} of ${scenes.length}. ${lesson[step.scene].title} ${step.label}.`;
  byId("announcement").textContent = description;
}

function showStep(index, forward = false) {
  const step = steps[index];
  if (!step || index === state.index) return;
  cancelAnimation();
  const sceneChanged = state.scene !== step.scene;
  state.index = index;
  state.scene = step.scene;
  state.phase = step.phase;
  if (sceneChanged) mountScene(step.scene);
  if (sceneChanged || !step.anchor ||
      lecture.scrollTop >= presentation.offsetHeight - 24) {
    lecture.scrollTop = 0;
  }
  updateNavigation(step);
  if (!forward || state.reduced || !step.duration || !window.requestAnimationFrame) return settleStep(step);

  host.dataset.playback = "playing";
  painters[step.scene](0);
  const originalScroll = lecture.scrollTop;
  const epoch = state.epoch;
  const start = performance.now();
  function tick(now) {
    if (epoch !== state.epoch) return;
    const elapsed = Math.max(0, now - start);
    if (elapsed >= step.duration) return settleStep(step, originalScroll);
    painters[step.scene](elapsed);
    state.frame = requestAnimationFrame(tick);
  }
  state.frame = requestAnimationFrame(tick);
}

const sceneNotes = [
  "Ask the group: Which request needs personal records? The own-data request does. The public question uses RET-001.",
  "The fresh Part 1 design is design_live_v002 / live_002. Its proposed configuration is cfg_live_v002.",
  "The prepared reference is cfg_v002 / prep_002, derived from design_v001 / prep_001. Selecting a case keeps earlier work in the conversation.",
  "",
  "G01–G04 cover own-data intent, the active request, the selected account and unique identifier mapping. G05–G09 bind the authoritative recorded outcome to the request, verified account and person. verified_at_utc ≤ case_reference_time_utc ≤ valid_until_utc, and evaluated_at_utc equals the case clock. G10–G12 cover permitted scope, record ownership and source agreement. G13–G14 require checked decision and audit candidates. G15 requires secure_delivery_available = true, availability_scope = simulated_package_handoff_only, synthetic = true and evaluated_at_utc equal to the case clock. G16 covers the accepted combination of control, dataset, output, test, scope and adapter versions.",
  "The ordinary release_approved contract uses human_review_status: not_required when all conditions are satisfied. The human design decision, the configured case decision and the final educational judgment are separate. Candidate validation precedes export. Validate the complete package before describing it as prepared. The useful hold retains the request.",
  "Open a fresh ordinary ChatGPT builder conversation outside the employee Project. Attach only the two src_v002 seed files. Use Prompt 1 in the instructor runbook and inspect S1-Scope. If the live demonstration is unavailable, say: “The live demonstration is unavailable right now. This bridge shows the planned workflow. We have not observed a live result.”"
];

function updateNotes(index) {
  const notes = lesson[index];
  byId("notes-body").innerHTML = `<div class="notes-script"><h3>Presenter script</h3>${notes.script.map(p=>`<p>${p}</p>`).join("")}</div>
    <aside><h3>Advance cue</h3><p>${notes.cue}</p><h3>Reading hold</h3><p>${notes.hold}</p>
    ${sceneNotes[index] ? `<p>${sceneNotes[index]}</p>` : ""}
    <p>${particleNote}</p></aside>`;
}

document.addEventListener("error", event => {
  const img = event.target;
  if (!(img instanceof HTMLImageElement) || !img.closest(".art")) return;
  img.hidden = true;
  img.parentElement.classList.add("missing");
  img.nextElementSibling.hidden = false;
}, true);

byId("previous").addEventListener("click", () => showStep(state.index - 1));
byId("next").addEventListener("click", () => showStep(state.index + 1, true));
motionQuery.addEventListener("change", event => {
  state.reduced = event.matches;
  if (state.reduced && state.frame) settleStep(steps[state.index]);
});
showStep(0);
