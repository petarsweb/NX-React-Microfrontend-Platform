# Quick Start Guide

## 🚀 Get Running in 3 Steps

### 1. Install & Build
```bash
pnpm install
npx nx build ui
```

### 2. Start Applications
```bash
# Terminal 1: Shell (Host)
npx nx serve shell

# Terminal 2: Remote App
npx nx serve routingTable
```

### 3. Open Browser
- **Main App**: http://localhost:4200
- **Remote App**: http://localhost:4202

## 🎨 Add shadcn Component
```bash
cd libs/shared/ui
npx shadcn@latest add card
npx nx build ui
```

## 🔧 Create New Remote App
```bash
# Interactive mode
npm run generate:interactive

# Direct mode
npm run generate:remote my-app 4205
```

### Add to Shell Navigation
Edit `apps/shell/src/app/app.tsx`:

```tsx
// 1. Add lazy import
const MyAppModule = lazy(() => import('my-app/Module'));

// 2. Add route
<Route path="/my-app" element={
  <Suspense fallback={<div>Loading...</div>}>
    <MyAppModule />
  </Suspense>
} />

// 3. Add navigation link
<Link to="/my-app">My App</Link>
```

## 📋 Common Commands
```bash
# Build all
npm run build-all

# Lint all
npm run lint

# Test all  
npm test

# Serve specific app
npx nx serve <app-name>
```

That's it! 🎉 