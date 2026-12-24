# Madhanakant K K — Portfolio

React, TypeScript, Vite, Tailwind CSS, Three.js (React Three Fiber, Drei), Framer Motion, Lucide.

## Run locally (Node 22.12 or newer)
    npm install
    npm run dev        # http://localhost:5173
    npm run build      # type-check and production build into dist/
    npm run preview    # serve the production build

## Deploy on Vercel
1. Push this folder to a GitHub repository (your existing `Portfolio` repo works):

       git init
       git add .
       git commit -m "New portfolio"
       git branch -M main
       git remote add origin https://github.com/Madhanakant/Portfolio.git
       git fetch origin
       git push --force-with-lease=main:origin/main -u origin main

   The last command **replaces** the old site's files and history. To keep them, use a new repository instead.
2. On vercel.com: Add New > Project > import the repository > Deploy. Vite is detected automatically.

## Edit your details
- `src/data/profile.ts`: links, email, resume, internship status and dates.
- `src/data/projects.ts`: project text and live demo links (`demo`).
- `src/data/skills.ts`: skills.

## Contact form
By default it opens the visitor's email app. To send from the page, create a form at a service such as
Formspree and set `VITE_FORM_ENDPOINT` to its URL (in `.env.local`, or Vercel > Settings > Environment Variables), then redeploy.

## Structure
    src/components  navigation, cards, cursor, loader
    src/sections    one file per page section
    src/three       3D scene (lazy-loaded) and its SVG fallback
    src/data        all editable content

The 3D scene loads only on screens 1024px and wider with WebGL2 hardware support and motion allowed.
Everyone else gets the SVG version.
