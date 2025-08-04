#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

function createRemoteApp(name, port) {
  const appDir = `apps/${name}`;
  
  // Create directory structure
  const dirs = [
    appDir,
    `${appDir}/src`,
    `${appDir}/src/app`,
    `${appDir}/src/assets`
  ];
  
  dirs.forEach(dir => {
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
  });
  
  // Create package.json
  const packageJson = {
    name: name,
    version: "0.0.1",
    private: true
  };
  fs.writeFileSync(`${appDir}/package.json`, JSON.stringify(packageJson, null, 2));
  
  // Create module-federation.config.ts
  const moduleFederationConfig = `import { ModuleFederationConfig } from '@nx/module-federation';

const config: ModuleFederationConfig = {
  name: '${name}',
  exposes: {
    './Module': './src/remote-entry.ts',
  },
};

/**
 * Nx requires a default export of the config to allow correct resolution of the module federation graph.
 **/
export default config;`;
  fs.writeFileSync(`${appDir}/module-federation.config.ts`, moduleFederationConfig);
  
  // Create rspack.config.ts
  const rspackConfig = `import { NxAppRspackPlugin } from '@nx/rspack/app-plugin.js';
import { NxReactRspackPlugin } from '@nx/rspack/react-plugin.js';
import { ModuleFederationPlugin } from '@module-federation/enhanced/rspack';
import { join } from 'path';

const { getRspackAliases } = require('../../scripts/get-rspack-aliases');

export default {
  output: {
    path: join(__dirname, 'dist'),
    publicPath: 'auto',
  },
  devServer: {
    port: ${port},
    headers: {
      'Access-Control-Allow-Origin': '*',
    },
    historyApiFallback: {
      index: '/index.html',
      disableDotRule: true,
      htmlAcceptHeaders: ['text/html', 'application/xhtml+xml'],
    },
  },
  resolve: {
    alias: getRspackAliases(__dirname),
  },
  plugins: [
    new ModuleFederationPlugin({
      name: '${name}',
      filename: 'remoteEntry.js',
      exposes: {
        './Module': './src/remote-entry.ts',
      },
      shared: {
        react: {
          singleton: true,
          requiredVersion: '^19.0.0',
        },
        'react-dom': {
          singleton: true,
          requiredVersion: '^19.0.0',
        },
        'react-router-dom': {
          singleton: true,
          requiredVersion: '^6.29.0',
        },
      },
      dts: false,
    }),
    new NxAppRspackPlugin({
      tsConfig: './tsconfig.app.json',
      main: './src/main.ts',
      index: './src/index.html',
      baseHref: '/',
      assets: ['./src/favicon.ico', './src/assets'],
      styles: ['./src/styles.css'],
      outputHashing: process.env['NODE_ENV'] === 'production' ? 'all' : 'none',
      optimization: process.env['NODE_ENV'] === 'production',
    }),
    new NxReactRspackPlugin({
      // Uncomment this line if you don't want to use SVGR
      // See: https://react-svgr.com/
      // svgr: false
    }),
  ],
};`;
  fs.writeFileSync(`${appDir}/rspack.config.ts`, rspackConfig);
  
  // Create other config files
  fs.writeFileSync(`${appDir}/rspack.config.prod.ts`, `export default require('./rspack.config');`);
  
  // Create tsconfig files
  const tsconfig = {
    "compilerOptions": {
      "baseUrl": "."
    },
    "files": [],
    "include": [],
    "references": [
      {
        "path": "../../libs/shared/ui"
      },
      {
        "path": "./tsconfig.app.json"
      },
      {
        "path": "./tsconfig.spec.json"
      }
    ],
    "extends": "../../tsconfig.base.json"
  };
  fs.writeFileSync(`${appDir}/tsconfig.json`, JSON.stringify(tsconfig, null, 2));
  
  const tsconfigApp = {
    "extends": "../../tsconfig.base.json",
    "compilerOptions": {
      "outDir": "dist",
      "tsBuildInfoFile": "dist/tsconfig.app.tsbuildinfo",
      "jsx": "react-jsx",
      "lib": ["dom"],
      "types": [
        "node",
        "@nx/react/typings/cssmodule.d.ts",
        "@nx/react/typings/image.d.ts"
      ],
      "rootDir": "src",
      "baseUrl": ".",
      "paths": {
        "@platform/shared-types": ["../../libs/shared/types/src/index.ts"],
        "@platform/ui": ["../../dist/libs/shared/ui/src/index.d.ts"],
        "@platform/ui/*": ["../../dist/libs/shared/ui/src/*"],
        "@platform/ui/styles/global.css": [
          "../../dist/libs/shared/ui/styles/global.css"
        ]
      }
    },
    "exclude": [
      "out-tsc",
      "dist",
      "src/**/*.spec.ts",
      "src/**/*.test.ts",
      "src/**/*.spec.tsx",
      "src/**/*.test.tsx",
      "src/**/*.spec.js",
      "src/**/*.test.js",
      "src/**/*.spec.jsx",
      "src/**/*.test.jsx",
      "eslint.config.js",
      "eslint.config.cjs",
      "eslint.config.mjs"
    ],
    "include": ["src/**/*.js", "src/**/*.jsx", "src/**/*.ts", "src/**/*.tsx"],
    "references": [
      {
        "path": "../../libs/shared/ui/tsconfig.lib.json"
      }
    ]
  };
  fs.writeFileSync(`${appDir}/tsconfig.app.json`, JSON.stringify(tsconfigApp, null, 2));
  
  const tsconfigSpec = {
    "extends": "../../tsconfig.base.json",
    "compilerOptions": {
      "outDir": "dist",
      "tsBuildInfoFile": "dist/tsconfig.spec.tsbuildinfo",
      "jsx": "react-jsx",
      "lib": ["dom"],
      "types": [
        "jest",
        "node",
        "@nx/react/typings/cssmodule.d.ts",
        "@nx/react/typings/image.d.ts"
      ],
      "rootDir": "src",
      "baseUrl": ".",
      "paths": {
        "@platform/shared-types": ["../../libs/shared/types/src/index.ts"],
        [`${name}/Module`]: [`../${name}/src/remote-entry.ts`],
        "@platform/ui": ["../../dist/libs/shared/ui/src/index.d.ts"],
        "@platform/ui/*": ["../../dist/libs/shared/ui/src/lib/*"]
      }
    },
    "exclude": [
      "out-tsc",
      "dist",
      "jest.config.ts",
      "eslint.config.js",
      "eslint.config.cjs",
      "eslint.config.mjs"
    ],
    "include": [
      "src/**/*.ts",
      "src/**/*.tsx",
      "src/**/*.js",
      "src/**/*.jsx",
      "src/**/*.spec.ts",
      "src/**/*.test.ts",
      "src/**/*.spec.tsx",
      "src/**/*.test.tsx",
      "src/**/*.spec.js",
      "src/**/*.test.js",
      "src/**/*.spec.jsx",
      "src/**/*.test.jsx"
    ]
  };
  fs.writeFileSync(`${appDir}/tsconfig.spec.json`, JSON.stringify(tsconfigSpec, null, 2));
  
  // Create jest.config.ts
  const jestConfig = `export default {
  displayName: '${name}',
  preset: '../jest.preset.js',
  transform: {
    '^(?!.*\\\\.(js|jsx|ts|tsx|css|json)$)': '@nx/react/plugins/jest',
    '^.+\\\\.[tj]sx?$': ['babel-jest', { presets: ['@nx/react/babel'] }],
  },
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx'],
  coverageDirectory: 'test-output/jest/coverage',
};`;
  fs.writeFileSync(`${appDir}/jest.config.ts`, jestConfig);
  
  // Create eslint.config.mjs
  const eslintConfig = `import baseConfig from '../../eslint.config.mjs';

export default [
  ...baseConfig,
  {
    files: ['**/*.ts', '**/*.tsx', '**/*.js', '**/*.jsx'],
    rules: {},
  },
  {
    files: ['**/*.ts', '**/*.tsx'],
    rules: {},
  },
  {
    files: ['**/*.js', '**/*.jsx'],
    rules: {},
  },
];`;
  fs.writeFileSync(`${appDir}/eslint.config.mjs`, eslintConfig);
  
  // Create src files
  fs.writeFileSync(`${appDir}/src/main.ts`, `import('./bootstrap');`);
  
  const bootstrap = `import { StrictMode } from 'react';
import * as ReactDOM from 'react-dom/client';
import App from './app/app';
import './styles.css';
import '@platform/ui/styles/global.css';

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);
root.render(
  <StrictMode>
    <App />
  </StrictMode>
);`;
  fs.writeFileSync(`${appDir}/src/bootstrap.tsx`, bootstrap);
  
  fs.writeFileSync(`${appDir}/src/remote-entry.ts`, `export { default } from './app/app';`);
  
  const styles = `/* You can add global styles to this file, and also import other style files */
body {
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
    'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
    sans-serif;
}`;
  fs.writeFileSync(`${appDir}/src/styles.css`, styles);
  
  const indexHtml = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>${name}</title>
    <base href="/" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <link rel="icon" type="image/x-icon" href="favicon.ico" />
  </head>
  <body>
    <div id="root"></div>
  </body>
</html>`;
  fs.writeFileSync(`${appDir}/src/index.html`, indexHtml);
  
  // Create app component
  const appComponent = `import { useState } from 'react';
import { Button } from '@platform/ui';

export function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900">
      <div className="p-8 bg-white dark:bg-gray-800 rounded-lg shadow-lg">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
          ${name} Remote App
        </h1>
        
        <div className="text-center">
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-4">
            Counter: <span className="font-bold text-blue-600 dark:text-blue-400">{count}</span>
          </p>
          
          <div className="flex gap-4 justify-center">
            <Button onClick={() => setCount(count - 1)} variant="outline">
              Decrease
            </Button>
            
            <Button onClick={() => setCount(count + 1)}>
              Increase
            </Button>
            
            <Button onClick={() => setCount(0)} variant="destructive">
              Reset
            </Button>
          </div>
        </div>
        
        <p className="mt-6 text-sm text-gray-500 dark:text-gray-400 text-center">
          This is a remote microfrontend application generated with our custom generator.
        </p>
      </div>
    </div>
  );
}

export default App;`;
  fs.writeFileSync(`${appDir}/src/app/app.tsx`, appComponent);
  
  // Copy favicon
  try {
    fs.copyFileSync('apps/routing-table/src/favicon.ico', `${appDir}/src/favicon.ico`);
  } catch (err) {
    console.warn('Could not copy favicon.ico');
  }
  
  // Create .gitkeep for assets
  fs.writeFileSync(`${appDir}/src/assets/.gitkeep`, '# This file ensures the assets directory is tracked by git');
  
  return appDir;
}

function updateProjectConfiguration(name, port) {
  // Update tsconfig.json
  const tsconfigPath = 'tsconfig.json';
  const tsconfig = JSON.parse(fs.readFileSync(tsconfigPath, 'utf-8'));
  
  if (!tsconfig.references) {
    tsconfig.references = [];
  }
  
  const projectRef = { path: `./apps/${name}` };
  if (!tsconfig.references.find(ref => ref.path === projectRef.path)) {
    tsconfig.references.push(projectRef);
  }
  
  fs.writeFileSync(tsconfigPath, JSON.stringify(tsconfig, null, 2));
  
  // Update shell rspack config
  const shellConfigPath = 'apps/shell/rspack.config.js';
  if (fs.existsSync(shellConfigPath)) {
    let shellConfig = fs.readFileSync(shellConfigPath, 'utf-8');
    const remoteEntry = `'${name}': '${name}@http://localhost:${port}/remoteEntry.js'`;
    
    // Find the remotes section and add the new remote
    shellConfig = shellConfig.replace(
      /remotes: \{([^}]*)\}/s,
      (match, remotes) => {
        // Clean up any existing double commas and extra whitespace
        let cleanRemotes = remotes
          .replace(/,,+/g, ',')  // Remove double commas
          .replace(/,\s*,/g, ',') // Remove comma followed by whitespace and comma
          .trim();
        
        // Remove trailing comma if exists
        if (cleanRemotes.endsWith(',')) {
          cleanRemotes = cleanRemotes.slice(0, -1);
        }
        
        // Check if this remote already exists
        if (cleanRemotes && !cleanRemotes.includes(`'${name}':`)) {
          return `remotes: {
        ${cleanRemotes},
        ${remoteEntry}
      }`;
        } else if (!cleanRemotes) {
          return `remotes: {
        ${remoteEntry}
      }`;
        }
        return match;
      }
    );
    
    fs.writeFileSync(shellConfigPath, shellConfig);
  }
  
  // Update shell types
  const shellTypesPath = 'apps/shell/src/types/module-federation.d.ts';
  if (fs.existsSync(shellTypesPath)) {
    let shellTypes = fs.readFileSync(shellTypesPath, 'utf-8');
    const newTypeDeclaration = `
declare module '${name}/Module' {
  import { ComponentType } from 'react';
  const Module: ComponentType<any>;
  export default Module;
}`;
    
    if (!shellTypes.includes(`${name}/Module`)) {
      shellTypes += newTypeDeclaration;
      fs.writeFileSync(shellTypesPath, shellTypes);
    }
  }
  
  // Create project.json
  const projectJson = {
    "name": name,
    "$schema": "../node_modules/nx/schemas/project-schema.json",
    "sourceRoot": `apps/${name}/src`,
    "projectType": "application",
    "tags": [],
    "targets": {
      "serve": {
        "options": {
          "port": port
        },
        "dependsOn": ["typecheck"]
      },
      "build": {
        "dependsOn": ["^build", "typecheck"]
      }
    }
  };
  
  fs.writeFileSync(`apps/${name}/project.json`, JSON.stringify(projectJson, null, 2));
}

// Main execution
const args = process.argv.slice(2);
const name = args[0];
const port = parseInt(args[1]) || 4203;

if (!name) {
  console.error('Usage: node scripts/create-remote-app.js <name> [port]');
  process.exit(1);
}

console.log(`🔧 Creating remote app "${name}" on port ${port}...`);

try {
  const appDir = createRemoteApp(name, port);
  updateProjectConfiguration(name, port);
  
  console.log(`✅ Remote app "${name}" created successfully!`);
  console.log(`📁 Location: ${appDir}`);
  console.log(`🌐 Port: ${port}`);
  console.log('');
  console.log('📋 Next steps:');
  console.log('1. Build the shared UI library: npx nx build ui');
  console.log('2. Start the shell app: npx nx serve shell');
  console.log(`3. Start your new remote app: npx nx serve ${name}`);
  console.log('4. Visit http://localhost:4200 to see your app integrated in the shell');
  
} catch (error) {
  console.error('❌ Error creating remote app:', error.message);
  process.exit(1);
} 