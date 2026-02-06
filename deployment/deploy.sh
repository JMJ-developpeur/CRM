#!/bin/bash
set -euo pipefail

# LeadPulse Deployment Script
# Usage: ./deploy.sh [dev|staging|prod]

ENVIRONMENT="${1:-dev}"
PROJECT_DIR="$(cd "$(dirname "$0")/.." && pwd)"

echo "========================================="
echo "  LeadPulse Deployment - ${ENVIRONMENT}"
echo "========================================="

# Validate environment
case "$ENVIRONMENT" in
    dev|staging|prod)
        echo "Deploying to: $ENVIRONMENT"
        ;;
    *)
        echo "Error: Invalid environment '$ENVIRONMENT'"
        echo "Usage: $0 [dev|staging|prod]"
        exit 1
        ;;
esac

cd "$PROJECT_DIR"

# Check .env file
if [ ! -f .env ]; then
    echo "Warning: .env file not found. Copy .env.example to .env and configure it."
    exit 1
fi

# Select compose file
case "$ENVIRONMENT" in
    dev)
        COMPOSE_FILE="docker-compose.yml"
        ;;
    staging)
        COMPOSE_FILE="docker-compose.staging.yml"
        ;;
    prod)
        COMPOSE_FILE="docker-compose.prod.yml"
        ;;
esac

echo ""
echo "Step 1: Building images..."
docker compose -f "$COMPOSE_FILE" build

echo ""
echo "Step 2: Stopping existing containers..."
docker compose -f "$COMPOSE_FILE" down

echo ""
echo "Step 3: Starting services..."
docker compose -f "$COMPOSE_FILE" up -d

echo ""
echo "Step 4: Waiting for health checks..."
sleep 10

# Check backend health
echo "Checking backend health..."
if docker compose -f "$COMPOSE_FILE" exec backend python -c "import urllib.request; urllib.request.urlopen('http://localhost:8000/api/health')" 2>/dev/null; then
    echo "  Backend: healthy"
else
    echo "  Backend: unhealthy (may still be starting)"
fi

echo ""
echo "Step 5: Status"
docker compose -f "$COMPOSE_FILE" ps

echo ""
echo "========================================="
echo "  Deployment complete!"
echo "========================================="

case "$ENVIRONMENT" in
    dev)
        echo "  App: http://localhost"
        echo "  API: http://localhost:8000/api/health"
        ;;
    staging)
        echo "  App: https://staging.leadpulse.example.com"
        ;;
    prod)
        echo "  App: https://leadpulse.example.com"
        ;;
esac
