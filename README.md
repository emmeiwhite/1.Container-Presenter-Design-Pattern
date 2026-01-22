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
        target: 'http://localhost:5000',
        changeOrigin: true
      }
    }
  }
})
```
