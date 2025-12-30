#!/bin/bash
set -e

echo "Setting up local development environment..."

# Check for Docker
if ! command -v docker &> /dev/null; then
    echo "Error: Docker is not installed. Please install Docker first."
    exit 1
fi

# Check for Docker Compose
if ! docker compose version &> /dev/null; then
    echo "Error: Docker Compose is not available. Please install Docker Compose."
    exit 1
fi

# Create .env file if it doesn't exist
if [ ! -f .env ]; then
    echo "Creating .env file from .env.example..."
    cp .env.example .env
fi

# Build containers
echo "Building containers..."
docker compose build

# Start database first
echo "Starting database..."
docker compose up -d db

# Wait for database to be ready
echo "Waiting for database to be healthy..."
until docker compose exec db pg_isready -U postgres -d app > /dev/null 2>&1; do
    echo "  Database not ready yet, waiting..."
    sleep 2
done
echo "Database is ready!"

# Run migrations
echo "Running database migrations..."
docker compose run --rm api alembic upgrade head

# Start all services
echo "Starting all services..."
docker compose up -d

echo ""
echo "=========================================="
echo "  Setup complete!"
echo "=========================================="
echo ""
echo "  API:      http://localhost:8000"
echo "  API Docs: http://localhost:8000/docs"
echo "  UI:       http://localhost:3000"
echo ""
echo "  Commands:"
echo "    docker compose up       - Start all services"
echo "    docker compose down     - Stop all services"
echo "    docker compose logs -f  - View logs"
echo ""
