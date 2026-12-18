"use strict";

const LINKS = {
  drive: "https://drive.google.com/drive/folders/1i1yZfic4i6elsBklLs3e9IUXHK19WZsc",
  guide: "https://www.canva.com/design/DAHZ3kgbvhs/idXvdiB5PEcmhWj2Uc8PwQ/view?utm_content=DAHZ3kgbvhs&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h442cb9b165#13",
  qf01: "https://docs.google.com/document/d/1m5QG0g_l0inVO5kgToi6ggn4wah7l3fs/edit?usp=drive_link&ouid=109901102042539584227&rtpof=true&sd=true",
  resume: "#",
  affidavit: "https://docs.google.com/document/d/1NnjZlI14i1SfaYW2WrrHyx0ZU7wNOV0L/edit?usp=drive_link&ouid=109901102042539584227&rtpof=true&sd=true",
  gform: "https://docs.google.com/forms/d/e/1FAIpQLSewEtdbdWo1YHzFpLEsNbhfmCLkWeKi1h7JPVru8orI4TUySg/viewform",
  gsheet: "https://docs.google.com/spreadsheets/d/1k7RjjF3yuCbHEbkx3NOS7jTFk3AoJQNuUggeY4-3NmY/edit?gid=0#gid=0",
  qf17: "#",
  gdrive: "https://drive.google.com/file/d/1sVOQzddjO386MjncIGwJ4LZRDOR4tDc9/view?usp=drive_link",
  agreement: "https://docs.google.com/document/d/1xpHHcWQF_AKSfkDcT3hS-7Rq1I-wy8XZ/edit?usp=drive_link&ouid=109901102042539584227&rtpof=true&sd=true",
  plan: "https://docs.google.com/document/d/1Ox_nlJ79Vslh0bDwmDTXV7ZBurl32SEo/edit?usp=drive_link&ouid=109901102042539584227&rtpof=true&sd=true",
  isatu: "https://isatu.seemeconnect.com/jobseeker-register",
  jobs180: "https://jobseekers.jobs180.com/registration",
  philjob: "https://philjobnet.gov.ph/signup.aspx",
  opportunity: "https://web.opportunity.wfglobal.org/",
  ojtconnect: "https://ojtconnect.com/",
  ildo: "https://script.google.com/a/macros/students.isatu.edu.ph/s/AKfycbyzlIrIw2btNc1ZAUF9yr398T1ZRkINzKgNdTL2ol2UIOlOCv2GB2lyb5Vu7es5xEcK/exec",
  supervisor: "https://docs.google.com/spreadsheets/d/1nJposwHVlL7o8dPXdTeYlIizt_yhUlK9oqk9bgFs5ng/edit?pli=1&gid=0#gid=0"
};

const GUIDE_PAGES = {
  "qf-sip-01": 12,
  resume: 15,
  affidavit: 24,
  "acceptance-letter": 25,
  "internship-agreement-training-plan": 29,
  "career-portals": 33,
  "pre-internship-orientation": 16,
  "medical-certificate": 17,
  "qf-sip-18": 35
};

const STORAGE_KEY = "sip-requirements-checklist-v1";
const THEME_STORAGE_KEY = "sip-color-theme";
const resourceLinks = [
  { label: "All formats (G Drive folder)", key: "drive" },
  { label: "ILDO guide (Canva)", key: "guide" }
];

const requirements = [
  {
    id: "qf-sip-01",
    title: "QF-SIP-01",
    link: "qf01",
    stage: "needed",
    badges: [
      { text: "1 copy" },
      { text: "Submit to ILDO", type: "submit" }
    ],
    steps: [
      "Prepare one copy of the form (printed or soft copy).",
      "Submit it through the {link:ildo|ILDO website}."
    ]
  },
  {
    id: "resume",
    title: "Resume",
    link: "resume",
    stage: "needed",
    badges: [
      { text: "Soft copy is okay" },
      { text: "Submit to ILDO", type: "submit" }
    ],
    steps: [
      "Prepare an UPDATED resume as a soft copy.",
      "Submit it through the {link:ildo|ILDO website}."
    ]
  },
  {
    id: "affidavit",
    title: "Affidavit of Consent",
    link: "affidavit",
    stage: "needed",
    badges: [
      { text: "Notarized", type: "notarized" },
      { text: "2 copies" },
      { text: "Submit to ILDO", type: "submit" }
    ],
    steps: ["Have the affidavit notarized.", "Prepare two copies and submit them to ILDO."],
    mustInclude: ["Signature", "ID", "Name", "Date & place of issuance"]
  },
  {
    id: "acceptance-letter",
    title: "Acceptance Letter from SIP Center",
    link: "drive",
    stage: "next",
    badges: [
      { text: "1 copy" },
      { text: "Submit to ILDO", type: "submit" }
    ],
    steps: [
      {
        text: "Get an Endorsement Letter. Choose one:",
        sub: [
          "From your supervisor. This is also the route if your company has no MOA. {link:supervisor|Supervisor route}",
          "Request it yourself using the {link:gform|online request form}. The form is open only until February 26, 2027. Track your request on the {link:gsheet|G Sheet monitor}."
        ]
      },
      "Give the Endorsement Letter to your SIP Center.",
      {
        text: "Receive the Acceptance Letter from them.",
        sub: [
          "If your company has no Acceptance Letter form, use QF-SIP-17 ({link:qf17|view in ILDO guide}). No soft copy is available yet."
        ]
      },
      "Submit the Acceptance Letter through the {link:ildo|ILDO website}."
    ]
  },
  {
    id: "internship-agreement-training-plan",
    title: "Student Internship Agreement & Training Plan",
    link: "drive",
    stage: "next",
    badges: [
      { text: "Notarized", type: "notarized" },
      { text: "2 copies (1 to ILDO, 1 to SIPC)" }
    ],
    steps: [
      "Read the {link:gdrive|instructions} first.",
      "Fill out both forms: {link:agreement|Student Internship Agreement} and {link:plan|Training Plan}.",
      "Have both notarized.",
      "Scan the notarized copies.",
      "Submit the scans through the {link:ildo|ILDO website}. Keep the second copy for your SIP Center (SIPC)."
    ]
  },
  {
    id: "career-portals",
    title: "Registration to University Career Portals",
    link: "drive",
    stage: "next",
    badges: [],
    steps: [
      "Register on the main portal: {link:isatu|ISAT U Career Portal (SEEMEConnect)}.",
      "Optionally, also register on these portals (listed under “Optional”): jobs180, philjobnet.gov.ph, web.opportunity.wfglobal.org, ojtconnect.com."
    ],
    optionalLinks: [
      { label: "jobs180", key: "jobs180" },
      { label: "philjobnet.gov.ph", key: "philjob" },
      { label: "web.opportunity.wfglobal.org", key: "opportunity" },
      { label: "ojtconnect.com", key: "ojtconnect" }
    ]
  },
  {
    id: "pre-internship-orientation",
    title: "Attendance at Pre-Internship Orientation, Seminar & Training",
    stage: "next",
    source: false,
    badges: [{ text: "Already done", type: "done" }],
    steps: [
      {
        text: "You already completed this. Topics covered:",
        sub: [
          "Proper work ethics",
          "Laws against sexual harassment",
          "The Safe Space Act"
        ]
      }
    ]
  },
  {
    id: "medical-certificate",
    title: "Medical Certificate",
    stage: "next",
    badges: [{ text: "Submit to ILDO", type: "submit" }],
    note: "The physical exam is done next year, together as a whole section. That's why the laboratory test should be done as soon as possible.",
    steps: [
      "Get a referral from the doctor for the laboratory test.",
      "Schedule the Basic Psychological Test.",
      "Take the physical exam (with the whole section).",
      "Get your Medical Certificate.",
      "Submit the Medical Certificate with the Psychological Testing Result through the {link:ildo|ILDO website}."
    ]
  },
  {
    id: "qf-sip-18",
    title: "QF-SIP-18: Certificate of Completion of Pre-Internship Requirements",
    stage: "next",
    dividerBefore: "then",
    badges: [{ text: "1 copy" }],
    steps: ["ILDO releases this certificate once all your internship requirements are submitted."]
  }
];

function linkIsSet(key) {
  return Boolean(key && LINKS[key] && LINKS[key] !== "#");
}

function makeResourceLink(item) {
  const href = linkIsSet(item.key) ? LINKS[item.key] : null;
  const content = `<span>${item.label}</span>${href ? "" : '<span class="coming-soon">link coming soon</span>'}`;
  if (!href) {
    return `<button class="resource-link" type="button" disabled aria-label="${item.label}: link coming soon">${content}</button>`;
  }
  return `<a class="resource-link" href="${href}" target="_blank" rel="noopener noreferrer">${content}</a>`;
}

function renderLinkedText(text) {
  return text.replace(/\{link:([^|}]+)\|([^}]+)\}/g, (token, key, label) => {
    if (!linkIsSet(key)) {
      return `<span class="step-link is-placeholder">${label} <span class="coming-soon">(link coming soon)</span></span>`;
    }
    return `<a class="step-link" href="${LINKS[key]}" target="_blank" rel="noopener noreferrer">${label}</a>`;
  });
}

function makeExtraLink(item) {
  if (!linkIsSet(item.key)) {
    return `<button class="extra-link is-placeholder" type="button" disabled aria-label="${item.label}: link coming soon">${item.label}<span class="coming-soon">link coming soon</span></button>`;
  }
  return `<a class="extra-link" href="${LINKS[item.key]}" target="_blank" rel="noopener noreferrer">${item.label}</a>`;
}

function makeSourceLink(requirement) {
  const page = GUIDE_PAGES[requirement.id];
  const label = page === null ? "ILDO guide" : `ILDO guide, page ${page}`;
  if (!linkIsSet("guide")) {
    return `<span class="unlinked-source">${label}</span>`;
  }
  const guideUrl = page === null ? LINKS.guide : `${LINKS.guide.split("#")[0]}#${page}`;
  return `<a href="${guideUrl}" target="_blank" rel="noopener noreferrer">${label}</a>`;
}

function makeTitle(requirement) {
  const titleLink = linkIsSet(requirement.link)
    ? LINKS[requirement.link]
    : (!requirement.link && linkIsSet("drive") ? LINKS.drive : null);
  if (!titleLink) {
    return `<span class="unlinked-title">${requirement.title}</span>`;
  }
  return `<a href="${titleLink}" target="_blank" rel="noopener noreferrer">${requirement.title}</a>`;
}

function renderStep(step) {
  if (typeof step === "string") {
    return `<li>${renderLinkedText(step)}</li>`;
  }
  const subSteps = step.sub && step.sub.length
    ? `<ol type="a">${step.sub.map(renderStep).join("")}</ol>`
    : "";
  return `<li>${renderLinkedText(step.text)}${subSteps}</li>`;
}

function makeRequirement(requirement, index) {
  const badgeMarkup = requirement.badges.map((badge) => {
    const type = badge.type === "submit" ? "badge-submit"
      : badge.type === "notarized" ? "badge-notarized"
        : badge.type === "done" ? "badge-done"
          : "badge-plain";
    return `<span class="badge ${type}">${badge.text}</span>`;
  }).join("");
  const steps = requirement.steps.map(renderStep).join("");
  const sourceLine = requirement.source === false
    ? ""
    : `<p class="source-line">Source: ${makeSourceLink(requirement)}</p>`;
  const note = requirement.note ? `<p class="step-note">${requirement.note}</p>` : "";
  const mustInclude = requirement.mustInclude
    ? `<div class="must-include"><strong>Must include</strong>${requirement.mustInclude.join(", ")}</div>`
    : "";
  const extraLinks = requirement.links
    ? `<div class="extra-links">${requirement.links.map(makeExtraLink).join("")}</div>`
    : "";
  const optionalLinks = requirement.optionalLinks
    ? `<p class="optional-links-label">Optional</p><div class="extra-links">${requirement.optionalLinks.map(makeExtraLink).join("")}</div>`
    : "";

  return `
    ${requirement.dividerBefore ? `<li class="then-divider" aria-hidden="true">${requirement.dividerBefore}</li>` : ""}
    <li class="requirement" data-id="${requirement.id}" data-stage="${requirement.stage}">
      <label class="check-control" aria-label="Mark ${requirement.title} as complete">
        <input type="checkbox" data-check-id="${requirement.id}" aria-label="Mark ${requirement.title} as complete">
      </label>
      <div class="requirement-content">
        <h3 class="requirement-title">${makeTitle(requirement)}</h3>
        ${sourceLine}
        ${badgeMarkup ? `<div class="badges">${badgeMarkup}</div>` : ""}
        <button class="steps-toggle" type="button" aria-expanded="false" aria-controls="steps-${requirement.id}" data-steps-toggle>
          Steps
        </button>
        <div class="steps-panel" id="steps-${requirement.id}" inert>
          <div class="steps-inner">
            <div class="steps-content">
              ${note}
              <ol>${steps}</ol>
              ${mustInclude}
              ${extraLinks}
              ${optionalLinks}
            </div>
          </div>
        </div>
      </div>
    </li>
  `;
}

const neededList = document.getElementById("needed-list");
const nextList = document.getElementById("next-list");
neededList.innerHTML = requirements
  .filter((requirement) => requirement.stage === "needed")
  .map(makeRequirement)
  .join("");
nextList.innerHTML = requirements
  .filter((requirement) => requirement.stage === "next")
  .map(makeRequirement)
  .join("");
document.getElementById("resource-links").innerHTML = resourceLinks.map(makeResourceLink).join("");

let savedChecks = {};
try {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    const parsed = JSON.parse(stored);
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
      savedChecks = parsed;
    }
  }
} catch (error) {
  console.warn("Could not load saved checklist progress.", error);
}

const checkboxes = Array.from(document.querySelectorAll("[data-check-id]"));
const progressBar = document.getElementById("progress-bar");
const progressFill = document.getElementById("progress-fill");
const progressCount = document.getElementById("progress-count");

function updateProgress() {
  const completed = checkboxes.filter((checkbox) => {
    return checkbox.checked && checkbox.closest(".requirement").dataset.stage === "needed";
  }).length;
  progressCount.textContent = `${completed} of 3 done`;
  progressBar.setAttribute("aria-valuenow", String(completed));
  progressFill.style.width = `${(completed / 3) * 100}%`;
}

checkboxes.forEach((checkbox) => {
  const requirement = requirements.find((item) => item.id === checkbox.dataset.checkId);
  const hasSavedState = Object.prototype.hasOwnProperty.call(savedChecks, checkbox.dataset.checkId);
  const startsDone = requirement.badges.some((badge) => badge.type === "done");
  checkbox.checked = hasSavedState ? savedChecks[checkbox.dataset.checkId] === true : startsDone;
  checkbox.closest(".requirement").classList.toggle("is-done", checkbox.checked);
  checkbox.addEventListener("change", () => {
    checkbox.closest(".requirement").classList.toggle("is-done", checkbox.checked);
    const state = {};
    checkboxes.forEach((input) => {
      state[input.dataset.checkId] = input.checked;
    });
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      console.warn("Could not save checklist progress.", error);
    }
    updateProgress();
  });
});

document.querySelectorAll("[data-steps-toggle]").forEach((button) => {
  button.addEventListener("click", () => {
    const expanded = button.getAttribute("aria-expanded") === "true";
    const panel = document.getElementById(button.getAttribute("aria-controls"));
    button.setAttribute("aria-expanded", String(!expanded));
    panel.classList.toggle("is-open", !expanded);
    panel.inert = expanded;
  });
});

const themeToggle = document.getElementById("theme-toggle");
const themeIcon = themeToggle.querySelector(".theme-icon");
const themeLabel = themeToggle.querySelector(".theme-label");
const root = document.documentElement;
let currentTheme = root.dataset.theme
  || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");

function updateThemeButton() {
  const darkMode = currentTheme === "dark";
  themeIcon.textContent = darkMode ? "☀" : "☾";
  themeLabel.textContent = darkMode ? "Light" : "Dark";
  themeToggle.setAttribute("aria-pressed", String(darkMode));
  themeToggle.setAttribute("aria-label", `Switch to ${darkMode ? "light" : "dark"} mode`);
}

themeToggle.addEventListener("click", () => {
  currentTheme = currentTheme === "dark" ? "light" : "dark";
  root.dataset.theme = currentTheme;
  updateThemeButton();
  try {
    localStorage.setItem(THEME_STORAGE_KEY, currentTheme);
  } catch (error) {
    console.warn("Could not save color theme.", error);
  }
});

updateThemeButton();
updateProgress();
