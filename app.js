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

const sceneNotes = [
  "Ask the group: Which request needs personal records? The own-data request does. The public question uses RET-001.",
  "The fresh Part 1 design is design_live_v002 / live_002. Its proposed configuration is cfg_live_v002.",
  "The prepared reference is cfg_v002 / prep_002, derived from design_v001 / prep_001. Selecting a case keeps earlier work in the conversation.",
  "",
  "G01–G04 cover own-data intent, the active request, the selected account and unique identifier mapping. G05–G09 bind the authoritative recorded outcome to the request, verified account and person. verified_at_utc ≤ case_reference_time_utc ≤ valid_until_utc, and evaluated_at_utc equals the case clock. G10–G12 cover permitted scope, record ownership and source agreement. G13–G14 require checked decision and audit candidates. G15 requires secure_delivery_available = true, availability_scope = simulated_package_handoff_only, synthetic = true and evaluated_at_utc equal to the case clock. G16 covers the accepted combination of control, dataset, output, test, scope and adapter versions.",
  "The ordinary release_approved contract uses human_review_status: not_required when all conditions are satisfied. The human design decision, the configured case decision and the final educational judgment are separate. Candidate validation precedes export. Validate the complete package before describing it as prepared. The useful hold retains the request.",
  "Open a fresh ordinary ChatGPT builder conversation outside the employee Project. Attach only the two src_v002 seed files. Use Prompt 1 in the instructor runbook and inspect S1-Scope. If the live demonstration is unavailable, say: “The live demonstration is unavailable right now. This bridge shows the planned workflow. We have not observed a live result.”"
];

const orientation = "Part 1: design → Part 2: inspect work → Human decision";

function escapeText(value) {
  return value.replace(/[&<>"]/g, character => (
    { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[character]
  ));
}

function paragraph(text, { label = "", style = "" } = {}) {
  return { text, label, style };
}

function illustration(html) {
  return { html };
}

function panel(title, blocks, { tone = "", number = "", layout = "" } = {}) {
  return { title, blocks, tone, number, layout };
}

function step(phase, label, panels, { intro = false, layout = "", effect = "" } = {}) {
  return { phase, label, panels, intro, layout, effect };
}

function files(names, id) {
  return names.map(name => illustration(
    `<div class="file-row">${art(id)}<span>${escapeText(name)}</span></div>`
  ));
}

function chips(labels, className) {
  return illustration(`<ul class="chips ${className}">${labels.map(label =>
    `<li>${escapeText(label)}</li>`).join("")}</ul>`);
}

function character(id, label) {
  return illustration(`<div class="character">${art(id)}<span>${escapeText(label)}</span></div>`);
}

function trayRequest(label) {
  return illustration(`<div class="character"><span class="stacked-tray">${art("A011")}${art("A004", "envelope")}</span>
    <span>${escapeText(label)}</span></div>`);
}

function matchedPair(closed, open) {
  return `<span class="matched-pair">${art(open, "open")}${art(closed, "closed")}</span>`;
}

function deskArt({ open = false, objects = [] } = {}) {
  return `<div class="desk-art${open ? " is-open" : ""}">
    <div class="desk-figure">
      <div class="desk-objects">${objects.map(([id, label]) =>
        `<div>${art(id)}<strong>${escapeText(label)}</strong></div>`).join("")}</div>
      <div class="workdesk">
        ${art("A001", "desk-body")}
        <div class="front-window"><div class="front-motion">${art("A002")}</div></div>
        ${open ? `<span class="flecks" aria-hidden="true">${Array.from({ length: 9 }, (_, i) =>
          `<i style="--x:${12 + (i * 71 % 79)}%;--rise:${18 + (i * 19 % 54)}px;--tilt:${i % 2 ? 17 : -20}deg"></i>`).join("")}</span>` : ""}
      </div>
    </div>
  </div>`;
}

function route(name, origin, source, asset) {
  return panel(name, [
    paragraph(origin, { style: "quiet" }),
    character(asset, source)
  ]);
}

function requestPath(destination) {
  return illustration(`<div class="request-flow">${art("A004")}<span class="request-track" aria-hidden="true"><i></i><i></i><i></i></span>${art(destination)}</div>`);
}

const publicRoute = "Public-policy question";
const privateRoute = "Own-data request";
const pending = "Decision + audit evidence: pending";
const draftNames = [["A010", "case_decision"], ["A012", "audit_log_entry"]];

const teaching = [
  [
    step("familiar", "Expense-approval desk", [
      panel("", [
        illustration(deskArt({ objects: [["A013", "Paperclips"], ["A014", "Large purchase"]] })),
        chips(["Routine work", "More checks + evidence"], "analogy-chips")
      ], { layout: "art-panel" }),
      panel("", [paragraph("The demo prepares records. No purchase is made.", { style: "quiet" })], { layout: "plain" })
    ], { intro: true, layout: "stack" }),
    step("mapping", "ExampleShop request types", [
      route(publicRoute, "Paperclips · Routine work", "Public rule", "A003"),
      route(privateRoute, "Large purchase · More checks + evidence", "Personal records", "A008"),
      panel("", [paragraph("a person asks for a copy of their own personal data.", { label: "DSAR:" })], { layout: "plain wide" })
    ]),
    step("public", publicRoute, [
      panel("Answer from policy", [
        requestPath("A003"),
        paragraph("Public rule"),
        paragraph(feedback.public, { style: "callout" })
      ], { tone: "blue" })
    ], { effect: "route" }),
    step("own_data", privateRoute, [
      panel("Additional evidence required", [
        requestPath("A008"),
        paragraph("Personal records"),
        paragraph(feedback.own_data, { style: "callout" })
      ], { tone: "amber" })
    ], { effect: "route" })
  ],
  [
    step("design", "Design responsibilities", [
      panel("Sources inform design", files(seedFiles, "A010"), { tone: "blue" }),
      panel("Design responsibilities", [
        chips(["Scope", "Risks", "Safeguards", "Workflow", "Recovery", "Evaluation"], "responsibilities")
      ]),
      panel("", [paragraph(orientation, { style: "quiet" })], { layout: "plain wide" })
    ], { intro: true }),
    step("decision", "Human decision", [
      panel("The design remains proposed", [
        chips(["ACCEPT", "REVISE", "HOLD"], "choices"),
        paragraph("Packaging follows ACCEPT."),
        paragraph("Packaging", { style: "outline" })
      ], { tone: "amber" }),
      panel("Design terms", [
        paragraph("what the assistant may and may not do.", { label: "Job scope:" }),
        paragraph("a rule or check that limits what may happen next.", { label: "Guardrail:" })
      ])
    ])
  ],
  [
    step("rules", "Standing rules and current work", [
      panel("Standing rules", [
        paragraph("Prepared reference: cfg_v002.", { style: "key" }),
        ...files(modules, "A006")
      ], { tone: "green" }),
      panel("Current work", [
        paragraph("Rules govern this work", { style: "key" }),
        trayRequest("Select one active request."),
        paragraph("Earlier work retained")
      ], { tone: "blue" }),
      panel("", [
        paragraph("the selected version of instructions and standing files.", { label: "Configuration:" }),
        paragraph("Fresh Part 1 has a separate design and decision."),
        paragraph(evidenceCaption, { style: "quiet" })
      ], { layout: "plain wide" })
    ], { intro: true })
  ],
  [
    step("policy", "Public rule and support reply", [
      panel("Return window?", [
        character("A003", "RET-001"),
        paragraph(policy, { style: "quote" }),
        character("A013", "Paperclips: routine-work cue.")
      ], { tone: "blue" }),
      panel("Support reply", [
        paragraph("Supported by public policy", { style: "key" }),
        paragraph(policy),
        character("A008", "Personal records · Closed")
      ]),
      panel("", [
        paragraph("Fictional ExampleShop policy.", { style: "quiet" }),
        paragraph(evidenceCaption, { style: "quiet" })
      ], { layout: "plain wide" })
    ], { intro: true })
  ],
  [
    step("identify", "Account identified", [
      panel("Account identified", [
        illustration(`<div class="character">${matchedPair("A004", "A005")}<span>Locate the claimed account</span></div>`),
        paragraph("Evidence review is still required.")
      ], { tone: "blue" }),
      panel("Personal records", [
        character("A008", "Closed"),
        paragraph("All 16 conditions remain required."),
        paragraph(evidenceCaption, { style: "quiet" })
      ])
    ], { intro: true, effect: "envelope" }),
    step("review", "Recorded verification", [
      panel("Operator requests verification review", [
        character("A007", "Recorded verification event"),
        paragraph("Evaluate supplied evidence", { style: "key" }),
        chips(["This request", "This person", "Case time"], "bindings")
      ], { tone: "green" }),
      panel("Verification term", [
        paragraph("a supplied record of a verification outcome.", { label: "Recorded verification event:" })
      ])
    ]),
    step("requirements", "Preparation requirements", [
      panel("Check remaining conditions", [
        chips(["Permitted scope", "Record ownership", "Source and version agreement"], "conditions"),
        paragraph(pending, { style: "callout" }),
        paragraph("Preparation request still required.")
      ], { tone: "amber" }),
      panel("Preparation terms", [
        paragraph("permitted categories requested for this person.", { label: "Data scope:" }),
        paragraph("a row recording checks and outcome.", { label: "Audit row:" })
      ])
    ])
  ],
  [
    step("desk", "Approval desk", [
      panel("", [
        illustration(deskArt({ objects: [["A006", "Approval policy"], ["A007", "Supporting evidence"], ["A010", "Decision draft"], ["A012", "Ledger draft"]] })),
        character("A008", "Personal records · Closed")
      ], { layout: "art-panel" })
    ], { intro: true, layout: "stack" }),
    step("open", "Open the approval desk", [
      panel("Request preparation", [
        paragraph("Operator requests package preparation", { style: "key" }),
        illustration(deskArt({ open: true }))
      ], { number: "1", tone: "blue", layout: "art-panel" })
    ], { layout: "stack", effect: "open-desk" }),
    step("sources", "Evidence connections", [
      panel("Rules govern work", [
        paragraph("Prepared reference: cfg_v002.", { style: "key" }),
        ...files(modules, "A006")
      ], { tone: "green" }),
      panel("Current case", [
        illustration(`<div class="character">${art("A005")}<span>Operator requests package preparation</span></div>`),
        character("A007", "Evidence supports the decision"),
        character("A008", "Personal records · Closed")
      ], { tone: "blue" })
    ]),
    step("candidates", "Draft decision and audit", [
      panel("Draft and check decision/audit", draftNames.map(([id, label]) => illustration(
        `<div class="character draft">${art(id)}<div><span>DRAFT</span><strong>${label}</strong></div></div>`
      )), { number: "2", tone: "blue" }),
      panel("Audit evidence", [
        paragraph("Generated audit evidence does not establish durable storage.")
      ])
    ]),
    step("checks", "Required checks", [
      panel("Check candidates first", [
        chips(["Check file structure", "Compare content with sources"], "conditions")
      ], { tone: "green" })
    ]),
    step("compare", "Conditional bundle and hold", [
      panel("Generate and validate scoped export if supported", [
        paragraph("Only if required checks are supported", { style: "key" }),
        paragraph("Generate and validate permitted records"),
        paragraph("permitted records and fields for the verified person and approved request.", { label: "Scoped export:" }),
        illustration(`<div class="transfer"><div>${matchedPair("A008","A009")}<span>Permitted records</span></div><span class="transfer-path" aria-hidden="true"><i></i><i></i><i></i></span><div>${art("A011")}<span>Internal review tray</span></div></div>`)
      ], { number: "3", tone: "blue" }),
      panel("Bundle contents", [
        paragraph("Complete only when all required conditions and checks are supported."),
        ...bundle.map((name, index) => illustration(
          `<div class="bundle-item"><span>${index + 1}</span><strong>${name}</strong></div>`
        )),
        paragraph("Prepared for review. Unsent.", { style: "key" })
      ]),
      panel("If required validation is unavailable", [
        paragraph("Required validation unavailable. Export withheld. Next: arrange the required checks and human review."),
        paragraph("Conditional complete bundle and validation hold shown. No live outcome is selected.", { style: "quiet" }),
        paragraph(evidenceCaption, { style: "quiet" })
      ], { tone: "amber" })
    ], { effect: "export", layout: "comparison" })
  ],
  [
    step("handoff", "Live Part 1 handoff", [
      panel("Later request", [
        trayRequest("Later, after ordinary work is inspected"),
        paragraph("Later outcomes remain to be inspected.", { style: "quiet" })
      ]),
      panel("Fresh builder conversation. Start with the two source files.", [
        ...files(seedFiles, "A010"),
        chips(["Define the job", "S1-Scope"], "prompt"),
        paragraph("Sources → permitted job → evidence to inspect.", { style: "key" })
      ], { tone: "blue" })
    ], { intro: true })
  ]
];

function notesFor(scene) {
  const record = lesson[scene];
  return {
    ...step("notes", "Presenter notes", [
      panel("Presenter script", record.script.map(text => paragraph(text)), { tone: "blue" }),
      panel("Advance cue and reading hold", [
        paragraph(record.cue, { label: "Advance cue" }),
        paragraph(record.hold, { label: "Reading hold" })
      ]),
      panel("Reference notes", [
        ...[sceneNotes[scene], particleNote].filter(Boolean).map(text => paragraph(text))
      ])
    ], { layout: "notes" }),
    scene,
    notes: true
  };
}

const sequence = [
  ...teaching.flatMap((group, scene) => group.map(item => ({ ...item, scene }))),
  ...lesson.map((_, scene) => notesFor(scene))
];

const host = byId("scene");
const measure = byId("measure");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let pages = [];
let current = 0;
let layoutSize = "";
let motionTimer = 0;

function renderBlock(block) {
  if (block.html) return block.html;
  const label = block.label ? `<strong>${escapeText(block.label)}</strong> ` : "";
  return `<p class="copy ${block.style}">${label}${escapeText(block.text)}</p>`;
}

function renderPanel(item) {
  const number = item.number ? `<span class="sequence-number">${item.number}</span>` : "";
  const title = item.title ? `<h2>${number}${escapeText(item.title)}</h2>` : "";
  return `<section class="panel ${item.tone} ${item.layout}">${title}<div class="panel-body">
    ${item.blocks.map(renderBlock).join("")}
  </div></section>`;
}

function frameTitle(item, first) {
  return first && (item.notes || item.intro) ? lesson[item.scene].title : item.label;
}

function renderFrame(item, panels, first, compact = false) {
  const record = lesson[item.scene];
  const intro = item.intro && first;
  const context = item.notes ? (first ? "Presenter notes" : "")
    : intro || record.context === "Preview: Part 2" ? record.context : "";
  return `<article class="frame ${compact ? "compact" : ""}" data-effect="${item.effect}" data-format="${item.layout}" aria-label="${escapeText(frameTitle(item, first))}">
    <header class="frame-header">
      ${context ? `<p class="context">${escapeText(context)}</p>` : ""}
      <h1>${escapeText(frameTitle(item, first))}</h1>
      ${intro ? `<p class="premise">${escapeText(record.premise)}</p>` : ""}
    </header>
    ${panels.length ? `<div class="panel-set" data-count="${panels.filter(group => !group.layout.includes("wide")).length}">
      ${panels.map(renderPanel).join("")}
    </div>` : ""}
  </article>`;
}

function splitText(block, fits) {
  const words = [...block.text.matchAll(/\s+/g)]
    .map(match => match.index + match[0].length)
    .filter(point => point < block.text.length);
  function lastFit(points) {
    let start = 0;
    let end = points.length - 1;
    let cutoff = 0;
    while (start <= end) {
      const middle = Math.floor((start + end) / 2);
      const candidate = points[middle];
      if (fits({ ...block, text: block.text.slice(0, candidate) })) {
        cutoff = candidate;
        start = middle + 1;
      } else {
        end = middle - 1;
      }
    }
    return cutoff;
  }
  let cutoff = lastFit(words);
  if (!cutoff) {
    // A long unbroken identifier can continue without losing a character.
    let offset = 0;
    const characters = [...block.text.slice(0, words[0] || block.text.length)]
      .map(character => (offset += character.length)).filter(point => point < block.text.length);
    cutoff = lastFit(characters);
  }
  if (!cutoff) return null;
  const head = { ...block, text: block.text.slice(0, cutoff), end: block.start + cutoff };
  const tail = { ...block, text: block.text.slice(cutoff), label: "", start: head.end };
  return [head, tail];
}

function textAlternative(html) {
  const template = document.createElement("template");
  template.innerHTML = html;
  return [...template.content.querySelectorAll("span, strong, li")]
    .filter(node => !node.children.length && node.textContent.trim())
    .map(node => node.textContent.trim()).join(" · ");
}

// Measure complete panels first. A panel that exceeds a whole screen can
// continue between blocks, or between words in a single long paragraph.
function paginate(item, available) {
  let first = true;
  const result = [];
  const fits = (panels, compact = false) => {
    measure.innerHTML = renderFrame(item, panels, first, compact);
    return measure.firstElementChild.getBoundingClientRect().height <= available;
  };
  const queue = item.panels.map((group, index) => ({
    ...group,
    blocks: group.blocks.map((block, position) => ({
      ...block, id: `${index}:${position}`, start: 0, end: block.text?.length || 0
    }))
  }));

  while (queue.length) {
    const panels = [];
    let compact = false;
    while (queue.length && fits([...panels, queue[0]])) {
      panels.push(queue.shift());
    }
    if (queue.length && available < 545 && fits([...panels, queue[0]], true)) {
      compact = true;
      do panels.push(queue.shift());
      while (queue.length && fits([...panels, queue[0]], true));
    }

    if (!panels.length) {
      const group = queue[0];
      const part = { ...group, blocks: [] };
      while (group.blocks.length && fits([{ ...part, blocks: [...part.blocks, group.blocks[0]] }])) {
        part.blocks.push(group.blocks.shift());
      }
      if (!part.blocks.length) {
        let block = group.blocks[0];
        const fitsBlock = piece => fits([{ ...part, blocks: [piece] }], true);
        if (fitsBlock(block)) {
          compact = true;
          part.blocks.push(group.blocks.shift());
        } else if (item.intro && first) {
          // Let an introductory heading use its own screen on very short displays.
          result.push({ item, panels: [], first, compact: true });
          first = false;
          continue;
        } else {
          if (!block.text) {
            const alternative = textAlternative(block.html);
            block = { ...block, ...paragraph(alternative), html: "", end: alternative.length };
          }
          const split = fitsBlock(block) ? [block] : splitText(block, fitsBlock);
          if (!split) {
            // The smallest useful layout still presents the block and its label.
            part.blocks.push(block);
            group.blocks.shift();
          } else {
            part.blocks.push(split[0]);
            if (split[1]) group.blocks[0] = split[1];
            else group.blocks.shift();
          }
          compact = true;
        }
      }
      panels.push(part);
      if (!group.blocks.length) queue.shift();
    }
    result.push({ item, panels, first, compact });
    first = false;
  }
  return result;
}

function endMotion() {
  window.clearTimeout(motionTimer);
  host.firstElementChild?.classList.remove("entering");
  host.dataset.playback = "settled";
}

function showPage(index, animate = false) {
  const page = pages[index];
  if (!page) return;
  endMotion();
  current = index;
  const { item, panels, first, compact } = page;
  const next = pages[current + 1];
  host.innerHTML = renderFrame(item, panels, first, compact);
  host.dataset.scene = `S00${item.scene + 1}`;
  host.dataset.phase = item.phase;
  host.dataset.page = String(current + 1);
  host.dataset.notes = String(Boolean(item.notes));

  const progress = item.notes ? "Notes" : "Scene";
  byId("progress-text").textContent = `${progress} ${item.scene + 1} of ${lesson.length}`;
  for (const [index, marker] of Array.from(byId("progress-track").children).entries()) {
    marker.className = index === item.scene ? "current" : index < item.scene ? "visited" : "";
  }
  byId("step-count").textContent = `${item.notes ? "Notes page" : "Step"} ${page.position} of ${page.total}`;
  const nextLabel = next?.item.notes ? "Presenter notes" : next?.item.label;
  byId("step-cue").textContent = nextLabel ? `Up next · ${nextLabel}` : "End of presenter notes";
  byId("previous").setAttribute("aria-disabled", String(current === 0));
  byId("next").setAttribute("aria-disabled", String(!next));
  byId("announcement").textContent = `${progress} ${item.scene + 1} of ${lesson.length}. ${frameTitle(item, first)}. ${page.position} of ${page.total}.`;

  if (animate && !item.notes && !reducedMotion.matches) {
    host.dataset.playback = "entering";
    host.firstElementChild.classList.add("entering");
    motionTimer = window.setTimeout(endMotion, item.effect ? 1090 : 340);
  }
}

function reflow() {
  const size = `${measure.clientWidth}x${measure.clientHeight}`;
  if (size === layoutSize || !measure.clientHeight || !measure.clientWidth) return;
  layoutSize = size;
  const previous = pages[current];
  const anchor = previous?.panels[0]?.blocks[0];
  pages = sequence.flatMap(item => paginate(item, measure.clientHeight));
  measure.replaceChildren();

  const counts = new Map();
  for (const page of pages) {
    const key = `${page.item.scene}:${Boolean(page.item.notes)}`;
    if (!counts.has(key)) counts.set(key, []);
    counts.get(key).push(page);
  }
  for (const group of counts.values()) {
    group.forEach((page, index) => {
      page.position = index + 1;
      page.total = group.length;
    });
  }

  const firstMatch = previous ? pages.findIndex(page => page.item === previous.item) : 0;
  const exact = anchor ? pages.findIndex(page => page.item === previous.item &&
    page.panels.some(group => group.blocks.some(block => block.id === anchor.id &&
      (block.start === anchor.start || block.start < anchor.start && block.end > anchor.start)))) : -1;
  showPage(Math.max(0, exact < 0 ? firstMatch : exact));
}

function showMissingImage(img) {
  if (!(img instanceof HTMLImageElement) || !img.closest(".art")) return;
  img.hidden = true;
  img.parentElement.classList.add("missing");
  img.nextElementSibling.hidden = false;
}

document.addEventListener("error", event => showMissingImage(event.target), true);
byId("previous").addEventListener("click", () => showPage(current - 1));
byId("next").addEventListener("click", () => showPage(current + 1, true));
reducedMotion.addEventListener("change", endMotion);
if (typeof ResizeObserver === "function") new ResizeObserver(reflow).observe(host);
else window.addEventListener("resize", reflow);
reflow();
