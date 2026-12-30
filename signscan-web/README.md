# SIGNSCAN — Vite + React Web App

Frontend-only recreation of the **Sign_Scan_** Android application using **Vite + React + TypeScript + Tailwind CSS**.

## Quick Start

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Build for production:
   ```bash
   npm run build
   ```

## Demo Credentials

- **User:** `user@signscan.com` / `password123`
- **Admin:** `admin@signscan.com` / `admin123`

## Features Included

- **Shared / Auth (6 screens):** Splash (500 ms auto-redirect), Role Selection, User Sign In, User Sign Up, Forgot Password, Admin Login
- **User Modules (15 screens):** Dashboard, Profile, Dark-Mode Subscription (`₹100 / Month`), Image Upload, Detection Preview, Detection Result, Traffic Sign Library (search + category chips), Sign Details, Detection History (category chips + live 2×2 stats card), User Detection Details, Traffic Fines List, Shared Traffic Fine Details, Quiz Intro, Quiz Questions (2-step Submit/Next flow), Quiz Result (wrong-only answer review)
- **Admin Modules (9 screens + Bottom Sheet):** Dashboard, Manage Fines (priority-sort search + Add Fine + Delete confirm), Manage Users (Add User + Edit User Bottom Sheet + Delete confirm), Monitor Detections, Admin Detection Details (`#1A1147`), Login Activity Timeline (`#311B92`), Quiz Results (`#2D237A`)
- **Offline Assets:** Original `splashscreen.png` copied from Android + crisp inline SVG Indian traffic sign illustrations.
- **Persistent State:** All users, detections, fines, login logs, and quiz attempts persist in `localStorage`.
