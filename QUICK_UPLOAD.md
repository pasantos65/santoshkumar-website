# Quick GitHub Upload Guide

## ⚡ Quick Steps

### 1. Set Git Configuration (One-time setup)
Open PowerShell and run:
```powershell
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

### 2. Create GitHub Repository
1. Go to https://github.com/new
2. Repository name: `santoshkumar-website`
3. Choose Public or Private
4. **DO NOT** check any boxes (README, .gitignore, license)
5. Click **"Create repository"**

### 3. Upload Your Code
After creating the repository, copy the commands GitHub shows you, OR use these (replace YOUR_USERNAME):

```powershell
cd "F:\Backup 2018.11.17.01\Class Recording\2025.11.15.01 CursorAI\2025.11.26.02 SANTOSHKUMAR WebSite"

git config user.name "Your Name"
git config user.email "your.email@example.com"

git add .
git commit -m "Initial commit: Santosh Kumar website with responsive Flexbox Slider"

git remote add origin https://github.com/YOUR_USERNAME/santoshkumar-website.git
git branch -M main
git push -u origin main
```

**Note**: Replace `YOUR_USERNAME` with your actual GitHub username.

### 4. Enable GitHub Pages (To Host Your Website)
1. Go to your repository on GitHub
2. Settings → Pages
3. Source: Select "main" branch
4. Save
5. Your site will be live in 1-2 minutes at: `https://YOUR_USERNAME.github.io/santoshkumar-website/`

---

## 🔐 Authentication
If you're asked for credentials:
- **Username**: Your GitHub username
- **Password**: Use a Personal Access Token (not your GitHub password)
  - Create one at: https://github.com/settings/tokens
  - Select "repo" scope

---

## ✅ What's Already Done
- ✅ Git repository initialized
- ✅ All files are ready to commit
- ✅ .gitignore file created
- ✅ README.md created

You just need to:
1. Configure Git (name/email)
2. Create GitHub repository
3. Push the code

