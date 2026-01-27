# React Pattern 1 – Frontend + Fake Backend

This project demonstrates common React pattern - `Container Presenter Design Pattern` using a Vite + React frontend
and a fake API backend.

## Tech Stack

- Frontend: React + Vite
- Backend: Node.js (Fake APIs)
- State Management: (to be added)
- Routing: (to be added)

## Project Structure

React-Pattern-1/
├── backend/
├── frontend/
└── README.md

## Getting Started

### Backend

cd backend
npm install
npm run dev

### Frontend

cd frontend
npm install
npm run dev

### Purpose

This project is built for:

- Practicing React pattern

- Performance optimization

- Interview preparation

✔ Simple  
✔ Honest  
✔ Interview-safe

---

# ✅ SMART STEP 2: Vite Proxy (Frontend → Backend)

This avoids:

- CORS issues
- Hardcoding backend URLs
- Ugly `localhost:5000` in code

### Edit: `frontend/vite.config.js`

```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true
      }
    }
  }
})
```

# LET THE COUNT DOWN BEGIN

## UserProfile Component

- UserProfile Component will render user details along with user posts. Also we will have to profile the ability to edit the user.
- Same Mental Model: `UI is the reflection of state changing over time.`

### Our Approach:

First we'll get the task done with the messy code - smelly code. Only then we'll use our first React Pattern --- The Container Presenter Design Pattern --- to look into issues and fix those.

Baseline mental model: identify state, fetch side-effects in useEffect, store async data in local state, and render via loading/error/data branches.
This “smelly but working” version is exactly what we need before introducing Container–Presenter to expose the pain points.

### Show User

- Identity states: user, loading, error
- Data Fetching: let's go with useEffect
- Render: Based on state values the correct JSX [UI=f(state)]

### The Mindset (Bottom Line):

- Server state goes up.
- UI state stays as low as possible.
- Forms own their drafts.
- Containers never care about toggles.

ProfileHeader
│
├─ receives: user (read-only)
│
├─ local state:
│ ├─ isEditing
│ └─ formData (initialized from user)
│
├─ modes:
│ ├─ View Mode → render user info
│ └─ Edit Mode → render form bound to formData
│
└─ emits events:
└─ onSave(formData) → parent/container decides what to do
