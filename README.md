# Kidrove AI & Robotics Summer Workshop Landing Page

Welcome to the Kidrove Summer Workshop landing page monorepo! This project is built using a modern, fast, and robust stack consisting of a **React (TypeScript + Tailwind CSS v4)** frontend client and an **Express (TypeScript + Mongoose)** backend server.

---

## 🚀 Quick Start (Local Development)

To run the entire project (both client and server) concurrently with a single command:

1. **Stop any existing server processes** running in your terminals.
2. In the root directory (`d:\python\kidrow`), run:
   ```powershell
   # Install root orchestration tools
   npm install
   
   # Run both frontend & backend concurrently
   npm run dev
   ```
3. Open your browser:
   - **Live Vercel Demo:** [https://kidrove-gules.vercel.app/](https://kidrove-gules.vercel.app/)
   - **Local Frontend UI:** [http://localhost:5173](http://localhost:5173)
   - **Local Backend API:** [http://localhost:5000](http://localhost:5000)

---

## 📁 Repository Structure

```
kidrow/
├── package.json         # Root orchestration package.json (concurrently scripts)
├── .gitignore           # Global git ignore configuration
├── client/              # React frontend (Vite + TS + Tailwind v4)
│   ├── src/
│   │   ├── components/  # Page components (Hero, Details, Outcomes, FAQ, Form)
│   │   ├── App.tsx      # Main layout and assembly
│   │   ├── index.css    # Custom cosmic Tailwind v4 styling
│   │   └── main.tsx     # Client entry point
│   ├── vite.config.ts   # Vite bundler configuration with Tailwind plugin
│   └── tsconfig.json    # TypeScript compiler configuration
└── server/              # Express backend (TS + Express + Mongoose)
    ├── src/
    │   ├── models/      # Mongoose Schemas (Enquiry)
    │   ├── routes/      # Express API routes (POST /api/enquiry)
    │   └── server.ts    # Server entry point
    └── enquiries.json   # Local fallback database (used if MongoDB is offline)
```

---

## 🛠️ Tech Stack & Design System

### Frontend
- **Framework:** React 19 + TypeScript
- **Styling:** Tailwind CSS v4 + `@tailwindcss/vite` plugin
- **Icons:** Lucide React
- **Validation:** React Hook Form + Client-side RegEx
- **Design Aesthetic:** Playful, high-contrast, kid-friendly cosmic dark-theme featuring electric purple, neon coral, cyan, and sunny yellow glows with smooth float/pulse micro-animations.

### Backend
- **Framework:** Node.js + Express + TypeScript
- **Validation:** `express-validator` (sanitizes and strictly validates inputs on name length, email format, and 10-digit phone number)
- **Database Fallback:** Direct local file writing to `server/enquiries.json` if Mongoose/MongoDB connection fails, ensuring a 100% resilient testing experience.
