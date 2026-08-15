# 📚 DevShelf - Contribution Guide

Welcome to **DevShelf**! DevShelf is an open-source, curated collection of developer resources, guides, cheatsheets, tools, and snippets. We welcome contributions from developers of all experience levels!

---

## 📁 Repository Structure

All resources in this repository are strictly stored inside the `resources/` directory.

```text
devshelf/
├── resources/
│   ├── git-cheatsheet.md
└── index.html
└── topics.js
└── README.md
```

The Topics section on the homepage is generated from the `TOPICS` array in
`topics.js` — you never need to edit `index.html` to add a resource card.

---

## 📜 Contribution Rules

1. **Location:** All resource files **must** be placed inside the `resources/` folder (or appropriate subfolders inside `resources/`).
2. **How to Submit:** To add a new resource or update an existing one and add a matching entry to the `TOPICS` array in `topics.js`, create a feature branch and **raise a Pull Request (PR)**.
3. **Naming Convention:** Use lowercase with hyphens for filenames (e.g., `resources/python-async-guide.md`).
4. **Quality:** Ensure all links work, code snippets are tested, and explanations are clear and concise.

---

## 🚀 How to Contribute (Step-by-Step Guide)

Follow these steps to contribute a new resource or update an existing one:

### Step 1: Clone the Repository
Open your terminal (or Git Bash) and run:
```bash
git clone [https://github.com/YOUR-USERNAME/devshelf.git](https://github.com/YOUR-USERNAME/devshelf.git)
cd devshelf
```

### Step 2: Create a New Branch
Create a descriptive branch name for your addition or update:
```bash
git branch add-python-cheatsheet
```

### Step 3: Add or Update Files in `resources/`
Navigate to the `resources/` folder and add your new resource file or modify an existing one.

### Step 4: Add a Resource Card to `topics.js`
Open `topics.js` and add a new object to the `TOPICS` array — this is what
renders the card on the homepage, so you don't need to touch `index.html`:

```js
{
  title: "Intro to Docker",
  tagline: "Package it once, run it anywhere.",
  agenda: "Images, containers, Dockerfiles and docker-compose basics.",
  goal: "Containerize a simple app and run it locally.",
  link: "https://github.com/YOUR_USERNAME/YOUR_REPO/tree/main/docker",
},
```

Field reference:
- `title` — card heading
- `tagline` — short one-line hook shown under the title
- `agenda` — what the resource covers
- `goal` — what the learner should walk away with
- `link` — URL to the resource (e.g. its folder in `resources/`)
- `linkText` — optional; button label (defaults to `"View Resources →"`)

The card's `TOPIC 0N` number is assigned automatically based on its
position in the array — no manual numbering needed.

### Step 5: Stage and Commit Your Changes
```bash
git add .
git commit -m "feat: add Python async quickstart guide to resources"
```

### Step 6: Push Your Branch
```bash
git push -u origin add-python-cheatsheet
```

### Step 7: Open a Pull Request (PR)
1. Go to the main DevShelf repository on GitHub.
2. Click **Compare & pull request** next to your recently pushed branch.
3. Provide a brief description of what resource you added or updated.
4. Click **Create pull request**.

---

## ✅ Pull Request Checklist

Before submitting your PR, make sure:
- [ ] Your file is placed inside the `resources/` folder.
- [ ] Filenames follow `kebab-case` (e.g., `my-new-resource.md`).
- [ ] A matching entry was added to the `TOPICS` array in `topics.js` (not `index.html`).
- [ ] Code snippets and links inside the file are tested and working.
- [ ] PR title clearly states whether it's adding or updating a resource.

---

✨ *Thank you for contributing to DevShelf and helping developers worldwide!*