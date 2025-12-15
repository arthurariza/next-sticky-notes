## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Architectural Decisions

### Framework

This application is built with Next.js to provide a fast development setup, and first-class support for modern browsers (Chrome, Firefox, and Edge).

### Project Structure

This application follows a feature-based structure. Each feature contains its own types, components and hooks

### State Management

State is managed locally using React hooks (useNotes) rather than a global store.  
Since the notes state is scoped to a single screen and updated frequently during drag interactions, introducing a global state library (e.g. Zustand or Context) would add unnecessary complexity.
