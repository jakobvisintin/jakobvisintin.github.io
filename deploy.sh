#!/usr/bin/env bash
set -e

CUSTOM_DOMAIN="jakobphoto.com"
REPO_NAME="photography-portfolio"

echo "1/6 Configuring Next.js static export..."
cat << 'NEXTEOF' > next.config.ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
NEXTEOF

echo "2/6 Adding CNAME and .nojekyll..."
mkdir -p public
echo "$CUSTOM_DOMAIN" > public/CNAME
touch public/.nojekyll

echo "3/6 Testing local static build..."
npm run build

echo "4/6 Creating GitHub Actions deployment workflow..."
mkdir -p .github/workflows
cat << 'YMLEOF' > .github/workflows/deploy.yml
name: Deploy Next.js site to GitHub Pages

on:
  push:
    branches: ["main"]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: "pages"
  cancel-in-progress: false

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4
      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: "20"
          cache: "npm"
      - name: Install dependencies
        run: npm ci
      - name: Build static site
        run: npm run build
      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: ./out

  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
YMLEOF

echo "5/6 Initializing Git and pushing to GitHub..."
if [ ! -d .git ]; then
  git init -b main
fi

cat << 'GITEOF' > .gitignore
node_modules/
.next/
out/
.DS_Store
*.tsbuildinfo
.env*.local
GITEOF

git add .
git commit -m "Deploy photography portfolio" || echo "Nothing new to commit"

GH_USER=$(gh api user -q .login)
if ! gh repo view "$GH_USER/$REPO_NAME" >/dev/null 2>&1; then
  gh repo create "$REPO_NAME" --public --source=. --remote=origin --push
else
  git remote add origin "https://github.com/$GH_USER/$REPO_NAME.git" 2>/dev/null || true
  git push -u origin main
fi

echo "6/6 Enabling GitHub Pages with GitHub Actions..."
gh api -X POST "repos/$GH_USER/$REPO_NAME/pages" -f build_type=workflow 2>/dev/null || \
gh api -X PUT "repos/$GH_USER/$REPO_NAME/pages" -f build_type=workflow

echo ""
echo "Done! Watch the live build here: https://github.com/$GH_USER/$REPO_NAME/actions"
echo "Once green, your site will be live at: https://$CUSTOM_DOMAIN"
