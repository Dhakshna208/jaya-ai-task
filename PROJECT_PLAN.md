# NexusTask AI: Smart To-Do Management System
## 🚀 Project Overview
NexusTask AI is a modern, intelligent task management application designed for students and professionals. Unlike traditional to-do lists, NexusTask leverages Large Language Models (LLMs) to help users organize, prioritize, and execute their tasks more effectively.

---

## 🛠 Tech Stack (MERN)
- **Frontend**: React.js
- **Backend**: Node.js, Express.js
- **Database**: MongoDB
- **AI Integration**: Groq Cloud API (Llama 3 / 3.1)
- **Styling**: Vanilla CSS (Modern Glassmorphism/Dark Theme)
- **Authentication**: JWT & Bcrypt

---

## ✨ Key AI Features
### 1. Smart Task Decomposition
- **User Input**: "Plan a trip to Paris"
- **AI Action**: Breaks it down into sub-tasks: (Book flights, Reserve Airbnb, Research museums, Pack bags, Check visa requirements).

### 2. Natural Language Processing (NLP) Input
- **User Input**: "Buy groceries tomorrow evening at 6 PM"
- **AI Action**: Automatically extracts:
    - Title: "Buy groceries"
    - Due Date: Next Day
    - Time: 18:00
    - Category: Personal

### 3. Productivity Assistant (Chat)
- A chat interface where users can ask, "What should I focus on today?" or "I feel overwhelmed, help me prioritize my work."

### 4. Smart Categorization
- Automatically tags tasks (e.g., Work, Health, Finance, Study) based on keywords in the description.

---

## 🏗 System Architecture
1. **Client (React)**: Handles UI, state management, and interaction.
2. **Server (Express)**: Manages API routes, authentication, and database updates.
3. **AI Layer (Groq)**: Acts as a middleware service called by the backend to process NLP and task logic using Llama 3 for high-speed inference.
4. **Database (MongoDB)**: Stores User data, Tasks, and Settings.

---

## 🗄 Database Schema (Draft)

### User Model
- `username`: String
- `email`: String (Unique)
- `password`: String (Hashed)
- `preferences`: Object (Theme, Notification Settings)

### Task Model
- `userId`: ObjectId (Reference)
- `title`: String
- `description`: String
- `priority`: Enum (Low, Medium, High)
- `status`: Enum (Pending, In-Progress, Completed)
- `dueDate`: Date
- `tags`: Array [String]
- `isAiGenerated`: Boolean
- `subTasks`: Array [Object]

---

## 🎨 UI/UX Design Goals
- **Theme**: Sleek Dark Mode with Deep Indigo and Neon accents.
- **Vibe**: Productive, minimalistic, and futuristic.
- **Key Screens**:
    - **Dashboard**: Overview of today's tasks + AI Insights.
    - **Focus Mode**: A distraction-free timer for specific tasks.
    - **AI Planner**: The interface for breaking down large goals.

---

## 📅 Roadmap (College Project Timeline)
- **Phase 1**: Project Planning & DB Schema (Now)
- **Phase 2**: Backend API Development (User Auth & Task CRUD)
- **Phase 3**: AI Integration (Connecting Groq API with Llama 3)
- **Phase 4**: Frontend UI Implementation (React & CSS)
- **Phase 5**: Testing & Final Polishing
