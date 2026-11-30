// Interactive "Choose Your Own Copilot CLI Workflow" gamebook wizard (W key / open-book dock button).
(() => {
  const STEPS = [
    {
      id: "mission",
      kicker: "Chapter I · Your Mission",
      prompt: "What are you trying to accomplish in the terminal right now?",
      choices: [
        {
          key: "feature",
          title: "Build a multi-file feature end-to-end",
          sub: "Research the codebase, agree on an architecture plan, and implement across tests and modules.",
          badge: "Interactive"
        },
        {
          key: "explore",
          title: "Deep-dive an unfamiliar repository",
          sub: "Trace call graphs, read docs, and combine repo search with live web research.",
          badge: "Research"
        },
        {
          key: "critique",
          title: "Critique & harden changes before opening a PR",
          sub: "Get a second opinion from another model family and audit unstaged diffs.",
          badge: "Rubber Duck"
        },
        {
          key: "cicd",
          title: "Automate a script or CI/CD YAML pipeline",
          sub: "Run Copilot non-interactively in shell pipelines, cron jobs, or GitHub Actions.",
          badge: "Headless -p"
        },
        {
          key: "sdk",
          title: "Embed Copilot agents inside my own application",
          sub: "Embed the Copilot harness in your own apps via the Copilot SDK, or serve it with --headless.",
          badge: "Server SDK"
        }
      ]
    },
    {
      id: "scale",
      kicker: "Chapter II · Orchestration & Scale",
      prompt: "How do you want agents and sub-agents to execute the work?",
      choices: [
        {
          key: "fleet",
          title: "Fan out parallel sub-agents locally (/fleet)",
          sub: "Split work across parallel sub-agents, each with its own context window, keeping your main session lean.",
          badge: "Parallel Fleet"
        },
        {
          key: "guided",
          title: "Step-by-step interactive planning (/plan)",
          sub: "Stay in the driver's seat with structured task breakdowns and live diff checkpoints.",
          badge: "Guided Session"
        },
        {
          key: "cloud",
          title: "Hand off asynchronously to the cloud (/delegate)",
          sub: "Close your laptop while Copilot finishes the branch, opens a PR, and reports to Mission Control.",
          badge: "Cloud Handoff"
        },
        {
          key: "remote",
          title: "Start locally, monitor & steer from anywhere (/remote on)",
          sub: "Keep local repo speed while checking progress or approving steps from web or mobile.",
          badge: "Remote Steer"
        }
      ]
    },
    {
      id: "guardrails",
      kicker: "Chapter III · Sandboxes, Models & Context",
      prompt: "Which safety boundary and token strategy fits best?",
      choices: [
        {
          key: "sandbox",
          title: "Local sandbox + Assisted permissions (/sandbox enable)",
          sub: "Run shell commands under a sandbox policy for paths and network, reducing risk while agents iterate fast.",
          badge: "Safe & Fast"
        },
        {
          key: "context",
          title: "Lean context window + Copilot Fusion (/context)",
          sub: "Track live token budgets, offload heavy reads to sub-agents, and get 30% off Copilot Fusion on paid plans through Dec 31.",
          badge: "30% Off thru Dec 31"
        },
        {
          key: "fusion",
          title: "Copilot Fusion orchestration + cross-model critique",
          sub: "Let Fusion route Single, Cascade, or Critique patterns (Standard/High/Max) alongside /rubber-duck.",
          badge: "Multi-Model"
        },
        {
          key: "mcp",
          title: "GitHub objects + custom MCP & skills (/mcp, /skills)",
          sub: "Load Issues, PRs, and Actions context alongside custom MCP servers and reusable team skills.",
          badge: "Extensible"
        }
      ]
    }
  ];

  function buildPlaybook(picks) {
    const m = picks.mission || "feature";
    const sc = picks.scale || "fleet";
    const g = picks.guardrails || "sandbox";

    let launch = "$ copilot";
    const commands = [];
    let headline = "Parallel Terminal Feature Playbook";
    let tip = "Sub-agents run in their own context windows—only their results return, keeping your main session lean on large repos.";

    if (m === "cicd") {
      headline = "Headless CI/CD & Scripting Playbook";
      launch = '$ copilot -p "Audit changed files against .github/workflows, and output findings as JSON" --allow-all-tools > findings.json';
      commands.push(
        "# In .github/workflows/copilot-check.yml:",
        "- name: Run headless Copilot CLI check",
        '  run: copilot -p "Summarize failing test root causes from logs/junit.xml" > triage.md'
      );
      tip = "Use headless mode (-p) anywhere you script in Bash or YAML—no TUI, structured output your script can gate on (pass/fail is your script's call).";
    } else if (m === "sdk") {
      headline = "Copilot SDK & JSON-RPC Server Playbook";
      launch = "$ copilot --headless --port 4321";
      commands.push(
        "// Copilot SDK (runs in-process by default):",
        'import { CopilotClient } from "@github/copilot-sdk";',
        'const client = new CopilotClient({ mode: "coding-agent" });',
        'const session = await client.createSession({ model: "auto" });',
        'await session.sendAndWait({ prompt: "Research auth middleware and propose a refactor plan" });'
      );
      tip = "The SDK (moving to @microsoft/copilot-sdk) embeds the Copilot runtime in your portals, bots, and services; use --headless --port for backend servers.";
    } else {
      if (g === "sandbox") commands.push("/sandbox enable session  # Run shell commands under the sandbox policy");
      if (g === "mcp") commands.push("/mcp                  # Verify GitHub MCP + custom servers & /skills are active");
      if (g === "fusion") commands.push("/model                # Select Copilot Fusion (Standard/High/Max · 30% off on paid plans thru Dec 31)");
      if (g === "context") commands.push("/model                # Copilot Fusion: 30% off on paid plans through Dec 31");

      if (m === "explore") {
        headline = "Deep Codebase & Web Research Playbook";
        commands.push(
          '/research "Map the architecture, key entrypoints, and external API contracts"',
          '/plan "Document findings and propose safe modernization steps"'
        );
      } else if (m === "critique") {
        headline = "Cross-Model PR & Diff Critique Playbook";
        commands.push(
          "/diff                 # Review changes in the current directory",
          "/review               # Run structured Copilot code review on current branch",
          '/rubber-duck "Critique edge cases, race conditions, and test gaps using a different model family"'
        );
      } else {
        commands.push(
          '/research "Trace existing patterns, dependencies, and edge cases for this feature"',
          '/plan "Break implementation into independent testable workstreams"'
        );
      }

      if (sc === "fleet") {
        commands.push(
          '/fleet "Implement backend, frontend, and test tasks in parallel sub-agents"',
          "/tasks                # Monitor background sub-agents without polluting main chat"
        );
      } else if (sc === "cloud") {
        headline = "Local-to-Cloud Async Delegation Playbook";
        commands.push(
          '/delegate "Finish implementation and run the test suite"   # Copilot cloud agent opens a draft PR'
        );
        tip = "Once /delegate hands off to Copilot cloud agent, you can close your laptop—track progress anytime in Mission Control.";
      } else if (sc === "remote") {
        commands.push(
          "/remote on            # Steer this running session from web or mobile (enable in /environments)"
        );
      }

      if (g === "sandbox") {
        commands.push("/permissions assisted # Auto-approve low-risk actions; prompts for the rest");
      }
      commands.push("/context              # Inspect live token breakdown across system, tools, and history");
    }

    return { headline, launch, commands, tip };
  }

  let dlg = null;
  let sfx = null;
  let stepIdx = 0;
  const picks = {};

  function injectStyles() {
    if (document.getElementById("cli-wiz-css")) return;
    const st = document.createElement("style");
    st.id = "cli-wiz-css";
    st.textContent = `
      dialog.cli-wiz {
        border: 1px solid rgba(63, 185, 80, 0.42);
        border-radius: 20px;
        background: radial-gradient(120% 120% at 15% 0%, rgba(35, 134, 54, 0.18), rgba(10, 14, 20, 0.97) 58%);
        color: #e6edf3;
        width: min(880px, 92vw);
        max-height: 88vh;
        padding: 0;
        box-shadow: 0 32px 90px rgba(0, 0, 0, 0.78), 0 0 0 1px rgba(255, 255, 255, 0.06) inset;
        font-family: "Mona Sans", -apple-system, BlinkMacSystemFont, sans-serif;
        overflow: hidden;
      }
      dialog.cli-wiz::backdrop {
        background: rgba(3, 6, 11, 0.78);
        backdrop-filter: blur(8px);
      }
      .cw-wrap {
        display: flex;
        flex-direction: column;
        max-height: 88vh;
      }
      .cw-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 18px 26px;
        border-bottom: 1px solid rgba(255, 255, 255, 0.09);
        background: rgba(13, 17, 23, 0.72);
      }
      .cw-brand {
        display: flex;
        align-items: center;
        gap: 12px;
        font-family: "Monaspace Neon", monospace;
        font-size: 13px;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: #56d364;
      }
      .cw-dots {
        display: flex;
        gap: 8px;
        align-items: center;
      }
      .cw-dot {
        width: 26px;
        height: 6px;
        border-radius: 99px;
        background: rgba(255, 255, 255, 0.14);
        transition: background 0.2s, transform 0.2s;
      }
      .cw-dot.on {
        background: linear-gradient(90deg, #3fb950, #58a6ff);
      }
      .cw-close {
        background: rgba(255, 255, 255, 0.06);
        border: 1px solid rgba(255, 255, 255, 0.14);
        color: #c9d1d9;
        border-radius: 8px;
        padding: 6px 12px;
        font-family: "Monaspace Neon", monospace;
        font-size: 12px;
        cursor: pointer;
      }
      .cw-close:hover { background: rgba(255, 255, 255, 0.12); color: #fff; }
      .cw-body {
        padding: 26px 28px 28px;
        overflow-y: auto;
      }
      .cw-kicker {
        font-family: "Monaspace Neon", monospace;
        font-size: 12px;
        letter-spacing: 0.12em;
        text-transform: uppercase;
        color: #58a6ff;
        margin-bottom: 8px;
      }
      .cw-q {
        font-size: 26px;
        font-weight: 760;
        letter-spacing: -0.02em;
        margin: 0 0 20px;
        color: #f0f6fc;
      }
      .cw-list {
        display: grid;
        gap: 11px;
      }
      .cw-opt {
        display: grid;
        grid-template-columns: 34px 1fr auto;
        align-items: center;
        gap: 14px;
        text-align: left;
        padding: 14px 18px;
        border-radius: 13px;
        border: 1px solid rgba(255, 255, 255, 0.1);
        background: rgba(22, 27, 34, 0.78);
        color: #e6edf3;
        cursor: pointer;
        transition: border-color 0.15s, background 0.15s, transform 0.12s;
      }
      .cw-opt:hover, .cw-opt:focus-visible {
        border-color: #3fb950;
        background: rgba(35, 134, 54, 0.16);
        transform: translateX(3px);
        outline: none;
      }
      .cw-num {
        width: 30px;
        height: 30px;
        border-radius: 8px;
        display: grid;
        place-items: center;
        font-family: "Monaspace Neon", monospace;
        font-size: 13px;
        font-weight: 700;
        background: rgba(63, 185, 80, 0.16);
        color: #56d364;
        border: 1px solid rgba(63, 185, 80, 0.36);
      }
      .cw-ot {
        font-size: 16px;
        font-weight: 680;
        color: #f0f6fc;
        margin-bottom: 3px;
      }
      .cw-os {
        font-size: 13.5px;
        color: #8b949e;
        line-height: 1.35;
      }
      .cw-badge {
        font-family: "Monaspace Neon", monospace;
        font-size: 11.5px;
        padding: 4px 10px;
        border-radius: 99px;
        background: rgba(88, 166, 255, 0.13);
        color: #79c0ff;
        border: 1px solid rgba(88, 166, 255, 0.3);
        white-space: nowrap;
      }
      .cw-term {
        background: #090d13;
        border: 1px solid rgba(86, 211, 100, 0.36);
        border-radius: 14px;
        padding: 18px 20px;
        font-family: "Monaspace Neon", monospace;
        font-size: 13.5px;
        line-height: 1.65;
        color: #e6edf3;
        overflow-x: auto;
        margin-bottom: 16px;
      }
      .cw-term .ln-launch { color: #56d364; font-weight: 700; margin-bottom: 8px; }
      .cw-term .ln-cmd { color: #79c0ff; }
      .cw-term .ln-cmt { color: #8b949e; }
      .cw-tip {
        padding: 13px 16px;
        border-radius: 11px;
        background: rgba(163, 113, 247, 0.12);
        border: 1px solid rgba(163, 113, 247, 0.32);
        color: #d2a8ff;
        font-size: 13.5px;
        line-height: 1.45;
        margin-bottom: 18px;
      }
      .cw-actions {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 12px;
      }
      .cw-btn {
        padding: 10px 18px;
        border-radius: 10px;
        border: 1px solid rgba(255, 255, 255, 0.16);
        background: rgba(255, 255, 255, 0.07);
        color: #f0f6fc;
        font-size: 13.5px;
        font-weight: 650;
        cursor: pointer;
      }
      .cw-btn.pri {
        background: linear-gradient(135deg, #238636, #2ea043);
        border-color: #3fb950;
        color: #fff;
      }
      .cw-btn:hover { filter: brightness(1.1); }
    `;
    document.head.append(st);
  }

  function render() {
    if (!dlg) return;
    const body = dlg.querySelector(".cw-body");
    const dots = dlg.querySelectorAll(".cw-dot");
    dots.forEach((d, i) => d.classList.toggle("on", i <= stepIdx));

    if (stepIdx < STEPS.length) {
      const st = STEPS[stepIdx];
      body.innerHTML = `
        <div class="cw-kicker">${st.kicker}</div>
        <h3 class="cw-q">${st.prompt}</h3>
        <div class="cw-list">
          ${st.choices
            .map(
              (c, i) => `
            <button type="button" class="cw-opt" data-choice="${c.key}">
              <span class="cw-num">${i + 1}</span>
              <span>
                <div class="cw-ot">${c.title}</div>
                <div class="cw-os">${c.sub}</div>
              </span>
              <span class="cw-badge">${c.badge}</span>
            </button>
          `
            )
            .join("")}
        </div>
        ${
          stepIdx > 0
            ? `<div class="cw-actions" style="margin-top:16px"><button type="button" class="cw-btn" data-back="1">← Back</button><span style="font-size:12px;color:#8b949e;font-family:'Monaspace Neon',monospace">Press 1–${st.choices.length} or click</span></div>`
            : `<div style="margin-top:14px;text-align:right;font-size:12px;color:#8b949e;font-family:'Monaspace Neon',monospace">Press 1–${st.choices.length} to choose · Esc to close</div>`
        }
      `;
      body.querySelectorAll("[data-choice]").forEach(btn => {
        btn.addEventListener("click", () => {
          picks[st.id] = btn.dataset.choice;
          stepIdx++;
          sfx?.step?.(1);
          render();
        });
      });
      body.querySelector("[data-back]")?.addEventListener("click", () => {
        stepIdx = Math.max(0, stepIdx - 1);
        sfx?.step?.(-1);
        render();
      });
    } else {
      const pb = buildPlaybook(picks);
      const rawText = [pb.launch, ...pb.commands].join("\n");
      const formatted = pb.commands
        .map(line => {
          const idx = line.indexOf("#");
          if (line.startsWith("#") || line.startsWith("//")) return `<div class="ln-cmt">${line}</div>`;
          if (idx > 0) {
            return `<div><span class="ln-cmd">${line.slice(0, idx)}</span><span class="ln-cmt">${line.slice(idx)}</span></div>`;
          }
          return `<div class="ln-cmd">${line}</div>`;
        })
        .join("");

      body.innerHTML = `
        <div class="cw-kicker">Ready to Run · Customized CLI Playbook</div>
        <h3 class="cw-q">${pb.headline}</h3>
        <div class="cw-term">
          <div class="ln-launch">${pb.launch}</div>
          ${formatted}
        </div>
        <div class="cw-tip"><strong>Talkthrough Pro-Tip:</strong> ${pb.tip}</div>
        <div class="cw-actions">
          <button type="button" class="cw-btn" data-restart="1">↺ Build another workflow</button>
          <button type="button" class="cw-btn pri" data-copy="1">Copy CLI commands</button>
        </div>
      `;
      body.querySelector("[data-restart]")?.addEventListener("click", () => {
        stepIdx = 0;
        sfx?.step?.(-1);
        render();
      });
      const copyBtn = body.querySelector("[data-copy]");
      copyBtn?.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(rawText);
          copyBtn.textContent = "✓ Copied to clipboard!";
          sfx?.step?.(1);
          setTimeout(() => {
            if (copyBtn.isConnected) copyBtn.textContent = "Copy CLI commands";
          }, 1800);
        } catch {
          copyBtn.textContent = "Select text above to copy";
        }
      });
    }
  }

  function ensureDialog() {
    if (dlg) return dlg;
    injectStyles();
    dlg = document.createElement("dialog");
    dlg.className = "cli-wiz";
    dlg.setAttribute("aria-label", "Copilot CLI Workflow Wizard");
    dlg.innerHTML = `
      <div class="cw-wrap">
        <div class="cw-top">
          <div class="cw-brand"><span>❯_</span> Copilot CLI Workflow Builder</div>
          <div class="cw-dots">
            <span class="cw-dot"></span>
            <span class="cw-dot"></span>
            <span class="cw-dot"></span>
            <span class="cw-dot"></span>
          </div>
          <button type="button" class="cw-close">Esc</button>
        </div>
        <div class="cw-body"></div>
      </div>
    `;
    dlg.querySelector(".cw-close").addEventListener("click", () => close());
    dlg.addEventListener("click", e => {
      if (e.target === dlg) close();
    });
    dlg.addEventListener("keydown", e => {
      if (stepIdx < STEPS.length && /^[1-5]$/.test(e.key)) {
        const idx = Number(e.key) - 1;
        const st = STEPS[stepIdx];
        if (st.choices[idx]) {
          e.preventDefault();
          picks[st.id] = st.choices[idx].key;
          stepIdx++;
          sfx?.step?.(1);
          render();
        }
      } else if (e.key === "Backspace" && stepIdx > 0 && stepIdx < STEPS.length) {
        e.preventDefault();
        stepIdx--;
        sfx?.step?.(-1);
        render();
      }
    });
    document.body.append(dlg);
    return dlg;
  }

  function open(opts = {}) {
    sfx = opts.sound || null;
    const d = ensureDialog();
    stepIdx = 0;
    render();
    if (!d.open) d.showModal();
    sfx?.step?.(1);
  }

  function close() {
    if (dlg?.open) dlg.close();
  }

  window.CopilotCliWizard = {
    title: "CLI workflow wizard",
    isOpen: () => !!dlg?.open,
    open,
    close
  };
})();
