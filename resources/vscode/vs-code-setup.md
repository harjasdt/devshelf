# 🚀 Complete Developer Environment Setup Guide

A step-by-step guide to installing and configuring **Python**, **Visual Studio Code**, **Git Bash**, and **GitHub CLI (`gh`)** to authenticate and push code to your GitHub repositories effortlessly.

---

## 📋 Table of Contents
1. [Step 1: Install & Set Up Python](#step-1-install--set-up-python)
2. [Step 2: Install & Set Up Visual Studio Code (VS Code)](#step-2-install--set-up-visual-studio-code-vs-code)
3. [Step 3: Install & Set Up Git & Git Bash](#step-3-install--set-up-git--git-bash)
4. [Step 4: Create, Commit, and Push Your First Repository](#step-4-create-commit-and-push-your-first-repository)
5. [💡 Troubleshooting & Useful Commands](#-troubleshooting--useful-commands)

---

## 🐍 Step 1: Install & Set Up Python

### 1. Download Python
* Visit the official website: [python.org/downloads](https://www.python.org/downloads/)
* Download the latest stable release for Windows.

### 2. Run the Installer (**CRITICAL STEP**)
* Double-click the downloaded `.exe` file.
* ⚠️ **CHECK THE BOX:** **"Add python.exe to PATH"** (at the bottom of the installer window).
* Click **Install Now**.

### 3. Verify Installation
Open Terminal / Command Prompt / Git Bash and run:
```bash
python --version
# or
python3 --version

pip --version
```
> You should see output showing the installed Python and Pip version numbers.

---

## 💻 Step 2: Install & Set Up Visual Studio Code (VS Code)

### 1. Download VS Code
* Visit [code.visualstudio.com](https://code.visualstudio.com/)
* Download and run the installer for Windows.

### 2. Standard Installation Options
* Follow the installer prompt.
* Recommended checkmarks:
  - ✅ **Add "Open with Code" action to Windows Explorer file context menu**
  - ✅ **Add "Open with Code" action to Windows Explorer directory context menu**
  - ✅ **Add to PATH**


## ⚙️ Step 3: Configure Git Bash inside VS Code

Make Git Bash your default integrated terminal inside VS Code:

1. Open **VS Code**.
2. Open the Terminal panel: Press `Ctrl + ` ` (backtick) or go to menu **Terminal ➔ New Terminal**.
3. Click the dropdown arrow `+ ⌄` next to the `+` button in the terminal panel top-right corner.
4. Click **Select Default Profile**.
5. Select **Git Bash** from the list.
6. Close existing terminal instances and open a new terminal (`Ctrl + Shift + ` `) — it will now default to **Git Bash**.

---

## Step 4: Create, Commit, and Push Your First Repository

### Method A: Initialize a New Local Repo and Push to GitHub

```bash
# 1. Navigate to your project folder (or create one)
mkdir my-python-project
cd my-python-project

# 2. Initialize local Git repository
git init

# 3. Create a sample Python file
echo "print('Hello, GitHub!')" > main.py

# 4. Create a .gitignore file
echo "__pycache__/\n*.pyc\n.venv/" > .gitignore

# 5. Stage and Commit your files
git add .
git commit -m "Initial commit"

# 6. Create a remote GitHub repo using GitHub CLI and push directly
gh repo create my-python-project --public --source=. --remote=origin --push
```

---

### Method B: Connecting Existing Repo / Manual Push

If you already created a repository on [github.com](https://github.com):

```bash
# Navigate to project folder
cd /path/to/your/project

# Initialize Git
git init

# Add files & commit
git add .
git commit -m "Initial commit"

# Rename default branch to main
git branch -M main

# Add remote URL (replace username and repo-name)
git remote add origin [https://github.com/USERNAME/REPO-NAME.git](https://github.com/USERNAME/REPO-NAME.git)

# Push code to GitHub
git push -u origin main
```

---

## 💡 Troubleshooting & Useful Commands

| Issue / Action | Command / Solution |
| :--- | :--- |
| **Check GitHub Authentication Status** | `gh auth status` |
| **Check Git Status** | `git status` |
| **View Git Commit Logs** | `git log --oneline` |
| **Python command not found** | Re-run Python installer and check **"Add python.exe to PATH"**. |
| **`gh` command not recognized** | Restart terminal/VS Code or manually add `C:\Program Files\GitHub CLI\` to environment PATH. |
| **Credential prompt loops on push** | Run `gh auth setup-git` again. |
| **Create Virtual Environment** | `python -m venv venv` then activate with `source venv/Scripts/activate` (Git Bash). |

---

✨ *Happy Coding!*