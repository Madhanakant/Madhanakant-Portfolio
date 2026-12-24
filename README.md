# Madhanakant K.K. — Interactive Developer Portfolio

A personal developer portfolio built with React and TypeScript. It presents my profile, technical skills, projects, experience and contact information through a responsive interface with motion effects and an interactive 3D visual experience.

## Highlights
- Responsive personal portfolio
- Animated navigation, page transitions and loading experience
- Interactive cursor and spotlight effects
- 3D background experience using Three.js and React Three Fiber
- Hero, About, Skills, Projects, Experience and Contact sections
- Reduced-motion support through Framer Motion configuration
- Modular React components and reusable data files

## Technology
- React 19
- TypeScript
- Vite
- Three.js
- React Three Fiber and Drei
- Framer Motion
- Tailwind CSS (Vite integration)
- Lucide React

## Prerequisites
- Node.js compatible with Vite 8 (Node.js 20.19+ or 22.12+)
- npm

## Run Locally
```bash
git clone https://github.com/Madhanakant/Madhanakant-Portfolio.git
cd Madhanakant-Portfolio
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

## Production Build
```bash
npm run build
npm run preview
```

The production output is generated in the `dist/` directory.

## Project Structure
```text
Madhanakant-Portfolio/
├── public/
├── src/
│   ├── components/
│   ├── data/
│   ├── hooks/
│   ├── sections/
│   ├── three/
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── package.json
├── vite.config.ts
└── README.md
```

## Customisation
The main profile, skills and project content is organised under `src/data/`. Update those data files and the relevant section components to personalise the portfolio. Configure any contact-form endpoint using the environment variable expected by the Contact section, if enabled.

Do not commit API keys, private tokens or other secrets.

## Deployment
This is a Vite application and can be deployed to Vercel, Netlify or another static hosting provider.

Typical settings:
- Build command: `npm run build`
- Output directory: `dist`

---
Designed and developed by **Madhanakant K.K.**
