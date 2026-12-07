# React + Shadcn/ui + Redux Toolkit + Tailwind CSS (JavaScript)

একটি সম্পূর্ণ ফ্রন্টএন্ড প্রজেক্ট — Vite + React (JavaScript) + Tailwind CSS + shadcn/ui + Redux Toolkit।

## Features

- **Auth Layout** — Login / Register (fake auth, localStorage এ সেশন persist হয়)
- **Main Layout** — Home, Features, Pricing, About (public pages)
- **Dashboard Layout** — Protected routes, sidebar, header, profile dropdown (Overview, Profile, Settings)

## Tech Stack

- React 18 (JavaScript)
- Vite
- Tailwind CSS
- shadcn/ui components (Button, Card, Input, Label, Avatar, Badge, Dropdown Menu)
- Redux Toolkit (auth slice)
- React Router v6
- lucide-react icons

## Getting Started

```bash
npm install
npm run dev
```

ব্রাউজারে খুলুন: http://localhost:5173

## Build

```bash
npm run build
```

## Structure

```
src/
  components/       # shadcn ui components, ProtectedRoute
  layouts/          # AuthLayout, MainLayout, DashboardLayout
  pages/
    auth/           # Login, Register
    main/           # Home, Features, Pricing, About
    dashboard/      # Dashboard, Profile, Settings
  store/            # Redux store + authSlice
```

## Auth (Demo)

- কোনো ব্যাকএন্ড নেই — যেকোনো valid email + ৬ অক্ষরের password দিয়ে login/register করা যায়।
- সেশন `localStorage` এ সেভ হয়, তাই রিফ্রেশ করলেও লগইন থাকবে।
- Logout করলে সব ক্লিয়ার হয় এবং login পেজে ফিরে যায়।
