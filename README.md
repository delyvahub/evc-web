# Experience Vision Creations (EVC) - Web Codebase

This is the complete, self-contained code clone of **[www.evcng.com](https://www.evcng.com)**.

Originally built in Framer, this site has been audited and reconstructed into a stand-alone web codebase with **100% local assets**, zero external Framer hosting dependencies, clean URLs, and full editability.

---

## 🚀 Quick Start

Run the local development server:

```bash
npm run dev
```

Then open **[http://localhost:3000](http://localhost:3000)** in your browser.

---

## 🔍 Comprehensive Audit & Verification Results

A systematic, zero-guesswork audit was executed comparing this local project directly against the live **[www.evcng.com](https://www.evcng.com)** site.

### 1. Routes & Pages Parity (25/25)
- **100% Coverage**: All 25 live routes verified with HTTP 200 responses across clean URL (`/portfolio`), trailing slash (`/portfolio/`), and file (`/portfolio.html`) paths.
- **Sitemap & Robots**: Clean `public/robots.txt` and `public/sitemap.xml` pointing to your domain rather than Framer Cloudflare workers.

### 2. Assets & Fonts Localized
- **Images**: All 160+ unique photography, logos, SVGs, and dynamic mobile navigation icons are stored locally in `public/images/`.
- **Fonts**: All 283 typography files (including Google Fonts and all 11 Fontshare fonts) have been downloaded into `public/assets/`.
- **0 External Framer Asset Calls**: Every single image, font, and script path has been localized.

### 3. Links & Dialers Fixed
- **Phone Links**: Fixed a template bug in the original Framer site where phone numbers used `tell:+234...` instead of standard `tel:+234...`, restoring one-click mobile calling across all 24 pages.
- **Internal Routing**: 278 internal links audited with `0` broken links.

---

## 📁 Project Structure

```
├── index.html                   # Homepage
├── portfolio.html               # Portfolio page
├── why-us.html                  # Why Us page
├── buy-land.html                # Buy Land page
├── build-projects.html          # Build Projects page
├── investment.html              # Investment page
├── exchange.html                # Exchange page
├── book-inspection.html         # Book Inspection page
├── contact.html                 # Contact Us page
├── evc-blog.html                # Blog page
├── privacy-policy.html          # Privacy Policy
├── 404.html                     # 404 Not Found page
│
├── [Property Pages]             # Individual estate / land projects:
│   ├── broadway-residentials.html
│   ├── eden-crest.html
│   ├── riyadh-golf-city.html
│   ├── riyadh-tech-city.html
│   ├── the-providence.html
│   ├── almond-garden.html
│   ├── the-castle.html
│   ├── afonja-boulevard.html
│   ├── moniya.html
│   ├── alabata.html
│   ├── idera-farm-city.html
│   ├── omu-epe.html
│   └── vision-smart-city.html
│
├── [Route Directories]          # Clean URL directories for static hosting:
│   ├── portfolio/index.html
│   ├── why-us/index.html
│   ├── buy-land/index.html
│   └── ... (matching all 24 routes)
│
├── public/
│   ├── images/                  # All original photography, logos, and SVGs (30+ MB)
│   ├── assets/                  # All custom typography web fonts (DM Sans, Hanken, Darker Grotesque, Fontshare)
│   ├── sites/11tGxjLCtxzr87GgU8XOsz/ # Local interactive modules & animations
│   ├── favicon.ico              # Official EVC Favicon
│   ├── robots.txt               # SEO search engine rules
│   └── sitemap.xml              # XML Sitemap
│
├── server.js                    # Zero-dependency local development server
├── package.json                 # Node package configuration
├── vercel.json                  # 1-click Vercel deployment config
├── netlify.toml                 # 1-click Netlify deployment config
└── tools/                       # Maintenance and asset extraction utilities
```

---

## ✏️ How to Edit in Code

### 1. Editing Text, Headings & Content
Every page is clean, semantic HTML. You can open any file (e.g., `index.html` or `contact.html`) directly in VS Code / your editor and search for the text you want to change:
- **Headings & Titles**: Search for `<h1>`, `<h2>`, or the exact phrase (e.g., `"Creating Homes"`).
- **Paragraphs**: Search for the copy (e.g., `"Envisioning Prosperity"`).
- **Phone Numbers & Emails**: Search for `tel:` or `mailto:` or the phone string to update company contact numbers.

### 2. Changing or Replacing Images
All images are hosted locally inside `public/images/`.
- To swap an image, replace the image file in `public/images/` or change the `src="/images/filename.jpg"` in the HTML file to your new image.
- Both root-relative paths (`/images/your-image.png`) and relative paths are supported.

### 3. Contact Form Submission
The contact form on `/contact` is wired directly to the submission endpoint. If you want to connect a custom backend or service like Formspree, Formspark, or Basin, simply update the form action in `contact.html` or the handler in `public/sites/11tGxjLCtxzr87GgU8XOsz/WYKs8xl5jqh9siHb8LYdh4Vgh4sWd9wFFDujbmvR-8c.xnCi_9EQ.mjs`.

---

## 🚢 Deployment

This codebase is ready for instant deployment to any modern web platform:

### Deploy to Vercel
Run `vercel` in this directory or connect your GitHub repository to Vercel. `vercel.json` is already configured for clean URLs.

### Deploy to Netlify
Run `netlify deploy` or drag-and-drop this folder onto Netlify. `netlify.toml` is pre-configured.

### Deploy to Cloudflare Pages or GitHub Pages
Upload or push this repository directly. Because both root files (`page.html`) and directory files (`page/index.html`) exist, every static host will serve clean URLs out of the box.
