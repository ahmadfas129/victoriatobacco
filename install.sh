#!/bin/bash

echo "================================================"
echo "Victoria Tobacco - Installation Script"
echo "================================================"
echo ""

echo "[1/5] Installing dependencies..."
npm install

echo ""
echo "[2/5] Copying environment file..."
cp .env.example .env

echo ""
echo "[3/5] Initializing database..."
npm run db:push

echo ""
echo "[4/5] Seeding admin user..."
npm run db:seed

echo ""
echo "================================================"
echo "Installation Complete!"
echo "================================================"
echo ""
echo "Default Admin Credentials:"
echo "Email: admin@victoriatobacco.com"
echo "Password: @Abc123456"
echo ""
echo "To start the development server, run:"
echo "npm run dev"
echo ""
echo "Then visit: http://localhost:3000"
echo "================================================"
