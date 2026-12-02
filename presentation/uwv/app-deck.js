// Template-backed chapters of the UWV deck: Agent mode in the IDE and the Copilot app.
// Each returns slides to the host's single runtime.
(() => {
  function addSteps(el) {
    const container = el.querySelector("[data-steps]");
    if (!container) return {};

    const buttons = [...container.querySelectorAll("[data-step]")];
    const details = [...container.querySelectorAll("[data-step-detail]")];
    const scenes = [...container.querySelectorAll("[data-step-scene]")];
    const stepBadge = container.querySelector("[data-step-badge]");
    let current = 0;

    function show(index) {
      current = index;
      buttons.forEach((button, i) => {
        button.classList.toggle("is-current", i === current);
        button.setAttribute("aria-pressed", String(i === current));
      });
      details.forEach(detail => {
        detail.hidden = Number(detail.dataset.stepDetail) !== current;
      });
      scenes.forEach(scene => {
        const active = Number(scene.dataset.stepScene) === current;
        scene.hidden = !active;
        scene.classList.toggle("is-active", active);
      });
      if (stepBadge) {
        stepBadge.textContent = `0${current + 1} / 0${buttons.length}`;
      }
    }

    buttons.forEach((button, i) => button.addEventListener("click", () => show(i)));

    // Allow clicking mini session rows inside Scene 02 to inspect focus state
    container.querySelectorAll(".app-session-row").forEach(row => {
      row.addEventListener("click", () => {
        container.querySelectorAll(".app-session-row").forEach(r => r.classList.remove("is-focused"));
        row.classList.add("is-focused");
      });
    });

    show(0);
    return {
      enter(direction) {
        show(direction < 0 ? buttons.length - 1 : 0);
      },
      onNext() {
        if (current >= buttons.length - 1) return false;
        show(current + 1);
        return true;
      },
      onPrev() {
        if (current <= 0) return false;
        show(current - 1);
        return true;
      }
    };
  }

  function fromTemplates(definitions, group) {
    return definitions.map(definition => {
      const el = document.getElementById(`slide-${definition.id}`).content.firstElementChild.cloneNode(true);
      el.classList.add("app-slide");
      return { ...definition, group, el, ...addSteps(el) };
    });
  }

  const ideDefinitions = [
    {
      id: "agent-mode-in-the-ide",
      notes: [
        "Say: Most developers meet agents first in the editor. Agent mode turns Copilot Chat from answering questions into doing the task: you give it a goal, it finds the code, makes the changes and checks its own work.",
        "Step 01: The agent loop is understand, act, validate. Point at the chat input: Session Target (Copilot), Agent, model (Auto) and the permission level.",
        "Step 02: Multi-file edits, terminal commands, builds and tests. When a test fails it reads the output, fixes the code and runs it again.",
        "Step 03: Context with #codebase, #file and #fetch, repo instructions, MCP servers for GitHub and your own approved tools, plus skills and custom agents.",
        "Step 04: You stay in control. Approve tool calls (Allow Once, In this Session, Skip), review diffs with Keep or Undo, and restore checkpoints. Manual permissions is the default and your organization can restrict the levels.",
        "Transition: Now the workflow that ties these together."
      ].join("\n")
    },
    {
      id: "agentic-workflow-in-the-ide",
      notes: [
        "Say: The agentic workflow we will run in the CLI works in the editor too: plan, implement, review, ship.",
        "Plan: The Plan agent (/plan) researches the repo, asks clarifying questions and writes a plan you review. Approving the plan is separate from approving tool actions.",
        "Implement: The Agent works through the plan. You can steer, queue a follow-up or stop it mid-run; Autopilot keeps it going on longer runs.",
        "Review: Diffs with Keep or Undo, checkpoints, and Copilot code review in the IDE.",
        "Ship: Commit and open a PR. VS Code, Copilot CLI and the Copilot app share one Copilot runtime, so you can pick the work up anywhere.",
        "IDEs: Agent mode is in VS Code, Visual Studio, JetBrains IDEs, Eclipse and Xcode. Depth varies, for example checkpoints are not in Eclipse yet and custom agents are in preview in JetBrains and Xcode. Point to the feature matrix link.",
        "Transition: Now let's take the same harness into the terminal with Copilot CLI."
      ].join("\n")
    }
  ];

  const appDefinitions = [
    {
      id: "github-copilot-app",
      notes: "Say: The GitHub Copilot app is a desktop home for directing agents. You set the goal, steer the work and decide what ships.\nTransition: Let's see what makes this different from a single chat."
    },
    {
      id: "what-is-the-copilot-app",
      notes: "Say: Bring issues, agent sessions, changes and pull requests together in one app. Several sessions can work in parallel.\nExplain: Worktree sessions have separate branches and directories. A worktree separates work; it is not a security sandbox.\nContext: GitHub issues and pull requests are native. Azure DevOps is available through its integration.\nTransition: Move straight into the live demo after stepping through all four pillars."
    }
  ];

  window.createAgentModeSlides = () => fromTemplates(ideDefinitions, "ide");
  window.createCopilotAppSlides = () => fromTemplates(appDefinitions, "app");
})();
