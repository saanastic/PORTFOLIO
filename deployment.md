# Portfolio Deployment Guide

Follow these steps to deploy your portfolio website on GitHub Pages and make it live for the world to see!

## Prerequisites
- A GitHub account (if you don't have one, sign up at [github.com](https://github.com))
- Git installed on your computer
- Your portfolio code ready (HTML, CSS, JS files)

## Step 1: Create a GitHub Repository
1. Go to [GitHub](https://github.com) and log in.
2. Click the "+" icon in the top right and select "New repository".
3. Name your repository (e.g., "portfolio" or "saanvi-portfolio").
4. Make it public (so GitHub Pages can host it).
5. Do NOT initialize with a README, .gitignore, or license (we'll add our own).
6. Click "Create repository".

## Step 2: Initialize Git in Your Local Project
1. Open your terminal/command prompt.
2. Navigate to your portfolio folder: `cd path/to/your/portfolio/folder`
3. Initialize Git: `git init`
4. Add all files: `git add .`
5. Commit the files: `git commit -m "Initial commit"`

## Step 3: Connect to GitHub Repository
1. Copy the repository URL from GitHub (it should look like `https://github.com/yourusername/portfolio.git`).
2. In your terminal, add the remote: `git remote add origin https://github.com/yourusername/portfolio.git`
3. Push your code: `git push -u origin main`

## Step 4: Enable GitHub Pages
1. Go to your repository on GitHub.
2. Click on "Settings" (gear icon).
3. Scroll down to "Pages" in the left sidebar.
4. Under "Source", select "Deploy from a branch".
5. Choose "main" as the branch and "/ (root)" as the folder.
6. Click "Save".

## Step 5: Wait and Access Your Live Site
1. GitHub will take a few minutes to build and deploy your site.
2. Once ready, you'll see a green checkmark and a link like `https://yourusername.github.io/portfolio/`
3. Visit that URL to see your live portfolio!

## Troubleshooting
- If your site doesn't load, check the "Actions" tab in your repository for any build errors.
- Make sure your main HTML file is named `index.html`.
- For custom domains, you can add a `CNAME` file, but GitHub Pages subdomain works great for portfolios.
- If you make changes, commit and push them: `git add . && git commit -m "Update" && git push`

## Additional Tips
- Your portfolio will be live at `https://yourusername.github.io/repository-name/`
- You can update it anytime by pushing new commits.
- Consider adding a custom domain later if desired.

Congratulations! Your portfolio is now live on the internet. Share the link with potential employers or in your professional networks.