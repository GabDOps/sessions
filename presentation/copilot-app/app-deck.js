// App chapter of the EUI deck. Return slides to the host's single runtime.
window.createCopilotAppSlides = () => {
  const definitions = [
    {
      id: "github-copilot-app",
      notes: "Say: The GitHub Copilot app is a desktop home for directing agents. You set the goal, steer the work and decide what ships.\nTransition: Let's see what makes this different from a single chat."
    },
    {
      id: "what-is-the-copilot-app",
      notes: "Say: Bring issues, agent sessions, changes and pull requests together in one app. Several sessions can work in parallel.\nExplain: Worktree sessions have separate branches and directories. A worktree separates work; it is not a security sandbox.\nContext: GitHub issues and pull requests are native. Azure DevOps is available through its integration."
    },
    {
      id: "many-workstreams",
      notes: "Say: Start separate sessions for terms, cart and security hardening. Each worktree session has its own branch and directory, so the agents do not edit the same checkout.\nCaution: Separate worktrees do not prevent merge conflicts. We still inspect and integrate each change."
    },
    {
      id: "issue-to-merge",
      notes: "Say: Start with an issue and clear acceptance criteria. Choose a mode, inspect the diff, open a pull request and review checks and feedback.\nRemember: The agent can help with the work, but people remain accountable for the final review and merge decision."
    },
    {
      id: "choose-your-mode",
      notes: "Say: Interactive is a back-and-forth. Plan proposes an approach for approval. Autopilot gives the agent more autonomy on a clear task.\nCaution: Mode, tool permissions, sandbox configuration and enterprise policies are separate controls."
    },
    {
      id: "extend-and-automate",
      notes: "Say: MCP connects approved tools and services; skills provide reusable task guidance. Automations run saved tasks on demand or on a schedule.\nAdd: Projects can coordinate a goal across repositories or non-code work. Availability and access depend on settings and policy."
    },
    {
      id: "get-started",
      notes: "Say: Download the GitHub Copilot app, sign in, connect a repository or folder, and start a session. This is the GitHub Copilot app, not the separate Microsoft Copilot app.\nCheck: Business and Enterprise users need the app enabled by their organization."
    },
    {
      id: "live-demo",
      notes: "Transition: Let's move to OctoCAT Supply. Start with the issue, launch separate sessions, and show how you return to review the resulting changes and pull requests.\nCaution: Use the prepared demo and do not merge demonstration changes."
    }
  ];

  function addSteps(el) {
    const container = el.querySelector("[data-steps]");
    if (!container) return {};

    const buttons = [...container.querySelectorAll("[data-step]")];
    const details = [...container.querySelectorAll("[data-step-detail]")];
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
    }

    buttons.forEach((button, i) => button.addEventListener("click", () => show(i)));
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

  return definitions.map(definition => {
    const el = document.getElementById(`slide-${definition.id}`).content.firstElementChild.cloneNode(true);
    el.classList.add("app-slide");
    return { ...definition, group: "app", el, ...addSteps(el) };
  });
};
