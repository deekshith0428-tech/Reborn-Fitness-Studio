# Reborn Fitness Studio

A modern, single-page website for Reborn Fitness Studio, built to showcase the gym's programs, trainers, pricing plans and success stories, and to turn visitors into members through a clear call-to-action and contact section.

**Live site:** https://reborn-fitness-studio-plum.vercel.app

## Features

- Hero section with a strong call-to-action (Hero.tsx)
- About the studio (About.tsx)
- Programs offered (Programs.tsx)
- Membership pricing plans (Pricing.tsx)
- Trainer profiles (Trainers.tsx)
- Member success stories (SuccessStories.tsx) and testimonials (Testimonials.tsx)
- Photo gallery (Gallery.tsx)
- Contact section for enquiries (Contact.tsx)
- Sticky navigation (Navbar.tsx) and footer (Footer.tsx)
- Fully responsive layout styled with Tailwind CSS

## Tech Stack

- React + TypeScript
- Vite (build tool and dev server)
- Tailwind CSS + PostCSS
- ESLint for code quality
- Deployed on Vercel

## Run Locally

    git clone https://github.com/deekshith0428-tech/Reborn-Fitness-Studio.git
    cd Reborn-Fitness-Studio
    npm install
    npm run dev

Then open the local URL printed by Vite (usually http://localhost:5173).

To build for production:

    npm run build

## Project Structure

- src/components/ - one component per page section (Hero, About, Programs, Pricing, Trainers, Gallery, Contact, and more)
- src/App.tsx - composes all sections into the page
- src/main.tsx - app entry point
- public/ - static assets

## Built By

Built by Deekshith (deekshith0428-tech) and Rishi Tej (ellururishitej-cpu).
