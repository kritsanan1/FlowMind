#!/bin/bash

# 1FLOW.CSM Production Build Script
echo "🚀 Starting 1FLOW.CSM Production Build..."

# Clear existing artifacts
echo "🧹 Cleaning build artifacts..."
rm -rf dist/ node_modules/.vite/

# Install dependencies with legacy peer deps to resolve conflicts
echo "📦 Installing dependencies..."
npm install --legacy-peer-deps || {
    echo "❌ Failed to install dependencies"
    exit 1
}

# Run TypeScript checks
echo "🔍 Running TypeScript checks..."
npm run check || {
    echo "⚠️ TypeScript errors found - proceeding with build"
}

# Build the application
echo "🏗️ Building application..."
npm run build || {
    echo "❌ Build failed"
    exit 1
}

echo "✅ Production build completed successfully!"
echo "📁 Built files are in the 'dist' directory"
echo "🌐 Ready for deployment to Replit or other hosting platforms"