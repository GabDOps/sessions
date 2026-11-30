// Two-speaker roll-up closed-caption scripts (Kiosk K + Captions C + Voice V) for GitHub Copilot CLI Cracktro.
window.CracktroCaptions = {
  scripts: {
    "github-copilot-cli": [
      "Welcome to Building effective AI workflows with GitHub Copilot, an EUI session with Gabriela Dobrescu and Come Redon.",
      "We'll start with GitHub data residency, then walk through Copilot CLI and parallel sessions in the Copilot app."
    ],
    "github-data-residency": [
      "First up: GitHub Enterprise Cloud with Data Residency—a dedicated ghe.com tenant on Azure Availability Zones inside the EU Data Boundary, with clear in-region storage for code, PRs, Issues, Actions logs, and direct identifiers.",
      "For Copilot, restricted telemetry stays at rest in-region while usage metrics stay out-of-region, and in-region inference is governed by the separate Copilot data residency policy. When ready, GitHub Enterprise Importer migrates repos and PR history at roughly seventy seconds per repo."
    ],
    "meet-copilot-cli": [
      "Part one: Meet Copilot CLI. Why bring a full multi-agent harness into the terminal?",
      "Developers wanted the speed and scriptability of the shell, without giving up deep planning, research, and workspace context."
    ],
    "what-is-the-copilot-cli": [
      "If you have used Copilot Chat in an IDE, forget the idea of a single back-and-forth chat pane. Think of the CLI as a home full of capable agents.",
      "Exactly. Instead of babysitting every edit, you delegate tasks, spin up isolated sub-agents in parallel, and keep your main session clean."
    ],
    "whats-in-the-box": [
      "Out of the box, you get the same Copilot harness that is now the default in VS Code, over twenty frontier models, and Copilot Fusion runtime orchestration—with thirty percent off on paid plans through December thirty-first.",
      "Plus three session modes—Interactive, Plan, and Autopilot—specialized Research and Rubber Duck agents, and native GitHub context."
    ],
    "commands-and-modes": [
      "Part two: Slash commands and execution modes. Everything you configure in an IDE happens at keyboard speed here.",
      "Plus you can run Copilot interactively, headlessly in CI/CD pipelines, or as a JSON-RPC server behind your own apps."
    ],
    "slash-command-cheat-sheet": [
      "Here is your slash command cheat sheet. Plan, review, or summon Rubber Duck for a cross-model critique before you merge.",
      "Then fan out work with slash fleet, hand off with slash delegate, reduce risk with slash sandbox, and watch token usage live with slash context."
    ],
    "many-modes-many-use-cases": [
      "Interactive mode is home base for today's demo, but slash-p headless mode drops Copilot straight into shell scripts and GitHub Actions YAML.",
      "And if you are building custom AI tooling, the Copilot SDK embeds the same harness in your own apps, and copilot dash-dash headless serves it over JSON-RPC."
    ],
    "agentic-workflow": [
      "Part three: The end-to-end agentic workflow we will follow in the live demo, plus context and sandbox tips.",
      "Research first, architect a plan second, parallelize locally with sub-agents third, and delegate to the cloud when you close your laptop."
    ],
    "the-agentic-workflow": [
      "Before writing a single line of code, we run slash research across the repo and the web, then slash plan to split the job into crisp tasks.",
      "From there, slash fleet dispatches parallel sub-agents locally, or slash delegate hands off to Copilot cloud agent, which opens a draft PR for your review."
    ],
    "context-and-sandboxes": [
      "We got tons of questions earlier about context windows and tokens. Delegating to sub-agents keeps noisy file reads out of your main session.",
      "Pair slash context with Copilot Fusion for thirty percent off on paid plans through December thirty-first, and run in local or cloud sandboxes to reduce risk as you move fast."
    ],
    "lets-jump-into-the-demo": [
      "That is the mental model: research, plan, parallelize with sub-agents, and delegate cleanly.",
      "Let's jump straight into the terminal and see the GitHub Copilot CLI in action."
    ]
  }
};
