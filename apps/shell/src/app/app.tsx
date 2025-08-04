// Uncomment this line to use CSS modules
// import styles from './app.module.css';
import { Route, Routes, Link } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import { Button, Checkbox, Label } from '@platform/ui';
import { ThemeProvider } from './providers/theme-provider';
import { ThemeToggle } from './components/theme-toggle';
// Lazy load remote component
const RoutingTableModule = lazy(() => import('routingTable/Module'));

export function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <div className="container max-w-4xl mx-auto p-8">
        <header className="flex justify-between items-center mb-6">
          <h1 className="text-4xl font-bold text-red-500">
            <span role="img" aria-label="rocket emoji">
              🚀
            </span>{' '}
            NX Shell
          </h1>
          <ThemeToggle />
        </header>

        {/* Shadcn UI Components Demo */}
        <div className="mb-8 p-6 border border-gray-200 rounded-lg">
          <h2 className="text-2xl font-bold mb-4">Shadcn UI Components</h2>

          <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive bg-secondary text-secondary-foreground shadow-xs hover:bg-secondary/80 h-9 px-4 py-2 has-[>svg]:px-3">
            Test
          </button>
          {/* <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive bg-destructive text-white shadow-xs hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60 h-9 px-4 py-2 has-[>svg]:px-3">sd</button> */}
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold mb-2">Button Variants:</h3>
              <div className="flex flex-wrap gap-2">
                <Button>Default</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="destructive">Destructive</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="link">Link</Button>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-2">Button Sizes:</h3>
              <div className="flex flex-wrap gap-2 items-center">
                <Button size="sm">Small</Button>
                <Button size="default">Default</Button>
                <Button size="lg">Large</Button>
              </div>
            </div>
          </div>
          <div className="mt-3 flex items-center gap-3">
            <Checkbox id="terms" />
            <Label htmlFor="terms">Accept terms and conditions</Label>
          </div>
        </div>

        <nav className="mb-8">
          <ul className="nav-list flex gap-6">
            <li>
              <Link
                to="/"
                className="nav-link text-blue-600 hover:text-blue-800 hover:underline"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/routing-table"
                className="nav-link text-blue-600 hover:text-blue-800 hover:underline"
              >
                Routing Table
              </Link>
            </li>
            <li>
              <Link
                to="/page-2"
                className="nav-link text-blue-600 hover:text-blue-800 hover:underline"
              >
                Page 2
              </Link>
            </li>
          </ul>
        </nav>

        <Routes>
          <Route
            path="/"
            element={
              <div className="card bg-white p-6 rounded-lg shadow-sm mb-4 dark:bg-black">
                <h2 className="card-title text-2xl font-semibold mb-4 dark:text-white">
                  Home Page
                </h2>
                <p className="mb-4 text-gray-600">
                  This is the shell application.
                </p>
                <Link
                  to="/routing-table"
                  className="nav-link text-blue-600 hover:text-blue-800 hover:underline"
                >
                  Go to Routing Table (Remote App)
                </Link>
              </div>
            }
          />
          <Route
            path="/routing-table"
            element={
              <Suspense
                fallback={
                  <div className="p-4 text-center text-gray-600">
                    Loading Routing Table...
                  </div>
                }
              >
                <RoutingTableModule />
              </Suspense>
            }
          />
          <Route
            path="/page-2"
            element={
              <div className="card bg-white p-6 rounded-lg shadow-sm mb-4 dark:bg-black">
                <h2 className="card-title text-2xl font-semibold mb-4 dark:text-white">
                  Page 2
                </h2>
                <Link
                  to="/"
                  className="nav-link text-blue-600 hover:text-blue-800 hover:underline"
                >
                  Click here to go back to root page.
                </Link>
              </div>
            }
          />
        </Routes>
      </div>
    </ThemeProvider>
  );
}

export default App;
