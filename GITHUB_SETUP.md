# GitHub Upload Instructions

## Step 1: Configure Git (if not already done)

If you haven't set up Git with your name and email, run these commands:

```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

Replace with your actual name and GitHub email address.

## Step 2: Create a Repository on GitHub

1. Go to [GitHub.com](https://github.com) and sign in
2. Click the **"+"** icon in the top right corner
3. Select **"New repository"**
4. Fill in the details:
   - **Repository name**: `santoshkumar-website` (or any name you prefer)
   - **Description**: "Official website for Santosh Kumar - Forbes Business Counsellor"
   - **Visibility**: Choose Public (for GitHub Pages) or Private
   - **DO NOT** initialize with README, .gitignore, or license (we already have these)
5. Click **"Create repository"**

## Step 3: Connect Local Repository to GitHub

After creating the repository, GitHub will show you commands. Use these commands in your terminal:

```bash
cd "F:\Backup 2018.11.17.01\Class Recording\2025.11.15.01 CursorAI\2025.11.26.02 SANTOSHKUMAR WebSite"

git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

git branch -M main

git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username and `YOUR_REPO_NAME` with the repository name you created.

## Step 4: Enable GitHub Pages (Optional - for hosting)

1. Go to your repository on GitHub
2. Click on **Settings** (top menu)
3. Scroll down to **Pages** (left sidebar)
4. Under **Source**, select **"main"** branch
5. Click **Save**
6. Your site will be live at: `https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/`

## Alternative: Using GitHub Desktop

If you prefer a GUI:
1. Download [GitHub Desktop](https://desktop.github.com/)
2. Sign in with your GitHub account
3. Click **File > Add Local Repository**
4. Browse to: `F:\Backup 2018.11.17.01\Class Recording\2025.11.15.01 CursorAI\2025.11.26.02 SANTOSHKUMAR WebSite`
5. Click **Publish repository** to upload to GitHub

## Troubleshooting

- **Authentication Issues**: You may need to use a Personal Access Token instead of password
- **Large Files**: Image files are included - if you have issues, consider using Git LFS
- **Branch Name**: If you get errors about branch name, use `git branch -M main` to rename to main

