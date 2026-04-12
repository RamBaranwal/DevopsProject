
<p align="center">
   <img src=".github/assets/banner.svg" alt="Inventory App banner" />
</p>

## 🚀 Inventory App — Full-Stack

Welcome! This repo contains a Dockerized full-stack Inventory application (backend + frontend) with a GitHub Actions CI/CD pipeline that builds images and deploys to an EC2 host.

<p align="center">
   <img src=".github/assets/box.svg" alt="Quick start box" />
</p>

**Highlights:**
- ✅ Dockerized backend and frontend
- ✅ GitHub Actions builds & pushes images to Docker Hub
- ✅ SSH deployment that runs a production `docker-compose.yml` on EC2

**Repository structure:**
- `backend/` — Node.js (Express) API + `Dockerfile`
- `frontend/` — Vite + React app + `Dockerfile`
- `.github/workflows/deploy.yml` — CI/CD pipeline

**Required GitHub repository secrets**
- `DOCKER_USERNAME` — Docker Hub username
- `DOCKER_PASSWORD` — Docker Hub password
- `EC2_HOST` — EC2 public IP or hostname
- `EC2_USERNAME` — username for SSH (e.g., `ubuntu`)
- `EC2_SSH_KEY` — private SSH key (new secret; include full key)
- `MONGO_URI` — MongoDB connection string for production

**Local development (quick)**
Backend:
```bash
cd backend
npm install
npm run dev
```

Frontend:
```bash
cd frontend
npm install
npm run dev
```

**Run locally with Docker Compose**
```bash
docker compose up --build
```

**CI/CD & Deployment**
- The workflow `.github/workflows/deploy.yml` builds images and pushes them to Docker Hub, then SSHes into the EC2 host and generates a production `docker-compose.yml` that pulls the images and runs the services.
- Workflow file: [.github/workflows/deploy.yml](.github/workflows/deploy.yml#L1-L200)

**Need more polish?**
- I can add a dedicated `/docs` site, integrate a prettier landing page in the React app, or expand per-service docs. Want me to add colored badges, license info, or a contributors section next?

