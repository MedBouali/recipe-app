# Savorly

Savorly is a recipe discovery app for exploring cuisines, finding meals by
category, and saving favorite recipes to a personal cookbook.

**Live demo:** https://savorly-recipe-med.vercel.app/

## Screenshots

### Home page

![Savorly home page](docs/screenshots/home.png)

### Recipe explorer

![Savorly recipe explorer](docs/screenshots/explore.png)

## Features

- Browse featured and random recipes
- Search for recipes and filter by category, area, or ingredient
- View detailed ingredients and cooking instructions
- Sign in with Google
- Save and manage recipes in My Cookbook
- Responsive layouts for desktop and mobile

## Tech stack

- Next.js 16
- TypeScript
- Tailwind CSS 4
- Auth.js / NextAuth
- TheMealDB API
- MockAPI
- Vitest and Testing Library

## Getting started

### Prerequisites

- Node.js 20 or newer
- npm
- Google OAuth credentials
- A MockAPI project URL and API key

### Installation

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://127.0.0.1:3000`.

### Environment variables

Create a `.env.local` file with the following variables:

```env
MOCKAPI_URL=
MOCKAPI_API_KEY=

AUTH_SECRET=
AUTH_GOOGLE_ID=
AUTH_GOOGLE_SECRET=
```

- `MOCKAPI_URL` and `MOCKAPI_API_KEY` provide the user and favorite-recipe storage.
- `AUTH_GOOGLE_ID` and `AUTH_GOOGLE_SECRET` connect Google sign-in.
- `AUTH_SECRET` signs authentication sessions.

## Scripts

```bash
npm run dev          # Start the development server
npm run build        # Create a production build
npm run start        # Run the production server
npm run lint         # Run ESLint
npm run test         # Run the Vitest suite
npm run format       # Format project files
npm run format:check # Check formatting
```
