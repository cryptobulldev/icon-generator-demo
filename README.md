# AI Icon Generator 🎨

A modern, professional web application that generates consistent icon sets using AI. Built with enterprise-grade software architecture principles (SOLID, DRY, KISS, WET) and separated into scalable backend and frontend components.

## 📘 Design Document

For detailed reasoning behind the architecture, design patterns, and trade-offs, see:  
📄 [DESIGN_DECISIONS.md](Design_Decisions.md)

## 🚀 Features

| Feature                      | Description                                             |
|------------------------------|---------------------------------------------------------|
| ⚡ **4 Consistent Icons**    | Generate a set of 4 matching icons from a single prompt |
| 🎭 **5 Visual Styles**       | Pastels, Playful, Illustrative, 3D Glossy, Minimalist   |
| 🎨 **Brand Colors**          | Optional custom color palette (up to 10 HEX colors)     |
| 📥 **PNG Download**          | Download individual icons as PNG files                  |
| 🧪 **Test Coverage**         | Comprehensive unit tests for critical components        |
| 🛠️ **Code Tooling**          | Husky, Prettier, ESLint for code quality                |
| 🏗️ **Scalable Architecture** | Separation of concerns, dependency injection            |
| 🎯 **Type Safety**           | Full TypeScript implementation                          |
| 💎 **Modern UI**             | Glassmorphism design with subtle animations             |

## 🗂 Project Structure

```
.
├─ backend/src/
│  ├─ config/           # Style configurations
│  ├─ constants/        # Application-wide constants
│  ├─ controllers/      # HTTP request handlers
│  ├─ middleware/       # Error handling, logging
│  ├─ repositories/     # Data access layer (in-memory)
│  ├─ routes/           # Route definitions
│  ├─ services/         # Business logic + Replicate API
│  ├─ types/            # TypeScript definitions
│  └─ utils/            # Validation, color utils
│
├─ frontend/src/
│  ├─ components/       # React components (co-located styles)
│  ├─ constants/        # Design tokens, animations
│  ├─ hooks/            # Custom React hooks
│  ├─ services/         # API client, error handling
│  ├─ utils/            # Types, validation, formatters
│  └─ App.tsx           # Main app component
│
└─ .husky/              # Git hooks (pre-commit)
```

## ⚙️ Setup & Installation

### Prerequisites

|        Requirement      |  Version  |                        Purpose                        | 
|-------------------------|-----------|-------------------------------------------------------|
| **Node.js**             | >= 20.0.0 |                   Runtime environment                 |
| **npm**                 |   Latest  |                     Package manager                   |
| **Replicate API Token** |     -     | AI icon generation ([get one](https://replicate.com)) |

### Installation Steps

```bash
# 1. Install dependencies
npm run install:all

# 2. Configure environment variables
# Backend: Create backend/.env
PORT=3001
REPLICATE_API_TOKEN=your_token_here

# Frontend: Create frontend/.env.local (optional)
REACT_APP_API_URL=http://localhost:3001/api

# 3. Verify installation
npm test
```

## 🚀 Usage

### Development

```bash
# Start both servers (single command)
npm run dev
```

| Service      | URL                     | Purpose           |
|--------------|-------------------------|-------------------|
| **Backend**  | `http://localhost:3001` | API server        |
| **Frontend** | `http://localhost:3000` | React application |

**Alternative:** Run separately with `npm run dev:backend` or `npm run dev:frontend`

### Application Workflow

| Step | Action                    | Details                               |
|------|---------------------------|---------------------------------------|
| 1    | **Enter Prompt**          | e.g., "Toys", "Animals", "Food"       |
| 2    | **Select Style**          | Choose from 5 preset visual styles    |
| 3    | **Add Colors** (Optional) | Up to 10 HEX colors (e.g., `#FF5733`) |
| 4    | **Generate**              | Click "Generate Icons" and wait       |
| 5    | **Download**              | Download individual icons as PNG      |

## 🧠 Architecture Overview

```
User → IconGeneratorForm → useIconGeneration → API Service
                                              ↓
Backend: IconController → IconService → ReplicateService → Replicate API
                                    ↓
                              IconRepository → In-Memory Storage
```

| Component | Responsibility |
|-----------|----------------|
| **IconGeneratorForm** | User input collection |
| **useIconGeneration** | State management & API communication |
| **API Service** | HTTP request abstraction |
| **IconController** | HTTP request/response handling |
| **IconService** | Business logic orchestration |
| **ReplicateService** | Replicate API integration (Flux Schnell) |
| **IconRepository** | Data persistence (in-memory) |

## 🧪 Testing

| Command                 | Scope      | Description                     |
|-------------------------|------------|---------------------------------|
| `npm test`              | All        | Run backend + frontend tests    |
| `npm run test:backend`  | Backend    | Service unit tests (mocked API) |
| `npm run test:frontend` | Frontend   | Component + utility tests       |
| `npm run test:watch`    | Watch mode | Auto-run tests on file changes  |

**Test Coverage:**
- **Backend:** `IconService`, `ReplicateService` (mocked external API)
- **Frontend:** Components (`Button`, `Input`, `IconGeneratorForm`), utilities
- **Pre-commit:** Automatic test execution via Husky

## 🧹 Code Quality

| Tool         | Purpose          | Command                          |
|--------------|------------------|----------------------------------|
| **ESLint**   | Code linting     | `npm run lint:all`               |
| **Prettier** | Code formatting  | `npm run format` (per workspace) |
| **Husky**    | Pre-commit hooks | Auto-runs linting + tests        |

## 📡 API Documentation

### Base URL
```
http://localhost:3001/api
```

### Endpoints

| Method | Endpoint              | Description          | Request Body                 |
|--------|-----------------------|----------------------|------------------------------|
| `POST` | `/api/icons/generate` | Generate 4 icons     | `{ prompt, style, colors? }` |
| `GET`  | `/api/icons/styles`   | Get available styles | -                            |
| `GET`  | `/health`             | Health check         | -                            |

#### POST `/api/icons/generate`

**Request:**
```json
{
  "prompt": "Toys",
  "style": 1,
  "colors": ["#FF5733", "#33FF57"]
}
```

**Response:**
```json
{
  "icons": ["https://replicate.delivery/...", ...],
  "prompt": "Toys",
  "style": 1
}
```

**Error Codes:**
- `400` - Invalid input (missing prompt, invalid style)
- `500` - Server error

#### GET `/api/icons/styles`

**Response:**
```json
[
  {
    "id": 1,
    "name": "Pastels",
    "description": "Soft pastel colors with gentle gradients",
    "promptModifier": "pastel colors, soft gradients, gentle tones"
  }
]
```

## 🚢 Deployment

### Backend

| Step | Action      | Details                                                 |
|------|-------------|---------------------------------------------------------|
| 1    | Build       | `cd backend && npm run build`                           |
| 2    | Environment | Set `REPLICATE_API_TOKEN` (required), `PORT` (optional) |
| 3    | Deploy      | Heroku, Railway, Render, etc.                           |

### Frontend

| Step | Action       | Details                                |
|------|--------------|----------------------------------------|
| 1    | Build        | `cd frontend && npm run build`         |
| 2    | Environment  | Set `REACT_APP_API_URL` to backend URL |
| 3    | Deploy       | Vercel, Netlify, etc.                  |

### Example: Vercel + Railway

| Service      | Platform | Configuration                           |
|--------------|----------|-----------------------------------------|
| **Backend**  | Railway  | Connect repo, set `REPLICATE_API_TOKEN` |
| **Frontend** | Vercel   | Connect repo, set `REACT_APP_API_URL`   |

## 🧠 Tech Stack

| Layer            | Technology                              |
|------------------|-----------------------------------------|
| **Frontend**     | React 18, TypeScript, Styled Components |
| **Backend**      | Node.js, Express, TypeScript            |
| **AI Service**   | Replicate API (Flux Schnell)            |
| **Testing**      | Jest, React Testing Library             |
| **Code Quality** | Prettier, ESLint, Husky                 |
| **Build Tool**   | Create React App, TypeScript Compiler   |

## 🤝 Contributing

| Step | Action                                               |
|------|------------------------------------------------------|
| 1    | Fork repository                                      |
| 2    | Create feature branch (`feature/amazing-feature`)    |
| 3    | Make changes                                         |
| 4    | Run tests & linting (`npm run lint:all && npm test`) |
| 5    | Commit & push                                        |
| 6    | Open Pull Request                                    |

## 🙏 Acknowledgments

- [Replicate](https://replicate.com) for the AI model API
- [Flux Schnell](https://replicate.com/black-forest-labs/flux-schnell) model by Black Forest Labs

