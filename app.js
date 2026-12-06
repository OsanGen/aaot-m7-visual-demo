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
    "hold": "At least 5 seconds after the mapping and any selection; proposed scene allocation 40 seconds."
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
    "hold": "Automatic pause after account-identification state; at least 6 seconds for final grouped requirements; proposed allocation 55 seconds."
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
const icon = name => `<svg class="icon" aria-hidden="true"><use href="#icon-${name}"/></svg>`;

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

function caption(primary = "", secondary = "") {
  return `<div class="caption-band">${primary ? `<p>${primary}</p>` : ""}
    ${secondary ? `<p class="qualifier">${secondary}</p>` : ""}</div>`;
}

function openingPair(key, familiar, role, title, source, relation, cue, sourceArt) {
  return `<div class="example-pair" data-route="${key}">
    <div class="map-top" data-part="${key}-map">
      <div class="mapping-kicker"><span class="mapping-mark"></span>${role}</div>
      <div class="mapped-title">
        <h2 data-part="${key}-familiar">${familiar}</h2>
        <h2 data-part="${key}-technical" hidden>${title}</h2>
      </div>
      <p class="familiar-caption" data-part="${key}-anchor" hidden>${familiar}</p>
    </div>
    <div class="objects" data-part="${key}-objects">${art(cue, "familiar-object")}${art(sourceArt, "source-object")}</div>
    <div class="source-caption" data-part="${key}-source" hidden>
      <strong>${source}</strong><span>${relation}</span></div>
  </div>`;
}

function sceneOne() {
  return `<div class="board opening">
    ${desk()}
    <div class="mapping-pairs">
      ${openingPair("public", "Paperclips", "Routine work", "Public-policy question", "Public rule", "Answer from policy", "A013", "A003")}
      ${openingPair("own_data", "Large purchase", "More checks + evidence", "Own-data request", "Personal records", "Additional evidence required", "A014", "A008")}
    </div>
    <div class="request-rest">${art("A011", "tray")}<span data-part="token" class="request-token" hidden>${art("A004")}</span></div>
    <div class="choice-path" data-part="choice-path" hidden>${track("selection-track")}</div>
  </div>
  ${caption("<strong>DSAR:</strong> a person asks for a copy of their own personal data.", "The demo prepares records. No purchase is made.")}
  <div class="example-controls">
    <div class="segmented" role="group" aria-label="Select an example request">
      <button type="button" id="choose-public" aria-pressed="false" disabled>Public-policy question</button>
      <button type="button" id="choose-own" aria-pressed="false" disabled>Own-data request</button>
    </div>
    <p id="choice-feedback" aria-live="polite" aria-atomic="true"></p>
  </div>`;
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
      <section class="zone work-zone"><h2>Current work</h2><p>Select one active request.</p>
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
      <div class="reply-side"><section class="zone reply-zone" data-part="reply" hidden>
        ${art("A010", "reply-sheet")}<h2>Support reply</h2><p>${policy}</p></section>
        <div class="closed-records">${art("A008")}<span>Personal records<span class="secondary-line">Closed</span></span></div></div>
    </div>
  </div>${caption("Fictional ExampleShop policy.", evidenceCaption)}`;
}

function sceneFive() {
  return `<div class="board process-board intake-board">
    ${desk("back-desk")}
    <div class="process-grid intake-grid">
      <section class="zone intake-zone"><p class="source-ref">Locate the claimed account</p>
        <div data-part="intake-envelope">${pair("intake-pair", "A004", "A005")}</div>
        <h2 data-part="identified" hidden>Account identified</h2></section>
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
  <div class="definition-strip" data-part="intake-definitions" hidden><p><strong>Recorded verification event:</strong> a supplied record of a verification outcome.</p><p><strong>Data scope:</strong> permitted categories requested for this person.</p><p><strong>Audit row:</strong> a row recording checks and outcome.</p></div>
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
    <div class="reveal-tools">
      <button id="reveal" class="primary" type="button" aria-controls="relationship-map" aria-expanded="false">${icon("layers")}<span>Show evidence connections</span></button>
      <p id="reveal-help" hidden>Use Play or Pause to continue the reveal.</p>
    </div>
    <div id="relationship-map" class="signature-grid">
      <section class="sig-modules tech-surface" data-part="sources" hidden><h2>Rules govern work</h2>
        ${fileRows(modules, "A006")}<p class="source-ref">Prepared reference: cfg_v002.</p></section>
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
      <section class="sig-output" aria-label="Records and internal review">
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
  <div class="signature-caption"><p data-part="export-definition" hidden><strong>Scoped export:</strong> permitted records and fields for the verified person and approved request.</p><p class="qualifier">${evidenceCaption}</p></div>`;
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

// All motion samples the same local clock. An epoch invalidates the previous
// frame before navigation or a local restart can expose a different scene.
const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
const scenes = [sceneOne, sceneTwo, sceneThree, sceneFour, sceneFive, sceneSix, sceneSeven];
const phases = [
  { entry: 3600, selection: 600 }, { entry: 2700 }, { entry: 2200 },
  { entry: 1950 }, { identify: 500, review: 2500 },
  { desk: 0, candidates: 3650, checks: 900, compare: 1850 }, { entry: 1700 }
];
const state = {
  scene: 0, phase: "entry", elapsed: 0, epoch: 0, playback: "ready",
  selection: null, reduced: motionQuery.matches, motionOverride: null
};
let parts = {};
let frame = 0;
let lastTick = 0;
let tokenStart = 0;
let tokenPosition = 0;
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

function paintOpening() {
  const selecting = state.phase === "selection";
  const time = selecting ? 3600 : state.elapsed;
  const mapped = time >= 3600;
  const chosen = mapped && state.selection;
  const board = byId("scene").firstElementChild;
  const deskEntry = state.reduced ? 1 : fraction(time, 0, 600);
  board.querySelector(".workdesk").style.opacity = .35 + .65 * deskEntry;
  board.querySelector(".workdesk").style.transform = `translate(-50%,${(1 - ease(deskEntry)) * 12}px)`;
  for (const key of ["public", "own_data"]) {
    arrive(`${key}-objects`, time, 650, 300, 0, 30);
    // Familiar labels remain readable through the opening beat.
    const cross = state.reduced ? Number(time >= 3000) : fraction(time, 3000, 600);
    visible(`${key}-familiar`, cross < 1);
    parts[`${key}-familiar`].style.opacity = 1 - cross;
    arrive(`${key}-technical`, time, 3000, 600);
    arrive(`${key}-anchor`, time, 3000, 600);
    arrive(`${key}-source`, time, 3000, 600);
    board.querySelector(`[data-route="${key}"]`).classList.toggle("selected", chosen === key);
    const button = byId(key === "public" ? "choose-public" : "choose-own");
    button.disabled = !mapped;
    button.title = mapped ? "" : "Available after the mapping settles. Show final state also reveals the examples.";
    button.setAttribute("aria-pressed", String(chosen === key));
  }
  visible("token", time >= 3000);
  const destination = !chosen ? 0 : chosen === "public" ? -1 : 1;
  const p = selecting ? fraction(state.elapsed, 0, 600) : 1;
  tokenPosition = selecting ? tokenStart + (destination - tokenStart) * ease(p) : destination;
  parts.token.style.setProperty("--token-position", tokenPosition);
  const left = chosen === "public";
  parts["choice-path"].classList.toggle("left", left);
  visible("choice-path", Boolean(chosen));
  guideDots("selection-track", selecting ? state.elapsed / 600 : -1, left);
  const message = chosen ? feedback[chosen] : "";
  if (byId("choice-feedback").textContent !== message) byId("choice-feedback").textContent = message;
}

function paintDesign(t) {
  arrive("seed-sheets", t, 0, 700, -60);
  for (let i = 0; i < 6; i++) arrive(`job-${i}`, t, (i < 3 ? 900 : 1600) + (i % 3) * 90, 240);
  arrive("decision", t, 2400, 300);
}

function paintRules(t) {
  arrive("books", t, 0, 650, -32);
  const bookRows = parts.books.querySelectorAll("li");
  bookRows.forEach((row, index) => {
    const distance = state.reduced ? 0 : 1 - ease(fraction(t, 0, 650));
    row.style.transform = `translateY(${-16 * index * distance}px)`;
  });
  arrive("active-case", t, 1000, 500, 45, -12);
  arrive("governs", t, 1750, 450);
  arrive("prior-work", t, 1750, 450);
  trace("governs-track", (t - 1750) / 450);
  guideDots("governs-track", (t - 1760) / 440);
}

function paintPolicy(t) {
  arrive("public-policy", t, 0, 200);
  arrive("reply-link", t, 500, 240);
  trace("policy-track", (t - 500) / 600);
  guideDots("policy-track", (t - 520) / 580);
  arrive("reply", t, 1350, 600, 26);
}

function paintIntake(t) {
  const reviewing = state.phase === "review";
  const intake = reviewing ? 500 : t;
  const review = reviewing ? t : -1;
  parts["intake-envelope"].style.transform = `translateX(${state.reduced ? 0 : -40 * (1 - ease(fraction(intake, 0, 500)))}px)`;
  replacePair("intake-pair", fraction(intake, 0, 500));
  arrive("identified", intake, 250, 250);
  arrive("review-request", review, 0, 250);
  arrive("event", review, 400, 350);
  for (let i = 0; i < 3; i++) arrive(`binding-${i}`, review, 400 + i * 350, 350);
  arrive("remaining", review, 1800, 700);
  arrive("intake-definitions", review, 1800, 700);
}

function paintSignature(t) {
  const phase = state.phase;
  const atDesk = phase === "desk";
  const candidateTime = atDesk ? -1 : phase === "candidates" ? t : 3650;
  const checkTime = phase === "compare" ? 900 : phase === "checks" ? t : -1;
  const exportTime = phase === "compare" ? t : -1;
  const technical = phase === "compare" && state.playback === "settled";
  const board = byId("scene").firstElementChild;
  board.dataset.view = atDesk ? "desk" : technical ? "technical" : "revealing";
  board.classList.toggle("mapped", candidateTime >= 1400);
  const panelShift = fraction(candidateTime, 350, 900);
  const panelOpacity = fraction(candidateTime, 1000, 250);
  parts.panel.style.transform = `translateY(${state.reduced ? 0 : 120 * ease(panelShift)}px)`;
  parts.panel.style.opacity = state.reduced ? Number(candidateTime < 350) : 1 - panelOpacity;
  visible("familiar", candidateTime < 2300 && !(state.reduced && candidateTime >= 1400));
  parts.familiar.style.opacity = 1 - fraction(candidateTime, 1400, 900);
  visible("desk-records", candidateTime < 1400);
  paperFlecks(candidateTime);
  arrive("operator", candidateTime, 0, 250);
  arrive("sources", candidateTime, 1400, 900, -60);
  arrive("case-evidence", candidateTime, 1400, 450);
  replacePair("case-pair", fraction(candidateTime, 1400, 500));
  visible("candidate-link", candidateTime >= 2450);
  trace("candidate-track", (candidateTime - 2450) / 1000);
  arrive("candidates", candidateTime, 2450, 1200);
  arrive("audit-limit", candidateTime, 2450, 700);
  arrive("checks", checkTime, 0, 900);
  guideDots("checks-track", checkTime / 900);
  visible("record-station", candidateTime >= 1400);
  replacePair("record-pair", fraction(exportTime, 0, 450));
  const recordText = exportTime < 0 ? "Personal records · Closed" : "Permitted records";
  if (parts["record-label"].textContent !== recordText) parts["record-label"].textContent = recordText;
  visible("export", exportTime >= 0);
  visible("receiver", exportTime >= 0);
  visible("transfer", exportTime >= 0);
  // The written condition is visible before the sheets leave the folder.
  const moving = !state.reduced && exportTime >= 180 && exportTime < 900;
  visible("sheets", moving);
  if (moving) Array.from(parts.sheets.children).forEach((sheet, i) => {
    const p = fraction(exportTime, 180 + i * 65, 590);
    sheet.style.left = `${ease(p) * 86}%`;
    sheet.style.opacity = Math.min(1, p * 8, (1 - p) * 8);
  });
  for (const name of ["bundle", "prepared", "hold"]) arrive(name, exportTime, 1150, 700);
  arrive("export-definition", exportTime, 0, 200);

  const reveal = byId("reveal");
  const locked = !atDesk && !technical;
  reveal.setAttribute("aria-disabled", String(locked));
  reveal.setAttribute("aria-expanded", String(!atDesk));
  if (locked) reveal.setAttribute("aria-describedby", "reveal-help");
  else reveal.removeAttribute("aria-describedby");
  const label = technical ? "Return to desk view" : "Show evidence connections";
  if (reveal.lastElementChild.textContent !== label) reveal.lastElementChild.textContent = label;
  byId("reveal-help").hidden = !locked;
}

function paintHandoff(t) {
  arrive("later", t, 0, 250);
  arrive("handoff", t, 1200, 500);
}

const painters = [paintOpening, paintDesign, paintRules, paintPolicy, paintIntake, paintSignature, paintHandoff];
function paint() {
  painters[state.scene](state.elapsed);
}

function cancelFrame() {
  state.epoch++;
  if (frame) window.cancelAnimationFrame?.(frame);
  frame = 0;
}

function phaseAfterHold() {
  if (state.scene === 4 && state.phase === "identify") return "review";
  if (state.scene === 5) return {desk:"candidates", candidates:"checks", checks:"compare"}[state.phase];
  return null;
}

function notice(message) {
  const node = byId("milestone");
  if (node.textContent !== message) node.textContent = message;
}

function controls() {
  const playing = state.playback === "playing";
  const playable = state.playback === "paused" || state.playback === "ready" || state.playback === "semantic_pause";
  // Playback controls stay focusable across a local transition. Their disabled
  // action is guarded in play/pause, so keyboard focus never vanishes on a hold.
  byId("play").setAttribute("aria-disabled", String(!playable));
  byId("pause").setAttribute("aria-disabled", String(!playing));
  byId("play").title = playable ? "Start or continue this scene" : playing ? "The current phase is playing" : "Scene complete. Use Replay scene to restart.";
  byId("pause").title = playing ? "Pause the current illustration" : "Available during playback";
  byId("previous").disabled = state.scene === 0;
  byId("previous").title = state.scene === 0 ? "This is the first scene" : "Show the previous scene in its final state";
  byId("next").disabled = state.scene === 6;
  byId("next").title = state.scene === 6 ? "Final scene. The presenter switches to live Part 1." : "Enter the next scene";
  byId("motion").setAttribute("aria-pressed", String(state.reduced));
  const host = byId("scene");
  host.dataset.scene = `S00${state.scene + 1}`;
  host.dataset.phase = state.phase;
  host.dataset.playback = state.playback;
}

function finishPhase() {
  cancelFrame();
  state.elapsed = phases[state.scene][state.phase];
  state.playback = phaseAfterHold() ? "semantic_pause" : "settled";
  paint();
  controls();
  const messages = {
    identify: "Account identified. Evidence review is still required.",
    candidates: "Draft candidates shown. Press Play to inspect required checks.",
    checks: "Required checks shown. Press Play for the conditional comparison.",
    compare: "Conditional complete bundle and validation hold shown. No live outcome is selected."
  };
  notice(messages[state.phase] || "");
}

function animate() {
  if (typeof window.requestAnimationFrame !== "function") return finishPhase();
  const epoch = state.epoch;
  lastTick = performance.now();
  function tick(now) {
    if (epoch !== state.epoch || state.playback !== "playing") return;
    state.elapsed = Math.min(phases[state.scene][state.phase], state.elapsed + Math.max(0, now - lastTick));
    lastTick = now;
    try {
      if (state.elapsed >= phases[state.scene][state.phase]) return finishPhase();
      paint();
      frame = requestAnimationFrame(tick);
    } catch (error) {
      cancelFrame();
      state.playback = "paused";
      controls();
      notice("Animation paused. Use Show final state to read this scene.");
      console.error(error);
    }
  }
  frame = requestAnimationFrame(tick);
}

function startPhase(phase) {
  cancelFrame();
  state.phase = phase;
  state.elapsed = 0;
  state.playback = "playing";
  notice("");
  paint();
  controls();
  // In still mode, the longer evidence sequences retain distinct reading
  // frames. Each change is instant and stops at the same semantic boundary.
  const hasStillFrames = ["candidates", "review", "compare"].includes(phase);
  if (state.reduced && !hasStillFrames) return finishPhase();
  animate();
}

function play() {
  if (state.playback === "paused") {
    state.playback = "playing";
    notice("");
    controls();
    animate();
  } else if (state.playback === "ready" || state.playback === "semantic_pause") {
    const next = phaseAfterHold();
    if (next) startPhase(next);
  }
}

function pause() {
  if (state.playback !== "playing") return;
  cancelFrame();
  state.playback = "paused";
  controls();
  notice("Paused. Press Play to continue.");
}

function finalState() {
  cancelFrame();
  state.phase = Object.keys(phases[state.scene]).at(-1);
  if (state.scene === 0) state.phase = "entry";
  finishPhase();
}

function deskState() {
  cancelFrame();
  state.phase = "desk";
  state.elapsed = 0;
  state.playback = "ready";
  notice("");
  paint();
  controls();
}

function enterScene(index, final = false, moveFocus = false) {
  cancelFrame();
  state.scene = index;
  tokenStart = 0;
  tokenPosition = 0;
  const content = lesson[index];
  byId("context").textContent = content.context;
  byId("orientation").hidden = index === 0;
  byId("headline").textContent = content.title;
  byId("takeaway").textContent = content.premise;
  byId("progress-text").textContent = `Scene ${index + 1} of 7`;
  byId("progress-track").innerHTML = scenes.map((_,i)=>`<i class="${i === index ? "current" : i < index ? "visited" : ""}"></i>`).join("");
  const host = byId("scene");
  host.innerHTML = scenes[index]();
  parts = Object.fromEntries(Array.from(host.querySelectorAll("[data-part]"), el => [el.dataset.part, el]));
  updateNotes(index);
  if (final) finalState();
  else if (index === 5) deskState();
  else startPhase(index === 4 ? "identify" : "entry");
  if (moveFocus) {
    byId("headline").focus({preventScroll: true});
    window.scrollTo({top: 0, behavior: "instant"});
  }
}

function choose(selection) {
  if (state.scene !== 0 || byId("choose-public").disabled) return;
  tokenStart = tokenPosition;
  state.selection = selection;
  startPhase("selection");
}

function setReduced(value) {
  state.reduced = value;
  if (value && ["playing","paused"].includes(state.playback)) finishPhase();
  else {
    paint();
    controls();
  }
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
  byId("notes-body").innerHTML = `<div class="notes-script"><h2>Presenter script</h2>${notes.script.map(p=>`<p>${p}</p>`).join("")}</div>
    <aside><h2>Advance cue</h2><p>${notes.cue}</p><h2>Reading hold</h2><p>${notes.hold}</p>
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

byId("scene").addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button || button.disabled || button.getAttribute("aria-disabled") === "true") return;
  if (button.id === "choose-public") choose("public");
  if (button.id === "choose-own") choose("own_data");
  if (button.id === "reveal") {
    if (state.phase === "desk") play();
    else if (state.playback === "settled") deskState();
  }
});
byId("play").addEventListener("click", play);
byId("pause").addEventListener("click", pause);
byId("final").addEventListener("click", finalState);
byId("previous").addEventListener("click", () => { if (state.scene > 0) enterScene(state.scene - 1, true, true); });
byId("next").addEventListener("click", () => { if (state.scene < 6) enterScene(state.scene + 1, false, true); });
byId("replay").addEventListener("click", () => enterScene(state.scene));
byId("reset").addEventListener("click", () => { state.selection = null; enterScene(0, false, true); });
byId("motion").addEventListener("click", () => { state.motionOverride = !state.reduced; setReduced(state.motionOverride); });
motionQuery.addEventListener("change", event => { if (state.motionOverride === null) setReduced(event.matches); });
document.addEventListener("visibilitychange", () => { if (document.hidden) pause(); });
enterScene(0);
