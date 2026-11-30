// App chapter of the EUI deck. Return slides to the host's single runtime.
window.createCopilotAppSlides = () => {
  const definitions = [
    {
      id: "github-copilot-app",
      notes: "Say: The GitHub Copilot app is a desktop home for directing agents. You set the goal, steer the work and decide what ships.\nTransition: Let's see what makes this different from a single chat."
    },
    {
      id: "what-is-the-copilot-app",
      notes: "Say: Bring issues, agent sessions, changes and pull requests together in one app. Several sessions can work in parallel.\nExplain: Worktree sessions have separate branches and directories. A worktree separates work; it is not a security sandbox.\nContext: GitHub issues and pull requests are native. Azure DevOps is available through its integration.\nTransition: Move straight into the live demo after stepping through all four pillars."
    }
  ];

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

  return definitions.map(definition => {
    const el = document.getElementById(`slide-${definition.id}`).content.firstElementChild.cloneNode(true);
    el.classList.add("app-slide");
    return { ...definition, group: "app", el, ...addSteps(el) };
  });
};
