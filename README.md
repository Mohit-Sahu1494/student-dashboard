# 🚀 Next-Gen Learning Dashboard

A modern student learning dashboard built with **Next.js**, **Tailwind CSS**, **Framer Motion**, and **Supabase**. The project focuses on providing a smooth and visually appealing learning experience through a responsive Bento Grid layout, animated interactions, and server-side data fetching.

## Features

* Modern Bento Grid Dashboard
* Dark Mode UI
* Glassmorphism Design
* Responsive Layout (Desktop, Tablet, Mobile)
* Dynamic Course Data from Supabase
* Animated Progress Bars
* Weekly Activity Analytics
* Learning Streak Tracking
* Framer Motion Animations
* TypeScript Support

## Tech Stack

* Next.js (App Router)
* TypeScript
* Tailwind CSS
* Framer Motion
* Supabase
* Radix UI
* Lucide React

## Project Structure

```bash
src/
├── app/
├── components/
│   ├── Sidebar.tsx
│   ├── HeroCard.tsx
│   ├── CourseTile.tsx
│   └── ActivityTile.tsx
├── lib/
└── types/
```

## Database Schema

### course

| Column     | Type      |
| ---------- | --------- |
| id         | uuid      |
| title      | text      |
| progress   | integer   |
| icon_name  | text      |
| created_at | timestamp |

## Environment Variables

Create a `.env.local` file:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

## Installation

```bash
git clone <repository-url>

cd learning-dashboard

npm install

npm run dev
```

## Architecture

The application uses a hybrid approach:

### Server Components

* Fetching course data from Supabase
* Initial page rendering
* Improved performance and SEO

### Client Components

* Framer Motion animations
* Interactive navigation
* Progress animations
* Hover effects

## Responsive Design

### Desktop

* Full Sidebar
* Multi-column Bento Grid

### Tablet

* Collapsible Sidebar
* Two-column Grid

### Mobile

* Single-column Layout
* Mobile Navigation

## Challenges Faced

* Creating a responsive Bento Grid layout
* Implementing smooth Framer Motion animations
* Maintaining zero layout shifts
* Integrating Supabase with reusable components
* Balancing server and client component responsibilities

## Highlights

* Dynamic Data Fetching
* Smooth Animations
* Premium SaaS-inspired UI
* Reusable Components
* Responsive Design

## Deployment

The project can be deployed easily using Vercel.

## License

This project was created as part of a Frontend Internship Assessment.
