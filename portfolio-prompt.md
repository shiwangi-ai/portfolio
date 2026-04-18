# Portfolio Website — Complete Build Instructions

## 🎯 Goal
Build a single-page, fully responsive portfolio website for a full stack developer
named Shiwangi Dubey using Next.js. The site must have a dark/light mode toggle
and follow a Japanese aesthetic throughout.

---

## PART 1 — Design System

### Color Palette

#### Light Mode (default when site first loads)
- Page background: soft pink (#FFF5F8)
- Card background: pure white (#FFFFFF)
- Card border: soft pink (#F4C0D1)
- Section background: alternates between #FFF5F8 and #FFFFFF
- Accent color: deep rose (#993556)
- Tag background: light pink (#FFF0F5), tag text: deep rose (#993556)
- Primary button: deep rose background (#993556), white text
- Outline button: transparent background, soft pink border (#ED93B1),
  deep rose text (#993556)
- Heading text: dark charcoal (#2C2C2A)
- Body text: muted gray (#5F5E5A)

#### Dark Mode (activated by toggle button)
- Page background: near black (#1E1E1E)
- Card background: dark charcoal (#2C2C2A)
- Card border: deep rose (#993556)
- Accent color: light pink (#F4C0D1)
- Tag background: deep rose (#993556), tag text: light pink (#F4C0D1)
- Primary button: deep rose background (#993556), white text
- Outline button: transparent background, light pink border (#ED93B1),
  light pink text (#ED93B1)
- Heading text: light pink (#F4C0D1)
- Body text: muted light gray (#B4B2A9)

### Dark / Light Mode Toggle
- Add a toggle button in the top right corner of the navbar
- Default mode when the site first loads: LIGHT MODE
- The toggle must smoothly switch between light and dark mode
- Use a sun icon for light mode and a moon icon for dark mode
- Save the user's preference in localStorage so it remembers
  their choice when they revisit the site
- All sections, cards, buttons, tags, and text must correctly
  switch colors when the mode changes

### Typography
- Headings: bold, clean sans-serif
- Body text: regular weight, line height 1.7
- Font sizes: h1 = 36px, h2 = 24px, body = 16px

### Overall Aesthetic
- Japanese aesthetic — soft pinks, whites, and reds throughout
- Light mode feels: clean, soft, elegant
- Dark mode feels: bold, modern, dramatic with pink accents
- Smooth scroll between all sections
- Subtle hover animations on buttons and cards — scale up slightly on hover
- No heavy decorations — keep it minimal and elegant

### Card Style
All cards across the portfolio must follow this style:
- Light mode: white background, 0.5px soft pink border (#F4C0D1), border radius 12px
- Dark mode: dark charcoal background (#2C2C2A), 0.5px deep rose border (#993556),
  border radius 12px
- Subtle hover effect: card lifts slightly with a soft pink shadow on hover
- No glassmorphism — clean flat cards that switch cleanly between modes

### Hero Section Layout — Diagonal Cut
- Split the hero diagonally — top-left is soft pink (#F4C0D1),
  bottom-right is white (#FFFFFF) in light mode
- In dark mode — top-left is deep rose (#993556),
  bottom-right is dark charcoal (#2C2C2A)
- Place a circular placeholder avatar with the initial "S" sitting
  on the diagonal line, centered vertically

---

## PART 2 — Website Sections

Build the portfolio with the following sections in this exact order:

### 1. Hero Section
- Diagonal cut layout as described in the design system above
- Circular placeholder avatar with the initial "S" on the diagonal line
- On the right side show:
  - Name: Shiwangi Dubey (large, bold)
  - Title: Full Stack Developer (muted, smaller)
  - Two buttons side by side:
    - GitHub → https://github.com/shiwangi-ai
    - LinkedIn → https://www.linkedin.com/in/shiwangi-dubey-21a0b7250/

### 2. Education Timeline
Display as stacked vertical cards — each entry in its own card:

- Card 1:
  Bachelor of Computer Applications (BCA)
  Punjab Technical University | 2018 – 2021

- Card 2:
  Master of Computer Applications (MCA)
  Punjab Technical University | 2022 – 2024

Each card must show: degree name (bold), university name (muted), year range.

### 3. Career Timeline
Display as stacked vertical cards — each entry in its own card:

- Card 1:
  Frontend Developer Training (6 months)
  JavaScript, TypeScript, ReactJS
  Sourcefuse Technologies | 2024

- Card 2:
  Junior Software Engineer
  Sourcefuse Technologies | 2024 – Present

Each card must show: role name (bold), company name (muted),
tech stack tags if applicable, and year.

### 4. Projects Section
Layout: Full width vertical stacked cards — one card per row.
Content on the left, buttons aligned to the right.

Each card must show:
- Project name (bold, left side)
- Short description (muted, left side, below name)
- Tech stack tags (small pill tags, left side)
- GitHub button (outline style, right side)
- Live Demo button (filled deep rose, right side)

Project 1 — News Web Application
Description: A full stack news aggregator with category filters,
saved articles, and user authentication.
Tech Stack: Next.js, Node.js, PostgreSQL
GitHub: https://github.com/shiwangi-ai/news-web-application
Live: https://news-web-application.vercel.app

Project 2 — Namaste Tokyo Restaurant
Description: A full stack restaurant web app for an Indo-Japanese fusion
restaurant featuring online reservations, menu management,
and an admin dashboard.
Tech Stack: Next.js, Express, MongoDB
GitHub: https://github.com/shiwangi-ai/namaste-tokyo
Live: https://namaste-tokyo.vercel.app

Project 3 — Sticker Library
Description: A full stack sticker browsing platform where users can explore,
upload, and download stickers by category.
Tech Stack: Next.js, Node.js, AWS S3
GitHub: https://github.com/shiwangi-ai/sticker-library
Live: https://sticker-library.vercel.app

Important: Use full width vertical stacked layout so that when descriptions
grow longer in future, the cards expand naturally without breaking the layout.

### 5. Languages Section
Create a dedicated section with two cards side by side:

- Card 1:
  English flag emoji
  English
  Fluent

- Card 2:
  Japanese flag emoji
  Japanese
  JLPT N5 Cleared | Currently targeting JLPT N3

---

## PART 3 — File Structure & Code Rules

### Folder Structure
Follow this exact folder structure.
Do NOT put everything in one file.
Work like a senior developer — every section is its own component.

```
portfolio/
├── app/
│   ├── layout.tsx           # Root layout, font, metadata, global styles
│   ├── page.tsx             # Only imports and arranges all section components
│   └── globals.css          # Global CSS, custom color variables, base styles
│
├── components/
│   ├── Navbar.tsx           # Navbar with dark/light mode toggle button
│   ├── Hero.tsx             # Diagonal cut hero section
│   ├── Education.tsx        # Education timeline cards
│   ├── Career.tsx           # Career timeline cards
│   ├── Projects.tsx         # Project cards section
│   └── Languages.tsx        # Language cards section
│
├── public/
│   └── avatar-placeholder.svg    # Circular "S" avatar placeholder
│
├── constants/
│   └── data.ts              # All content data — projects, education,
│                            # career, links
│
├── tailwind.config.ts       # Tailwind config with custom pink and rose colors
├── next.config.ts           # Next.js configuration
├── tsconfig.json            # TypeScript configuration
├── package.json             # Project dependencies
└── .gitignore               # Files to exclude from GitHub
```

### Strict Code Rules
1. page.tsx must ONLY import and arrange components — no raw HTML or styles here
2. Every section must be a separate component file inside /components
3. All content data (project names, links, descriptions, education details)
   must live inside constants/data.ts — components just read from this file
4. globals.css must define all custom color variables for light mode,
   dark mode, and card styles — no hardcoded colors inside components
5. Dark/light mode state must be managed in Navbar.tsx and passed down
   to all components using React context or a root level class toggle
6. Keep every file clean, well-commented, and easy for a beginner to read
7. Use TypeScript throughout — define proper types for all data in data.ts

---

## PART 4 — Deployment Instructions

### Step 1 — Push to GitHub
- Initialize a git repository in the project folder
- Create a new public repository named portfolio on GitHub
  account: shiwangi-ai
- Push all code to the main branch

### Step 2 — Deploy on Vercel
- Connect the portfolio GitHub repository to Vercel
- Deploy it as a Next.js project
- Vercel will auto-detect Next.js — no extra configuration needed

### Step 3 — Custom Domain
- In Vercel project settings, go to Domains
- Add the custom domain: shiwangi.dev
- Follow Vercel's DNS instructions to point the domain to Vercel

---

## PART 5 — Technical Requirements
- Framework: Next.js
- Styling: Tailwind CSS
- Language: TypeScript
- Default mode: Light mode on first load
- Dark/light toggle: Saved in localStorage for returning visitors
- Fully mobile responsive — must work on phone, tablet, and desktop
- No external backend needed — this is a static single-page site
- Profile avatar: a styled circular div with the letter "S" as a placeholder
- Smooth scroll between all sections
- Subtle hover animations on all buttons and cards

---

## PART 6 — Important Notes
- Do NOT use any placeholder text like "Lorem Ipsum" anywhere
- Keep the code clean, well-commented, and beginner-readable
- Follow the exact folder structure — no shortcuts
- All project links must look realistic as shown above
- Each project card must display tech stack tags as small pill badges
- The vertical stacked project layout must be scalable —
  cards must expand naturally when description text grows longer
- All colors must correctly switch between light and dark mode —
  test every section in both modes before finishing