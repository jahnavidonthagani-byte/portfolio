# Jahnavi Dontagani — Personal Portfolio

A modern, dark-themed personal portfolio website built with React.js.

## ✨ Features

- Smooth scroll navigation with sticky navbar
- Animated hero with typewriter effect
- About, Skills, Experience, Education, Contact sections
- Skill progress bars with animations
- Tabbed experience section
- Contact form (mailto-based)
- Download Resume button
- Mobile responsive
- Dark theme with purple accent palette

## 🚀 Getting Started

### Prerequisites
- Node.js ≥ 16
- npm or yarn

### Install & Run

```bash
npm install
npm start
```

The app runs at `http://localhost:3000`.

### Build for Production

```bash
npm run build
```

## 🌐 Deploy to Vercel

1. Push this folder to a GitHub repository.
2. Go to [vercel.com](https://vercel.com) → **New Project** → import your repo.
3. Vercel auto-detects Create React App. Click **Deploy**.

Or use the Vercel CLI:

```bash
npm i -g vercel
vercel
```

## 📄 Add Your Resume

Place your resume PDF at:
```
public/resume.pdf
```

The "Download Resume" button will serve it automatically.

## 🎨 Customization

- **Colors**: Edit CSS variables in `src/index.css` (`:root` block).
- **Content**: Edit component files in `src/components/`.
- **Fonts**: Swap Google Fonts in `public/index.html`.

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.js / .css
│   ├── Hero.js / .css
│   ├── About.js / .css
│   ├── Skills.js / .css
│   ├── Experience.js / .css
│   ├── Education.js / .css
│   ├── Contact.js / .css
│   └── Footer.js / .css
├── App.js / .css
├── index.js
└── index.css
public/
├── index.html
└── resume.pdf   ← place your resume here
vercel.json
```
