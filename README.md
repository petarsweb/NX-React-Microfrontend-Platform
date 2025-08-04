# NX React Microfrontend Platform

A modern microfrontend platform built with Nx, React, Module Federation, and shadcn/ui components.

> 🚀 **Quick Start**: See [QUICK_START.md](./QUICK_START.md) for a fast setup guide!

## 🏗️ Architecture

This project uses **Module Federation** to create a microfrontend architecture with:
- **Shell App** (`apps/shell`) - Host application that loads remote microfrontends
- **Remote Apps** (`apps/routing-table`, etc.) - Independent microfrontend applications
- **Shared UI Library** (`libs/shared/ui`) - Common UI components based on shadcn/ui
- **Shared Types** (`libs/shared/types`) - TypeScript type definitions

## 🚀 Getting Started

### Prerequisites

- Node.js 20+
- pnpm (recommended package manager)

### Installation

```bash
# Install dependencies
pnpm install

# Build shared UI library (required before running apps)
npx nx build ui
```

## 🏃‍♂️ Running Applications

### 1. Start the Shell Application

The shell app acts as the host and must be running to load remote microfrontends:

```bash
# Start shell app on port 4200
npx nx serve shell

# Alternative using npm script
npm run dev
```

### 2. Start Remote Applications

Each remote app runs on its own port:

```bash
# Start routing table app on port 4202
npx nx serve routingTable

# Start any other remote app
npx nx serve <remote-app-name>
```

### 3. Access the Application

Open your browser and navigate to:
- **Shell App**: http://localhost:4200
- **Routing Table Remote**: http://localhost:4202 (standalone)

## 🎨 Adding shadcn/ui Components

### Adding New Components

To add new shadcn/ui components to the shared UI library:

```bash
# Navigate to the UI library directory
cd libs/shared/ui

# Add a new component (example: adding a card component)
npx shadcn@latest add card

# Add multiple components
npx shadcn@latest add button card dialog

# Add all available components
npx shadcn@latest add --all
```

### Available Commands in libs/shared/ui

```bash
cd libs/shared/ui

# List all available components
npx shadcn@latest add --help

# Add specific components
npx shadcn@latest add accordion
npx shadcn@latest add alert
npx shadcn@latest add avatar
npx shadcn@latest add badge
npx shadcn@latest add breadcrumb
npx shadcn@latest add calendar
npx shadcn@latest add checkbox
npx shadcn@latest add collapsible
npx shadcn@latest add combobox
npx shadcn@latest add command
npx shadcn@latest add context-menu
npx shadcn@latest add data-table
npx shadcn@latest add date-picker
npx shadcn@latest add dialog
npx shadcn@latest add dropdown-menu
npx shadcn@latest add form
npx shadcn@latest add hover-card
npx shadcn@latest add input
npx shadcn@latest add label
npx shadcn@latest add menubar
npx shadcn@latest add navigation-menu
npx shadcn@latest add popover
npx shadcn@latest add progress
npx shadcn@latest add radio-group
npx shadcn@latest add scroll-area
npx shadcn@latest add select
npx shadcn@latest add separator
npx shadcn@latest add sheet
npx shadcn@latest add skeleton
npx shadcn@latest add slider
npx shadcn@latest add switch
npx shadcn@latest add table
npx shadcn@latest add tabs
npx shadcn@latest add textarea
npx shadcn@latest add toast
npx shadcn@latest add toggle
npx shadcn@latest add tooltip
```

### After Adding Components

1. **Rebuild the UI library**:
   ```bash
   npx nx build ui
   ```

2. **Use the component in your apps**:
   ```tsx
   import { Card, CardContent, CardHeader, CardTitle } from '@platform/ui';
   
   function MyComponent() {
     return (
       <Card>
         <CardHeader>
           <CardTitle>Title</CardTitle>
         </CardHeader>
         <CardContent>
           Content goes here
         </CardContent>
       </Card>
     );
   }
   ```

## 🔧 Creating New Remote Applications

### Using the Generator Script

We provide a custom generator to create new remote microfrontend applications:

#### Interactive Mode (Recommended)

```bash
npm run generate:interactive
```

This will prompt you for:
- Remote app name
- Port number (default: 4203)

#### Non-Interactive Mode

```bash
# Create with default port (4203)
npm run generate:remote my-app

# Create with custom port
npm run generate:remote my-app 4205

# Direct script usage
node scripts/create-remote-app.js my-app 4205
```

### What the Generator Creates

The generator automatically creates:
- ✅ Complete remote app structure
- ✅ Counter example using `@platform/ui` Button component
- ✅ Module federation configuration
- ✅ TypeScript configurations
- ✅ Rspack build configuration
- ✅ Updates shell configuration
- ✅ Adds TypeScript type definitions

### Manual Integration Steps

After generating a remote app, you need to manually integrate it into the shell's navigation:

#### 1. Add Lazy Import

Edit `apps/shell/src/app/app.tsx` and add the lazy import:

```tsx
// Add this import at the top with other lazy imports
const YourAppModule = lazy(() => import('your-app-name/Module'));
```

#### 2. Add Route

Add a new route in the `<Routes>` section:

```tsx
<Route
  path="/your-app-name"
  element={
    <Suspense fallback={<div>Loading Your App...</div>}>
      <YourAppModule />
    </Suspense>
  }
/>
```

#### 3. Add Navigation Link

Add a navigation link in the UI:

```tsx
<Link to="/your-app-name">Your App Name</Link>
```

### Complete Example

Here's a complete example of integrating a new remote app called "dashboard":

```tsx
// apps/shell/src/app/app.tsx
import { lazy, Suspense } from 'react';
import { Route, Routes, Link } from 'react-router-dom';

// Existing imports
const RoutingTableModule = lazy(() => import('routingTable/Module'));
// Add your new remote
const DashboardModule = lazy(() => import('dashboard/Module'));

export function App() {
  return (
    <div className="container max-w-4xl mx-auto p-8">
      {/* Navigation */}
      <nav className="mb-6">
        <Link to="/" className="mr-4">Home</Link>
        <Link to="/routing-table" className="mr-4">Routing Table</Link>
        <Link to="/dashboard" className="mr-4">Dashboard</Link>
      </nav>

      {/* Routes */}
      <Routes>
        <Route path="/" element={<div>Home Page</div>} />
        <Route
          path="/routing-table"
          element={
            <Suspense fallback={<div>Loading Routing Table...</div>}>
              <RoutingTableModule />
            </Suspense>
          }
        />
        <Route
          path="/dashboard"
          element={
            <Suspense fallback={<div>Loading Dashboard...</div>}>
              <DashboardModule />
            </Suspense>
          }
        />
      </Routes>
    </div>
  );
}
```

## 🛠️ Development Workflow

### Typical Development Flow

1. **Start with UI components**:
   ```bash
   cd libs/shared/ui
   npx shadcn@latest add <component-name>
   npx nx build ui
   ```

2. **Create a new remote app**:
   ```bash
   npm run generate:interactive
   ```

3. **Start development servers**:
   ```bash
   # Terminal 1: Shell app
   npx nx serve shell
   
   # Terminal 2: Your remote app
   npx nx serve your-app-name
   ```

4. **Add navigation** (manual step in shell/app.tsx)

### Build Commands

```bash
# Build specific project
npx nx build ui
npx nx build shell
npx nx build routingTable

# Build all projects
npm run build-all

# Build for production
NODE_ENV=production npx nx build shell
```

### Linting and Testing

```bash
# Lint all projects
npm run lint

# Test specific project
npx nx test ui
npx nx test shell

# Test all projects
npm test
```

## 📁 Project Structure

```
nx-react-microfrontend/
├── apps/
│   ├── shell/                    # Host application
│   │   ├── src/
│   │   │   ├── app/
│   │   │   │   └── app.tsx      # Main app component
│   │   │   └── types/
│   │   │       └── module-federation.d.ts
│   │   └── rspack.config.js     # Module federation config
│   └── routing-table/           # Example remote app
├── libs/
│   └── shared/
│       ├── ui/                  # Shared UI components (shadcn/ui)
│       └── types/               # Shared TypeScript types
├── scripts/
│   ├── create-remote-app.js     # Remote app generator
│   └── interactive-generator.js # Interactive CLI
└── package.json
```

## 🔧 Configuration Files

### Key Configuration Files

- `nx.json` - Nx workspace configuration
- `tsconfig.base.json` - Base TypeScript configuration
- `apps/shell/rspack.config.js` - Module federation host config
- `apps/*/module-federation.config.ts` - Remote app configs
- `libs/shared/ui/components.json` - shadcn/ui configuration

### Port Configuration

Default ports:
- Shell: `4200`
- Routing Table: `4202`
- New remotes: `4203+` (auto-assigned by generator)

## 🚨 Troubleshooting

### Common Issues

1. **Module Federation Errors**:
   - Ensure shell app is running before remotes
   - Check port numbers in configurations
   - Verify TypeScript definitions are updated

2. **shadcn/ui Component Issues**:
   - Run commands from `libs/shared/ui` directory
   - Rebuild UI library after adding components: `npx nx build ui`
   - Check import paths: `@platform/ui`

3. **TypeScript Errors**:
   - Build UI library first: `npx nx build ui`
   - Restart TypeScript server in your IDE
   - Check tsconfig paths are correct

4. **Port Conflicts**:
   - Use different ports for each remote
   - Update rspack.config.js if needed
   - Check no other services are using the ports

### Getting Help

- Check the console for detailed error messages
- Ensure all dependencies are installed: `pnpm install`
- Verify Node.js version is 20+
- Check that all referenced ports are available

## 📚 Additional Resources

- [Nx Documentation](https://nx.dev)
- [Module Federation](https://module-federation.github.io/)
- [shadcn/ui Components](https://ui.shadcn.com/docs/components)
- [React Router](https://reactrouter.com/)
- [Tailwind CSS](https://tailwindcss.com/)

## 🤝 Contributing

1. Create a new remote app using the generator
2. Add shadcn/ui components as needed
3. Follow the established patterns
4. Test your changes thoroughly
5. Update documentation if needed
