# NexusTask AI - API Documentation & Architecture

## 📐 High-Level Architecture
```mermaid
graph TD
    User((User)) -->|React SPA| Frontend[Frontend - React/CSS]
    Frontend -->|HTTP/REST| Backend[Backend - Node/Express]
    Backend -->|Queries| DB[(MongoDB)]
    Backend -->|API Requests| AI[Groq Inference Engine - Llama 3]
    AI -->|JSON Intelligence| Backend
```

## 🔐 Authentication Endpoints
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| POST | `/api/auth/register` | Create a new account |
| POST | `/api/auth/login` | Authenticate and get JWT |

## 📝 Task Management Endpoints
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| GET | `/api/tasks` | Get all tasks for the logged-in user |
| POST | `/api/tasks` | Create a new task (supports manual entry) |
| PUT | `/api/tasks/:id` | Update task details or status |
| DELETE | `/api/tasks/:id` | Remove a task |

## 🤖 AI Smart Endpoints
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| POST | `/api/ai/decompose` | Takes a goal and returns an array of sub-tasks |
| POST | `/api/ai/parse` | Natural language task creation |
| GET | `/api/ai/prioritize` | Analyzes current list and suggests an execution order |

## 🚀 Unique Selling Points (For Project Presentation)
1. **Dynamic Task Scaling**: Small to-dos stay small; big projects get AI-orchestrated roadmaps.
2. **Contextual Awareness**: The AI understands if you are a student or professional based on task history.
3. **Frictionless Entry**: Use NLP to add tasks without clicking through many dropdowns.
