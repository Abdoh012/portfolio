# Abdelrahman Mohammed - Portfolio

A modern, responsive personal portfolio built with **Next.js**, **React**, and **Tailwind CSS**.

![Live](https://img.shields.io/badge/live-vercel-000?style=flat-square&logo=vercel) ![Next.js](https://img.shields.io/badge/Next.js-16-000?style=flat-square&logo=nextdotjs) ![React](https://img.shields.io/badge/React-19-61dafb?style=flat-square&logo=react) ![Tailwind](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?style=flat-square&logo=tailwindcss) ![EmailJS](https://img.shields.io/badge/EmailJS-white?style=flat-square&logo=maildotru)

## Live site

<https://abdoh-mohammed-portfolio.vercel.app/>

## Features

- Motion scroll & reveal animations
- Sections: Hero, About, Skills, Projects, Testimonials, Pricing, Contact
- Contact and pricing forms powered by EmailJS
- WhatsApp quick-contact link
- Fully responsive UI

## Tech stack

- **Next.js 16** (App Router, static export) + **React 19**
- **TypeScript** (strict mode)
- **Tailwind CSS v4**
- **Motion** for animation
- **Font Awesome** icons
- **EmailJS** for the contact forms

## Getting started

```bash
pnpm install
pnpm dev
```

Build for production (outputs the static site to `out/`):

```bash
pnpm build
```

Other checks:

```bash
pnpm lint
pnpm typecheck
```

The forms need your EmailJS keys - copy `.env.example` to `.env` and fill in `NEXT_PUBLIC_EMAILJS_SERVICE_ID` and `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`.
