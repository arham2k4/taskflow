# TaskFlow

A beginner-friendly **Full Stack + DevOps** project: a task management app (register, login, create/update/delete/complete tasks, dashboard) deployed with Docker, Terraform, GitHub Actions, Kubernetes, Helm, Prometheus and Grafana.

## Architecture

```mermaid
flowchart LR
    U[User Browser] --> F[Frontend<br/>React + Nginx]
    F -->|REST + JWT| B[Backend<br/>Node.js + Express]
    B -->|SQL| D[(PostgreSQL)]

    subgraph CI/CD
      G[GitHub] --> A[GitHub Actions]
      A --> R[GHCR images]
    end

    R -->|SSH deploy| E[AWS EC2<br/>Docker Compose<br/>Terraform-provisioned]
    R -->|pull| K[Minikube<br/>Helm chart]

    K --> P[Prometheus]
    P --> GR[Grafana]
```

## Tech Stack

| Layer | Tools |
|---|---|
| Frontend | React, Vite, Tailwind CSS |
| Backend | Node.js, Express, JWT, bcrypt |
| Database | PostgreSQL |
| Containers | Docker, Docker Compose |
| Cloud | AWS EC2, Elastic IP, Security Groups |
| IaC | Terraform |
| CI/CD | GitHub Actions, GitHub Container Registry |
| Orchestration | Kubernetes (Minikube), Helm |
| Monitoring | Prometheus, Grafana (kube-prometheus-stack) |

## Features

- User registration and login (JWT authentication, bcrypt password hashing)
- Create, update, delete and complete tasks (each user sees only their own tasks)
- Dashboard with total / completed / pending stats

## Repository Structure

```
taskflow/
├── frontend/            React app + Dockerfile + nginx.conf
├── backend/             Express API + Dockerfile
├── database/            init.sql (schema)
├── terraform/           EC2, security group, key pair, Elastic IP
├── k8s/                 Plain Kubernetes manifests
├── helm/taskflow/       Helm chart
├── monitoring/          Prometheus + Grafana values
├── docs/screenshots/    Screenshots
├── .github/workflows/   CI, Docker Publish, Deploy
├── docker-compose.yml        Local development
├── docker-compose.prod.yml   Production (GHCR images)
└── .env.example
```

## Run Locally (Docker Compose)

```bash
git clone https://github.com/arham2k4/taskflow.git
cd taskflow
cp .env.example .env      # then set real values
docker compose up -d --build
```

Frontend: http://localhost:3000 | API: http://localhost:5000/api/health

## Deploy on Kubernetes (Minikube + Helm)

```bash
minikube start --driver=docker --cpus=2 --memory=3500
docker build -t taskflow-frontend:k8s --build-arg VITE_API_URL=http://localhost:5000/api ./frontend
minikube image load taskflow-frontend:k8s
helm install taskflow helm/taskflow -n taskflow-helm --create-namespace \
  --set secret.dbPassword=<password> --set secret.jwtSecret=<secret>
kubectl port-forward -n taskflow-helm svc/backend 5000:5000
kubectl port-forward -n taskflow-helm svc/frontend 3000:3000
```

## Monitoring

```bash
helm repo add prometheus-community https://prometheus-community.github.io/helm-charts
helm install monitoring prometheus-community/kube-prometheus-stack \
  -n monitoring --create-namespace -f monitoring/values.yaml
kubectl port-forward -n monitoring svc/monitoring-grafana 3001:80
```

## Infrastructure (Terraform)

```bash
cd terraform
terraform init
terraform plan
terraform apply
```

Creates an EC2 instance (Ubuntu 24.04, Docker installed via user_data), a security group, an SSH key pair and an Elastic IP.

## CI/CD

- **CI**: lint, build and syntax check on every push and pull request
- **Docker Publish**: builds backend and frontend images and pushes them to GHCR
- **Deploy**: SSHes into EC2 and runs `docker compose pull && up -d`

> Note: the Deploy job connects to EC2 over SSH. Port 22 is kept closed by default and opened only temporarily for deploys. Planned fix: AWS SSM or a self-hosted runner.

## Screenshots

### Application dashboard
![Dashboard](docs/screenshots/app-dashboard.png)

### CI/CD pipeline (GitHub Actions)
![GitHub Actions](docs/screenshots/github-actions.png)

### Helm releases
![Helm](docs/screenshots/helm-list.png)

### Monitoring (Grafana)
![Grafana CPU](docs/screenshots/grafana-cpu.png)
![Grafana Memory](docs/screenshots/grafana-memory.png)
![Grafana Network](docs/screenshots/grafana-network.png)
![Grafana Storage](docs/screenshots/grafana-storage.png)

## Security Notes

- Secrets live in `.env`, GitHub Secrets and Kubernetes Secrets, never in Git
- Database port is not exposed to the internet
- SSH is restricted by security group (opened temporarily only for CI deploy)

## Known Limitations and Future Upgrades

- Deploy job needs SSH port 22 open; next step is AWS SSM or a self-hosted runner
- Frontend API URL is baked at build time
- Planned: AWS EKS, remote Terraform state (S3), resource limits, security scanning, logging and alerting, high availability