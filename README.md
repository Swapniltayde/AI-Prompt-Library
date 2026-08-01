# 🚀 AI Prompt Library (Full-Stack React + TypeScript + Express)

A feature-rich, high-performance, modern full-stack web application that allows users to create, organize, search, drag-and-drop reorder, favorite, pin, and manage reusable AI prompts. 

Built with **React 18**, **TypeScript**, **Tailwind CSS v4**, **Context API**, **Node.js Express REST API**, and **file-backed JSON/SQLite database storage** with automatic LocalStorage fallback sync.

---

## 🌟 Key Features Implemented

### 1. 📊 Interactive Dashboard Analytics
- **Total Prompts Counter**
- **Favorite Prompts Metric**
- **Active Categories Counter**
- **Recently Added Prompts** (added in the last 7 days)

### 2. 📝 Complete Prompt Management (CRUD & Interactions)
- **Add New Prompt**: Form modal with title, category selector, multi-tag pill manager, prompt text, description, and favorite/pin checkboxes.
- **Edit Prompt**: Update any prompt attributes instantly.
- **Delete Prompt**: Modal confirmation dialog ("Are you sure?") preventing accidental deletions.
- **Duplicate Prompt**: Create exact duplicates with customized copy titles.
- **Favorite / Unfavorite ⭐**: Quick toggle favorite state with real-time UI & metric update.
- **Pin to Top 📌**: Pin important prompt cards to stay anchored at the top of the grid.
- **Clipboard API Copy 📋**: One-click prompt copying with immediate toast notification feedback.
- **Drag and Drop Reordering ✋**: Reorder prompt cards seamlessly using `@hello-pangea/dnd`.

### 3. 🔍 Search, Multi-Filter & Sorting
- **Debounced Search**: Search by title, prompt text, description, or tags with optimized 60fps performance (`useDebounce` hook).
- **Category Filter**: Filter by any of the 10 exact mandatory categories or view all.
- **Favorites Filter**: Quick toggle to show only favorite prompts.
- **Sorting Options**:
  - Newest First
  - Oldest First
  - Title: A → Z
  - Title: Z → A

### 4. 🗂️ Exact 10 Categories
1. **Coding**
2. **Marketing**
3. **Content Writing**
4. **Email**
5. **Resume**
6. **SQL**
7. **Design**
8. **Social Media**
9. **Productivity**
10. **Others**

### 5. 📂 Import / Export Capabilities
- **Export**: Download all prompts as a structured `prompts.json` file.
- **Import**: Upload JSON files with automatic schema validation and error feedback.

### 6. 🌙 Dark Mode / Light Mode Theme Switching
- Toggle between **🌞 Light Mode** and **🌙 Dark Mode**.
- Persisted in LocalStorage across page reloads.

### 7. 🔌 Backend REST API + Offline LocalStorage Fallback
- **Express Backend Server** running on `http://localhost:5000`.
- **REST Endpoints**:
  - `GET /api/prompts` - Fetch all prompts
  - `GET /api/prompts/:id` - Fetch prompt by ID
  - `POST /api/prompts` - Create new prompt
  - `PUT /api/prompts/:id` - Update prompt
  - `DELETE /api/prompts/:id` - Delete prompt
  - `POST /api/prompts/reorder` - Bulk reorder prompts
  - `POST /api/prompts/import` - Bulk import prompts
- **Hybrid Offline Mode**: If the backend server is offline or deployed as a static app, the application automatically fallbacks to `LocalStorage` seamlessly without any UI disruption!

---

## 🛠️ Tech Stack

- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS v4, Lucide React Icons, `@hello-pangea/dnd`
- **State Management**: React Context API + Custom Hooks (`usePrompts`, `useTheme`, `useDebounce`)
- **Backend**: Node.js, Express, TypeScript, File-backed JSON DB / SQLite layer
- **Styling & Design**: Modern glassmorphism, responsive drawer layout, dark mode, toast notifications

---

## 🚀 Getting Started Locally

### Prerequisites
- Node.js (v18+ recommended)
- npm or yarn

### Installation

1. Clone or open the repository folder:
   ```bash
   cd "AI Prompt Library"
   ```

2. Install dependencies for root, frontend, and backend:
   ```bash
   # Install root dependencies
   npm install

   # Install frontend dependencies
   cd frontend && npm install && cd ..

   # Install backend dependencies
   cd backend && npm install && cd ..
   ```

3. Run Frontend and Backend concurrently with a single command:
   ```bash
   npm run dev
   ```

   - **Frontend App**: `http://localhost:3000`
   - **Backend API**: `http://localhost:5000`

---

## 📦 Deployment Guide

### Deploying Frontend to Vercel
1. Push the code to a public GitHub repository.
2. Log in to [Vercel](https://vercel.com) and click **Add New Project**.
3. Import your GitHub repository.
4. Set the **Root Directory** to `frontend`.
5. Build settings will automatically detect Vite:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
6. Click **Deploy**.

### Deploying Backend to Render
1. Create a Web Service on [Render](https://render.com).
2. Connect your GitHub repository.
3. Set **Root Directory** to `backend`.
4. Set **Build Command** to `npm run build`.
5. Set **Start Command** to `npm start`.
