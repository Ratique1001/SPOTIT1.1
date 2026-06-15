# Spotit

React Native Expo TypeScript foundation for the Spotit MVP.

This foundation follows the approved PRD and Technical Architecture:

- Camera-first app shell.
- Horizontal navigation: `Search <- Camera -> Profile`.
- `Results` opens as a separate stack screen after a future capture action.
- Supabase and PostHog are configured as placeholders only.
- No camera implementation, OpenAI calls, product APIs, affiliate logic, or Supabase business logic are implemented yet.

## Exact Terminal Commands

Equivalent Expo initialization command for a fresh empty folder:

```powershell
npx create-expo-app@latest spotit --template blank-typescript
```

Run these from:

```powershell
cd "C:\Users\ratique\Documents\SPOT IT\spotit"
```

If Git is available:

```powershell
git init
```

Install Expo and runtime dependencies:

```powershell
npm install
```

Start the app:

```powershell
npx expo start -c
```

Type-check:

```powershell
npm run typecheck
```

## Environment

Copy `.env.example` to `.env` when real project keys exist:

```powershell
Copy-Item .env.example .env
```

For now, keys can remain blank. Supabase and PostHog are placeholders only.

## Foundation Scope

Created screens:

- `CameraScreen`
- `ResultsScreen`
- `SearchScreen`
- `ProfileScreen`

Created foundation:

- Expo config
- TypeScript config
- React Navigation root stack
- Swipe pager
- Brand theme
- Shared UI primitives
- Supabase placeholder client
- PostHog placeholder provider
- MVP folder structure

## Stop Point

This foundation intentionally stops before:

- Camera capture
- Gallery import
- Share extension
- OpenAI Vision
- Product search APIs
- Supabase schema, RLS, Edge Functions, or business logic
- Analytics event dispatch
