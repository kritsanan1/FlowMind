
#!/bin/bash

echo "🚀 Setting up 1FLOW.CSM development environment..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node --version | cut -d'.' -f1 | sed 's/v//')
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "❌ Node.js version 18+ is required. Current version: $(node --version)"
    exit 1
fi

echo "✅ Node.js $(node --version) detected"

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Check if .env exists
if [ ! -f ".env" ]; then
    echo "📝 Creating .env file from example..."
    cp .env.example .env
    echo "⚠️  Please configure your environment variables in .env file"
else
    echo "✅ .env file already exists"
fi

# Run TypeScript check
echo "🔍 Running TypeScript check..."
npm run check

# Check database connection (if configured)
echo "🗄️  Setting up database..."
if npm run db:push; then
    echo "✅ Database schema updated successfully"
else
    echo "⚠️  Database setup failed - please check your DATABASE_URL"
fi

echo "🎉 Setup complete! Run 'npm run dev' to start development server"
echo "📚 See SETUP.md for detailed documentation"
