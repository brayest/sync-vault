# SYNCVAULT

**Identity. Synchronized. Secured.**

A middleware sync service for security systems that synchronizes users between ZKTeco (biometric) and HikCentral Pro (access control) systems.

![SYNCVAULT Logo](images/logo.png)

## Features

- Real-time user synchronization between security systems
- Audit trail for all sync operations
- Dark-themed security dashboard
- RESTful API for integration
- PostgreSQL database for persistence

## Tech Stack

- **Backend**: FastAPI (Python 3.11)
- **Frontend**: Next.js 15 + React 19 + TypeScript + Tailwind CSS
- **Database**: PostgreSQL 15
- **Containerization**: Docker + Docker Compose

---

## Prerequisites

### All Platforms

- **Docker** (v20.10+)
- **Docker Compose** (v2.0+)
- **Git**

---

## Quick Start

```bash
# Clone the repository
git clone <repository-url>
cd sync-vault

# Run setup script
./setup.sh

# Access the application
# Dashboard: http://localhost:3000
# API Docs:  http://localhost:8000/docs
```

---

## Installation Guide

### macOS

#### 1. Install Docker Desktop

```bash
# Using Homebrew
brew install --cask docker

# Or download from: https://www.docker.com/products/docker-desktop
```

#### 2. Start Docker Desktop

Open Docker Desktop from Applications and wait for it to start.

#### 3. Clone and Run

```bash
git clone <repository-url>
cd sync-vault
./setup.sh
```

---

### Windows (with WSL2)

#### 1. Enable WSL2

Open PowerShell as Administrator:

```powershell
# Enable WSL
wsl --install

# Set WSL2 as default
wsl --set-default-version 2

# Install Ubuntu
wsl --install -d Ubuntu
```

Restart your computer after installation.

#### 2. Install Docker Desktop for Windows

1. Download from: https://www.docker.com/products/docker-desktop
2. Run the installer
3. During installation, ensure "Use WSL 2 instead of Hyper-V" is checked
4. After installation, open Docker Desktop
5. Go to Settings > Resources > WSL Integration
6. Enable integration with your Ubuntu distro
7. Click "Apply & Restart"

#### 3. Setup in Ubuntu WSL

Open Ubuntu terminal from Start menu:

```bash
# Update packages
sudo apt update && sudo apt upgrade -y

# Install Git
sudo apt install -y git

# Clone repository
git clone <repository-url>
cd sync-vault

# Make setup script executable
chmod +x setup.sh

# Run setup
./setup.sh
```

---

### Ubuntu / Debian (Native Linux)

#### 1. Install Docker

```bash
# Update packages
sudo apt update

# Install prerequisites
sudo apt install -y apt-transport-https ca-certificates curl software-properties-common

# Add Docker GPG key
curl -fsSL https://download.docker.com/linux/ubuntu/gpg | sudo gpg --dearmor -o /usr/share/keyrings/docker-archive-keyring.gpg

# Add Docker repository
echo "deb [arch=$(dpkg --print-architecture) signed-by=/usr/share/keyrings/docker-archive-keyring.gpg] https://download.docker.com/linux/ubuntu $(lsb_release -cs) stable" | sudo tee /etc/apt/sources.list.d/docker.list > /dev/null

# Install Docker
sudo apt update
sudo apt install -y docker-ce docker-ce-cli containerd.io docker-compose-plugin

# Add user to docker group (to run without sudo)
sudo usermod -aG docker $USER

# Apply group changes (or logout/login)
newgrp docker
```

#### 2. Clone and Run

```bash
git clone <repository-url>
cd sync-vault
chmod +x setup.sh
./setup.sh
```

---

## Usage

### Start Services

```bash
docker compose up
```

### Start in Background

```bash
docker compose up -d
```

### View Logs

```bash
docker compose logs -f
```

### Stop Services

```bash
docker compose down
```

### Reset Database (removes all data)

```bash
docker compose down -v
./setup.sh
```

---

## Development

### Project Structure

```
sync-vault/
├── api/                    # FastAPI backend
│   ├── app/
│   │   ├── main.py         # API entry point
│   │   ├── config.py       # Settings
│   │   ├── database.py     # DB connection
│   │   ├── models.py       # SQLAlchemy models
│   │   ├── schemas.py      # Pydantic schemas
│   │   └── routers/        # API routes
│   ├── alembic/            # Database migrations
│   ├── Dockerfile
│   └── requirements.txt
├── ui/                     # Next.js frontend
│   ├── src/
│   │   ├── app/            # Pages
│   │   ├── components/     # React components
│   │   └── lib/            # Utilities
│   ├── public/             # Static assets
│   ├── Dockerfile
│   └── package.json
├── images/                 # Brand assets
├── docker-compose.yml
├── setup.sh
└── .env.example
```

### Environment Variables

Copy `.env.example` to `.env` and configure:

```env
# Database
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres
POSTGRES_DB=app
DATABASE_URL=postgresql://postgres:postgres@db:5432/app
```

### API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Health check |
| GET | `/items` | List all synced users |
| POST | `/items` | Create sync record |
| GET | `/items/{id}` | Get sync record |
| DELETE | `/items/{id}` | Delete sync record |

API documentation available at: http://localhost:8000/docs

---

## Troubleshooting

### Docker not running

```bash
# macOS
open -a Docker

# Ubuntu
sudo systemctl start docker

# Windows WSL
# Open Docker Desktop from Start menu
```

### Port already in use

```bash
# Find process using port
lsof -i :3000  # or :8000, :5432

# Kill process
kill -9 <PID>
```

### Permission denied on setup.sh

```bash
chmod +x setup.sh
```

### Database connection failed

```bash
# Check if database is healthy
docker compose ps

# View database logs
docker compose logs db

# Restart services
docker compose down
docker compose up
```

### WSL: Cannot connect to Docker

1. Open Docker Desktop
2. Go to Settings > Resources > WSL Integration
3. Ensure your distro is enabled
4. Click "Apply & Restart"

### Reset everything

```bash
docker compose down -v
docker system prune -a
./setup.sh
```

---

## License

Private - All rights reserved.

---

## Support

For issues and feature requests, contact the development team.
