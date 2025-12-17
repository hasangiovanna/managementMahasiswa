#!/bin/bash
# Script untuk restart server dengan clean cache

echo "🔄 Restarting Development Server..."
echo ""

# Step 1: Clear Vite cache
echo "1️⃣  Clearing Vite cache..."
rm -rf node_modules/.vite
echo "   ✅ Cache cleared!"
echo ""

# Step 2: Start development server
echo "2️⃣  Starting development server..."
echo "   Running: npm run dev"
echo ""
npm run dev
