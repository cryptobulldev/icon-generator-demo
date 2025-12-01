# Icon Generator

A modern, professional web application that generates consistent icon sets using AI. Built with enterprise-grade software architecture principles (SOLID, DRY, KISS, WET) and separated into scalable backend and frontend components.

## 🚀 Features

- 🎨 **Generate 4 Consistent Icons** from a single prompt
- 🎭 **5 Preset Visual Styles** (Pastels, Playful, Illustrative, 3D Glossy, Minimalist)
- 🎨 **Brand Color Palette Support** - Optional custom color integration
- 📥 **Download Icons** as PNG files
- 🧪 **Comprehensive Test Coverage** - Unit tests for critical components
- 🛠️ **Professional Code Tooling** - Husky, Prettier, ESLint
- 🏗️ **Scalable Architecture** - Separation of concerns, dependency injection
- 🎯 **Type Safety** - Full TypeScript implementation

## 📋 Table of Contents

- [Architecture](#architecture)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Usage](#usage)
- [Testing](#testing)
- [Code Quality](#code-quality)
- [API Documentation](#api-documentation)
- [Deployment](#deployment)
- [Contributing](#contributing)

## 🏗️ Architecture

### Backend Architecture

The backend follows a **layered architecture** with clear separation of concerns:

- **Controllers** (`controllers/`): Handle HTTP requests and responses
  - Single Responsibility: Only responsible for HTTP layer
  - Dependency Inversion: Depends on service abstractions

- **Services** (`services/`): Business logic layer
  - `IconService`: Orchestrates icon generation workflow
  - `ReplicateService`: Abstracts Replicate API interactions
  - Open/Closed Principle: Easy to extend with new services

- **Repositories** (`repositories/`): Data access layer
  - Interface-based design for easy swapping of implementations
  - Currently in-memory, easily extensible to database

- **Middleware** (`middleware/`): Cross-cutting concerns
  - Error handling
  - Request logging

- **Utils** (`utils/`): Shared utilities
  - Validation functions
  - Reusable business logic

- **Constants** (`constants/`): Centralized configuration
  - Following DRY principle

### Frontend Architecture

The frontend follows a **component-based architecture** with clear separation:

- **Components** (`components/`): Reusable UI components
  - Each component in its own directory
  - Styles separated into `styles/` directory
  - Single Responsibility Principle

- **Hooks** (`hooks/`): Custom React hooks
  - `useIconGeneration`: Manages icon generation state
  - `useStyles`: Manages style fetching state
  - Reusable stateful logic

- **Services** (`services/`): API communication
  - `api.ts`: Centralized API client
  - `errorHandler.ts`: Error handling utilities
  - Dependency Inversion: Abstracts API implementation

- **Utils** (`utils/`): Helper functions and shared types
  - `types.ts`: TypeScript type definitions
  - Validation utilities
  - Formatters
  - Constants

- **Styles**: Co-located with components
  - Each component has its own `.styles.ts` file
  - Following DRY: Shared theme constants in `constants/theme.ts`
  - Reusable animations in `constants/animations.ts`
  - Component-specific styles live with components for portability

- **Constants** (`constants/`): Design tokens
  - Theme (colors, spacing, typography)
  - Animations
  - Application constants

## 📁 Project Structure

```
.
├── backend/
│   ├── src/
│   │   ├── config/           # Configuration files
│   │   ├── constants/        # Application constants
│   │   ├── controllers/      # HTTP request handlers
│   │   ├── middleware/       # Express middleware
│   │   ├── repositories/     # Data access layer
│   │   ├── routes/           # Route definitions
│   │   ├── services/         # Business logic
│   │   │   └── __tests__/    # Service unit tests
│   │   ├── types/            # TypeScript type definitions
│   │   ├── utils/            # Utility functions
│   │   └── index.ts          # Application entry point
│   ├── .prettierrc           # Prettier configuration
│   ├── jest.config.js        # Jest test configuration
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/       # React components (with co-located styles)
│   │   │   ├── Button/
│   │   │   │   ├── Button.tsx
│   │   │   │   ├── Button.styles.ts  # Co-located styles
│   │   │   │   └── __tests__/        # Component tests
│   │   │   ├── Input/
│   │   │   │   ├── Input.tsx
│   │   │   │   ├── Input.styles.ts
│   │   │   │   └── __tests__/
│   │   │   ├── IconGeneratorForm/
│   │   │   │   ├── IconGeneratorForm.tsx
│   │   │   │   ├── IconGeneratorForm.styles.ts
│   │   │   │   └── __tests__/
│   │   │   └── ...
│   │   ├── constants/        # Design tokens & constants
│   │   │   ├── theme.ts      # Colors, spacing, typography
│   │   │   └── animations.ts # Animation keyframes
│   │   ├── hooks/            # Custom React hooks
│   │   ├── services/         # API services
│   │   ├── utils/            # Utility functions & types
│   │   │   ├── types.ts      # TypeScript type definitions
│   │   │   ├── __tests__/    # Utility tests
│   │   │   ├── validation.ts
│   │   │   ├── formatters.ts
│   │   │   └── constants.ts
│   │   ├── App.tsx           # Main app component
│   │   ├── App.styles.ts     # App-level styles
│   │   └── index.tsx         # Entry point
│   ├── .prettierrc           # Prettier configuration
│   └── package.json
├── .husky/                   # Git hooks
│   └── pre-commit            # Pre-commit hook
├── package.json              # Root workspace config
└── README.md                 # This file
```

## 🛠️ Installation

### Prerequisites

- **Node.js** >= 18.0.0
- **npm** or **yarn**
- **Replicate API Token** (get one at [replicate.com](https://replicate.com))

### Step-by-Step Installation

1. **Clone or navigate to the project directory**

2. **Install all dependencies**:
   ```bash
   npm run install:all
   ```
   This installs dependencies for root, backend, and frontend.

3. **Set up environment variables**:

   **Backend** - Create `backend/.env`:
   ```env
   PORT=3001
   REPLICATE_API_TOKEN=your_replicate_api_token_here
   ```

   **Frontend** - Create `frontend/.env.local`:
   ```env
   REACT_APP_API_URL=http://localhost:3001/api
   ```

4. **Verify installation**:
   ```bash
   # Test backend
   cd backend && npm test
   
   # Test frontend
   cd ../frontend && npm test
   ```

## 🚀 Usage

### Development Mode

1. **Start both backend and frontend servers** (single command):
   ```bash
   npm run dev
   ```
   This will start:
   - Backend on `http://localhost:3001`
   - Frontend on `http://localhost:3000`

2. **Open your browser**:
   Navigate to `http://localhost:3000`

**Note:** You can also run them separately:
- `npm run dev:backend` - Backend only
- `npm run dev:frontend` - Frontend only

### Using the Application

1. **Enter a prompt** (e.g., "Toys", "Animals", "Food")
2. **Select a style** from the 5 available options
3. **(Optional) Add brand colors** in HEX format (e.g., `#FF5733`)
   - Brand colors help guide the AI to use your specific color palette
   - Colors are converted to descriptive names for better AI understanding
   - You can add up to 10 colors
4. **Click "Generate Icons"** and wait for generation
5. **Download icons** individually using the download buttons

## 🧪 Testing

### Running Tests

**Backend Tests:**
```bash
npm run test:backend
# or
cd backend && npm test
```

**Frontend Tests:**
```bash
npm run test:frontend
# or
cd frontend && npm test
```

**Watch Mode:**
```bash
# Backend
cd backend && npm run test:watch

# Frontend
cd frontend && npm run test:watch
```

### Test Coverage

- **Backend**: Unit tests for services (IconService, ReplicateService)
- **Frontend**: Component tests and utility function tests
- Tests run automatically on pre-commit (via Husky)

## 🎨 Code Quality

### Linting

```bash
# Lint all
npm run lint:all

# Backend only
npm run lint:backend

# Frontend only
npm run lint:frontend
```

### Formatting

```bash
# Backend
cd backend && npm run format

# Frontend
cd frontend && npm run format
```

### Pre-commit Hooks

Husky automatically runs:
- Linting (backend & frontend)
- Tests (backend & frontend)

Before each commit, ensuring code quality.

## 📡 API Documentation

### Base URL
```
http://localhost:3001/api
```

### Endpoints

#### POST `/api/icons/generate`

Generate a set of 4 icons.

**Request Body:**
```json
{
  "prompt": "Toys",
  "style": 1,
  "colors": ["#FF5733", "#33FF57"]  // Optional
}
```

**Response:**
```json
{
  "icons": [
    "https://replicate.delivery/...",
    "https://replicate.delivery/...",
    "https://replicate.delivery/...",
    "https://replicate.delivery/..."
  ],
  "prompt": "Toys",
  "style": 1
}
```

**Error Responses:**
- `400 Bad Request`: Invalid input (missing prompt, invalid style, etc.)
- `500 Internal Server Error`: Server error

#### GET `/api/icons/styles`

Get available style configurations.

**Response:**
```json
[
  {
    "id": 1,
    "name": "Pastels",
    "description": "Soft pastel colors with gentle gradients",
    "promptModifier": "pastel colors, soft gradients, gentle tones"
  },
  {
    "id": 2,
    "name": "Playful",
    "description": "Bright, vibrant colors with fun elements",
    "promptModifier": "bright colors, playful, fun, vibrant"
  }
  // ... more styles
]
```

#### GET `/health`

Health check endpoint.

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

## 🚢 Deployment

### Backend Deployment

1. **Build the backend**:
   ```bash
   cd backend
   npm run build
   ```

2. **Set environment variables** on your hosting platform:
   - `PORT` (optional, defaults to 3001)
   - `REPLICATE_API_TOKEN` (required)

3. **Deploy** to your platform (Heroku, Railway, Render, etc.)

### Frontend Deployment

1. **Build the frontend**:
   ```bash
   cd frontend
   npm run build
   ```

2. **Set environment variable**:
   - `REACT_APP_API_URL` - Your backend API URL

3. **Deploy** to static hosting (Vercel, Netlify, etc.)

### Example: Vercel + Railway

**Backend (Railway):**
- Connect GitHub repository
- Set `REPLICATE_API_TOKEN`
- Deploy

**Frontend (Vercel):**
- Connect GitHub repository
- Set `REACT_APP_API_URL` to Railway backend URL
- Deploy

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Run tests and linting (`npm run lint:all && npm run test:backend && npm run test:frontend`)
5. Commit your changes (`git commit -m 'Add amazing feature'`)
6. Push to the branch (`git push origin feature/amazing-feature`)
7. Open a Pull Request



## 🙏 Acknowledgments

- [Replicate](https://replicate.com) for the AI model API
- [Flux Schnell](https://replicate.com/black-forest-labs/flux-schnell) model

---

## 📚 Documentation

- **[Design_Decisions.md](./Design_Decisions.md)**: Complete architecture documentation, design decisions, and system structure
- **[Design_Decisions.md](./Design_Decisions.md)**: Detailed explanations of architectural choices, trade-offs, and why this architecture was chosen
- **[QUICKSTART.md](./QUICKSTART.md)**: Quick setup guide to get started in 5 minutes
