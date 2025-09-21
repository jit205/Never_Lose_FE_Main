#!/bin/bash

# Production Deployment Script for Product Recovery Pro
# This script handles deployment to production for Shopify App Store

set -e  # Exit on any error

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Configuration
APP_NAME="Product Recovery Pro"
APP_HANDLE="never-lose"
ENVIRONMENT="production"
TIMESTAMP=$(date +"%Y%m%d_%H%M%S")

echo -e "${BLUE}🚀 Starting production deployment for ${APP_NAME}${NC}"
echo -e "${BLUE}Timestamp: ${TIMESTAMP}${NC}"
echo -e "${BLUE}Environment: ${ENVIRONMENT}${NC}"

# Function to print colored output
print_status() {
    echo -e "${GREEN}✅ $1${NC}"
}

print_warning() {
    echo -e "${YELLOW}⚠️  $1${NC}"
}

print_error() {
    echo -e "${RED}❌ $1${NC}"
}

# Check prerequisites
echo -e "\n${BLUE}🔍 Checking prerequisites...${NC}"

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    print_error "Node.js is not installed"
    exit 1
fi
print_status "Node.js found: $(node --version)"

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    print_error "npm is not installed"
    exit 1
fi
print_status "npm found: $(npm --version)"

# Check if Shopify CLI is installed
if ! command -v shopify &> /dev/null; then
    print_error "Shopify CLI is not installed"
    exit 1
fi
print_status "Shopify CLI found: $(shopify version)"

# Check if git is installed
if ! command -v git &> /dev/null; then
    print_error "git is not installed"
    exit 1
fi
print_status "git found: $(git --version)"

# Check environment variables
echo -e "\n${BLUE}🔍 Checking environment variables...${NC}"

required_vars=("SHOPIFY_API_KEY" "SHOPIFY_API_SECRET" "DATABASE_URL" "BACKEND_API_URL")
missing_vars=()

for var in "${required_vars[@]}"; do
    if [ -z "${!var}" ]; then
        missing_vars+=("$var")
    fi
done

if [ ${#missing_vars[@]} -ne 0 ]; then
    print_error "Missing required environment variables: ${missing_vars[*]}"
    exit 1
fi
print_status "All required environment variables are set"

# Pre-deployment checks
echo -e "\n${BLUE}🔍 Running pre-deployment checks...${NC}"

# Check if we're on main branch
current_branch=$(git branch --show-current)
if [ "$current_branch" != "main" ]; then
    print_warning "Not on main branch (current: $current_branch)"
    read -p "Continue anyway? (y/N): " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        print_error "Deployment cancelled"
        exit 1
    fi
fi

# Check for uncommitted changes
if [ -n "$(git status --porcelain)" ]; then
    print_warning "There are uncommitted changes in the repository"
    git status --short
    read -p "Continue anyway? (y/N): " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        print_error "Deployment cancelled"
        exit 1
    fi
fi

# Check if tests pass
echo -e "\n${BLUE}🧪 Running tests...${NC}"
if npm test; then
    print_status "All tests passed"
else
    print_error "Tests failed"
    exit 1
fi

# Build the application
echo -e "\n${BLUE}🏗️  Building application...${NC}"
if npm run build; then
    print_status "Application built successfully"
else
    print_error "Build failed"
    exit 1
fi

# Database migration
echo -e "\n${BLUE}🗄️  Running database migrations...${NC}"
if npx prisma migrate deploy; then
    print_status "Database migrations completed"
else
    print_error "Database migrations failed"
    exit 1
fi

# Generate Prisma client
echo -e "\n${BLUE}🔧 Generating Prisma client...${NC}"
if npx prisma generate; then
    print_status "Prisma client generated"
else
    print_error "Prisma client generation failed"
    exit 1
fi

# Deploy to Shopify
echo -e "\n${BLUE}🚀 Deploying to Shopify...${NC}"
if shopify app deploy; then
    print_status "App deployed to Shopify successfully"
else
    print_error "Shopify deployment failed"
    exit 1
fi

# Verify deployment
echo -e "\n${BLUE}🔍 Verifying deployment...${NC}"
if shopify app info; then
    print_status "Deployment verification successful"
else
    print_warning "Could not verify deployment"
fi

# Post-deployment tasks
echo -e "\n${BLUE}🔧 Running post-deployment tasks...${NC}"

# Create deployment tag
git tag -a "deploy-${ENVIRONMENT}-${TIMESTAMP}" -m "Production deployment ${TIMESTAMP}"
print_status "Created deployment tag: deploy-${ENVIRONMENT}-${TIMESTAMP}"

# Update deployment log
echo "[${TIMESTAMP}] Production deployment completed successfully" >> deployment.log
print_status "Updated deployment log"

# Send deployment notification (if configured)
if [ -n "$SLACK_WEBHOOK_URL" ]; then
    echo -e "\n${BLUE}📢 Sending deployment notification...${NC}"
    curl -X POST -H 'Content-type: application/json' \
        --data "{\"text\":\"🚀 ${APP_NAME} has been deployed to production successfully!\"}" \
        "$SLACK_WEBHOOK_URL"
    print_status "Deployment notification sent"
fi

# Final status
echo -e "\n${GREEN}🎉 Production deployment completed successfully!${NC}"
echo -e "${BLUE}App: ${APP_NAME}${NC}"
echo -e "${BLUE}Handle: ${APP_HANDLE}${NC}"
echo -e "${BLUE}Timestamp: ${TIMESTAMP}${NC}"
echo -e "${BLUE}Environment: ${ENVIRONMENT}${NC}"

# Health check reminder
echo -e "\n${YELLOW}⚠️  Remember to:${NC}"
echo -e "${YELLOW}  • Monitor the app for any issues${NC}"
echo -e "${YELLOW}  • Check error logs and metrics${NC}"
echo -e "${YELLOW}  • Verify all features are working${NC}"
echo -e "${YELLOW}  • Test the app in a production store${NC}"

echo -e "\n${GREEN}✅ Deployment script completed successfully!${NC}"
