#!/bin/bash

# Exit on error
set -e

# Restore any local changes
git restore .

# Pull latest changes
git pull

# Install dependencies
pnpm install

# Build the application
pnpm build

# Restart the application using PM2
pm2 restart panelhub || pm2 start npm --name "panelhub" -- start

echo "✅ Deployment completed successfully!"
