# Huddo Boards Services Dashboard

## Tech Stack

- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **Vitest** - Testing framework
- **React Testing Library** - Component testing

## Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn package manager

## Getting Started

### Installation

Clone the repository and install dependencies:

```bash
npm install
```

### Development

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or the next available port).

The dev server includes:

- Hot Module Replacement (HMR)
- Fast refresh for React components
- TypeScript type checking

### Building for Production

Build the production-ready bundle:

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

Preview the production build locally:

```bash
npm run preview
```

## Testing

### Run Tests

Run tests in watch mode:

```bash
npm test
```

### Run Tests Once

Run all tests once without watch mode:

```bash
npm run test:run
```

### Test UI

Launch the Vitest UI for a better testing experience:

```bash
npm run test:ui
```

## Code Quality

### Linting

Check code for linting errors:

```bash
npm run lint
```

### Type Checking

Check TypeScript types:

```bash
npx tsc --noEmit
```

## Project Structure

```
src/
├── components/
│   ├── Dashboard.tsx       # Main dashboard component
│   └── ui/                 # Reusable UI components
│       ├── button.tsx
│       └── card.tsx
├── services/
│   └── api.ts              # API service layer
├── lib/
│   └── utils.ts           # Utility functions
└── test/
    └── setup.ts           # Test configuration
```

## Features

- 📊 Display services and their versions
- 🔄 Refresh services data
- ⚡ Fast loading with error handling
- 🎨 Modern and responsive UI
- ✅ Comprehensive test coverage

## API

The application fetches services from:

```
https://boards.api.huddo.com/v
```

## Available Scripts

| Command            | Description              |
| ------------------ | ------------------------ |
| `npm run dev`      | Start development server |
| `npm run build`    | Build for production     |
| `npm run preview`  | Preview production build |
| `npm test`         | Run tests in watch mode  |
| `npm run test:run` | Run tests once           |
| `npm run test:ui`  | Launch Vitest UI         |
| `npm run lint`     | Run ESLint               |

## License

Private project
