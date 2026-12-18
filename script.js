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
      ojtconnect: "https://ojtconnect.com/"
    };

    const STORAGE_KEY = "sip-requirements-checklist-v1";
    const resourceLinks = [
      { label: "All formats (G Drive folder)", key: "drive" },
      { label: "ILDO guide (PowerPoint)", key: "guide" }
    ];

    const requirements = [
      {
        id: "qf-sip-01",
        title: "QF-SIP-01",
        link: "qf01",
        stage: "needed",
        badges: [
          { text: "1 copy" },
          { text: "Soft copy or printed" },
          { text: "Submit to ILDO", type: "submit" }
        ],
        steps: ["Prepare one soft copy or printed copy.", "Submit it to ILDO."]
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
        steps: ["Prepare your resume as a soft copy.", "Submit it to ILDO."]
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
        link: null,
        stage: "next",
        badges: [
          { text: "1 copy" },
          { text: "Submit to ILDO", type: "submit" }
        ],
        steps: [
          "First request an Endorsement Letter from ILDO online; the request form is open until February 26, 2027.",
          "Track your request on the G Sheet monitor.",
          "Submit one copy of the SIP Center’s Acceptance Letter to ILDO."
        ],
        note: "If your SIP Center has no Acceptance Letter, use Form QF-SIP-17.",
        links: [
          { label: "G Forms request", key: "gform" },
          { label: "G Sheet monitor", key: "gsheet" },
          { label: "QF-SIP-17", key: "qf17" }
        ]
      },
      {
        id: "internship-agreement-training-plan",
        title: "Student Internship Agreement & Training Plan",
        link: null,
        stage: "next",
        badges: [
          { text: "Notarized", type: "notarized" },
          { text: "2 copies (1 to ILDO, 1 to SIPC)" }
        ],
        steps: ["Read the G Drive instructions.", "Edit both documents: the Internship Agreement and Training Plan."],
        links: [
          { label: "Instructions", key: "gdrive" },
          { label: "Internship Agreement", key: "agreement" },
          { label: "Training Plan", key: "plan" }
        ]
      },
      {
        id: "career-portals",
        title: "Registration to University Career Portals",
        link: null,
        stage: "next",
        badges: [],
        steps: ["Register on the listed career portals."],
        links: [
          { label: "ISAT U Career Portal (SEEMEConnect)", key: "isatu" },
          { label: "jobseekers.jobs180.com", key: "jobs180" },
          { label: "philjob.net.gov.ph", key: "philjob" },
          { label: "web.opportunity.wfglobal.org", key: "opportunity" },
          { label: "ojtconnect.com", key: "ojtconnect" }
        ]
      },
      {
        id: "qf-sip-18",
        title: "QF-SIP-18: Certificate of Completion of Pre-Internship Requirements",
        link: null,
        stage: "next",
        dividerBefore: "then",
        badges: [
          { text: "1 copy" }
        ],
        steps: ["ILDO releases this certificate once all internship requirements are submitted."]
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

    function makeExtraLink(item) {
      if (!linkIsSet(item.key)) {
        return `<button class="extra-link is-placeholder" type="button" disabled aria-label="${item.label}: link coming soon">${item.label}<span class="coming-soon">link coming soon</span></button>`;
      }
      return `<a class="extra-link" href="${LINKS[item.key]}" target="_blank" rel="noopener noreferrer">${item.label}</a>`;
    }

    function makeSourceLink() {
      if (!linkIsSet("guide")) {
        return '<span class="unlinked-source">ILDO guide</span>';
      }
      return `<a href="${LINKS.guide}" target="_blank" rel="noopener noreferrer">ILDO guide</a>`;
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

    function makeRequirement(requirement, index) {
      const badgeMarkup = requirement.badges.map((badge) => {
        const type = badge.type === "submit" ? "badge-submit"
          : badge.type === "notarized" ? "badge-notarized"
            : "badge-plain";
        return `<span class="badge ${type}">${badge.text}</span>`;
      }).join("");
      const steps = requirement.steps.map((step) => `<li>${step}</li>`).join("");
      const mustInclude = requirement.mustInclude
        ? `<div class="must-include"><strong>Must include</strong>${requirement.mustInclude.join(", ")}</div>`
        : "";
      const note = requirement.note ? `<p class="step-note">${requirement.note}</p>` : "";
      const extraLinks = requirement.links
        ? `<div class="extra-links">${requirement.links.map(makeExtraLink).join("")}</div>`
        : "";

      return `
        ${requirement.dividerBefore ? `<li class="then-divider" aria-hidden="true">${requirement.dividerBefore}</li>` : ""}
        <li class="requirement" data-id="${requirement.id}" data-stage="${requirement.stage}">
          <label class="check-control" aria-label="Mark ${requirement.title} as complete">
            <input type="checkbox" data-check-id="${requirement.id}" aria-label="Mark ${requirement.title} as complete">
          </label>
          <div class="requirement-content">
            <h3 class="requirement-title">${makeTitle(requirement)}</h3>
            <p class="source-line">Source: ${makeSourceLink()}</p>
            ${badgeMarkup ? `<div class="badges">${badgeMarkup}</div>` : ""}
            <button class="steps-toggle" type="button" aria-expanded="false" aria-controls="steps-${index}" data-steps-toggle>
              Steps
            </button>
            <div class="steps-panel" id="steps-${index}" inert>
              <div class="steps-inner">
                <div class="steps-content">
                  <ol>${steps}</ol>
                  ${mustInclude}
                  ${note}
                  ${extraLinks}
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
      checkbox.checked = savedChecks[checkbox.dataset.checkId] === true;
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

    updateProgress();
