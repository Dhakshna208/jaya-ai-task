# NexusTask AI - Project Execution Guide

This project is a high-performance, AI-integrated task management system built using the **MERN (MongoDB, Express, React, Node)** stack and the **Groq Llama 3** inference engine.

## 🚀 Getting Started

### 1. Prerequisites
- Node.js installed
- MongoDB installed and running
- A [Groq Cloud API Key](https://console.groq.com/keys)

### 2. Backend Setup
1. Navigate to `/server`.
2. Open `.env` and:
   - Add your `GROQ_API_KEY`.
   - Update `MONGODB_URI` if necessary.
3. Run: `npm start` (or `node index.js`).

### 3. Frontend Setup
1. Navigate to `/client`.
2. Run: `npm install` (if not already done).
3. Run: `npm run dev`.
4. Open `http://localhost:5173`.

## 📂 Project Structure
- `/server/index.js`: Main entry point.
- `/server/routes/taskRoutes.js`: API endpoints for tasks and AI decomposition.
- `/server/utils/aiHelper.js`: Logic for communicating with Groq.
- `/client/src/pages/Dashboard.jsx`: The modern glassmorphic UI.
- `/client/src/index.css`: Custom design system (Vanilla CSS).

## ✨ Key Features Implemented (Foundation)
- **Glassmorphism Design**: High-end UI with transparency and blur effects.
- **AI Utility**: Ready-to-use Groq integration for task decomposition.
- **Task Schema**: MongoDB model ready for priorities, tags, and AI sub-tasks.
- **Responsive Layout**: Designed for both desktop and small screens.

---
**Note**: This is the initial execution. Authentication and full frontend-backend integration logic are ready for the next phase of development.
