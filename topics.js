// DevShelf topics data.
//
// To add a new resource card to the Topics section, add a new object to
// this array. No HTML editing needed — index.html reads this file and
// renders one card per entry, numbered in order.
//
// Fields:
//   title    - card heading
//   tagline  - short one-line hook shown under the title
//   agenda   - what the resource covers (plain text)
//   goal     - what the learner should walk away with
//   link     - URL to the resource (e.g. a GitHub folder)
//   linkText - optional; button label (defaults to "View Resources →")

const TOPICS = [
  {
    title: "Demystifying GitHub",
    tagline: "From code on your machine to collaboration.",
    agenda:
      "Git vs GitHub, repositories, commits, branches and pull requests.",
    goal: "Understand the GitHub workflow and start collaborating confidently.",
    link: "https://github.com/YOUR_USERNAME/YOUR_REPO/tree/main/github",
  },
  {
    title: "Getting Started with VS Code",
    tagline: "Set up your environment and start building.",
    agenda:
      "VS Code, Python, Git Bash, extensions, terminal and project navigation.",
    goal: "Set up a productive development environment and confidently navigate a project.",
    link: "https://github.com/YOUR_USERNAME/YOUR_REPO/tree/main/vscode",
  },
  {
    title: "Coming Soon",
    tagline: "More knowledge to explore.",
    agenda: "New topics, guides and practical resources will be added here.",
    goal: "Keep growing the shared DevShelf library.",
    link: "https://github.com/YOUR_USERNAME/YOUR_REPO",
    linkText: "View GitHub →",
  },

  // Add your new resource here, e.g.:
  // {
  //   title: "Intro to Docker",
  //   tagline: "Package it once, run it anywhere.",
  //   agenda: "Images, containers, Dockerfiles and docker-compose basics.",
  //   goal: "Containerize a simple app and run it locally.",
  //   link: "https://github.com/YOUR_USERNAME/YOUR_REPO/tree/main/docker",
  // },
];
