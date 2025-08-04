#!/bin/bash

# Build UI library types
echo "Building UI library..."
npx nx build ui

# Create expected type files structure
echo "Creating type files structure..."
mkdir -p libs/shared/ui/dist
cp dist/libs/shared/ui/src/index.d.ts libs/shared/ui/dist/index.d.ts
cp -r dist/libs/shared/ui/src/lib libs/shared/ui/dist/

echo "✅ UI library types ready!" 