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
    title: "Getting Started with VS Code",
    tagline: "Set up your environment and start building.",
    agenda:
      "VS Code, Python, Git Bash, extensions, terminal and project navigation.",
    goal: "Set up a productive development environment and confidently navigate a project.",
    link: "https://github.com/harjasdt/devshelf/tree/main/resources/vscode",
  },

  {
    title: "Keyboard-Friendly Category Navigation",
    tagline: "Build a small navigation with clear current and focus states.",
    agenda: "HTML navigation landmarks, aria-current, CSS focus and testing steps.",
    goal: "Create a three-page example and identify remaining accessibility checks.",
    link: "https://github.com/harjasdt/devshelf/tree/main/resources/category-navigation",
  },

  // Add your new resource here, e.g.:
  // {
  //   title: "Intro to Docker",
  //   tagline: "Package it once, run it anywhere.",
  //   agenda: "Images, containers, Dockerfiles and docker-compose basics.",
  //   goal: "Containerize a simple app and run it locally.",
  //   link: "https://github.com/harjasdt/devshelf/tree/main/docker",
  // },
];
