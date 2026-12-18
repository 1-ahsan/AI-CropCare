# 🌱 AI CropCare — Your Personal AI Agronomist

An AI-powered agricultural platform designed to help farmers and growers in Pakistan manage their crops from planting to harvesting.

## 🔗 Project Links

### ⚙️ AI CropCare — DevOps Project

The extended DevOps implementation of AI CropCare, featuring Docker, Kubernetes, CI/CD automation, monitoring, and centralized logging.

- **Live Application:** [AI CropCare](http://3.25.165.5:30080/)
- **DevOps Demo Video:** [Watch Demo](https://1drv.ms/v/c/25aaa2381620a0e6/IQC0CIpMQ3SJTpk2ppMcA7-LARWlN7Rx6PI0opLWPQgZafU?e=u1QdLK)
- **Technical Documentation:** [Document](https://1drv.ms/b/c/25aaa2381620a0e6/IQBbdRfHETk4S5rwB0eIFB2-AeRkXk_Dvq23d2E46XlI6j8?e=fZIsYP)
- **Monitoring Dashboard:** Coming soon

### 🌾 Bno Kabil Competition Project

The original AI CropCare application developed for the Bno Kabil competition.

- **Live Application:** [AI CropCare](https://ai-cropcare-production.up.railway.app/)
- **Competition Demo Video:** [Watch Demo](https://drive.google.com/file/d/1a6z6Zw_q5P6fFsbhDRGrPMCzh3GGH61k/view?usp=sharing)
- **Competition Presentation:** [View Presentation](https://drive.google.com/file/d/1sXqWghWJIU25F3zCsgiHOoYLZfBXI7Pr/view?usp=sharing)

## 🌾 The Problem

Pakistani farmers switching from traditional crops (wheat and rice) to high-value horticulture (strawberries, broccoli, dragon fruit) face significant challenges. They often rely on generic, conflicting, or delayed advice from distant nurseries and internet searches. Traditional knowledge does not always apply to different soil and environmental conditions, leading to crop losses and financial strain.

## 💡 The Solution

AI CropCare acts as a personal AI agronomist that supports farmers throughout the crop lifecycle. It provides practical farming guidance based on crop type, location, soil, irrigation method, and planting date.

Developed as part of the Bno Kabil project, this solution focuses on accessibility, usability, and real-world agricultural impact.

## ✨ Key Features

- **📅 Smart Farming Care Plan:** Generates a stage-wise crop lifecycle timeline based on farm parameters, including crop, location, soil type, irrigation method, and planting date.
- **🩺 Visual Crop Doctor:** Allows farmers to upload crop images for AI-assisted disease and pest analysis, including severity assessment and recommended precautions.
- **🗣 Voice-First Multilingual Assistant:** Supports voice interaction in Urdu, Punjabi, and English using browser speech recognition.
- **🔊 Native Text-to-Speech:** Reads care plans, diagnoses, and chat responses aloud.
- **🛡 Offline Fallback:** Provides localized fallback data when the AI service is unavailable or API usage limits are reached.
- **🎨 Visual Interface:** Uses visual selectors, color-coded alerts, and an accessible interface designed for ease of use.

## 🛠 Technology Stack

| Area                     | Technologies                                 |
| ------------------------ | -------------------------------------------- |
| Frontend                 | HTML5, CSS3, Vanilla JavaScript              |
| Backend                  | Node.js, Express.js                          |
| AI Integration           | Google Gen AI SDK, Gemini                    |
| Database / Data Handling | Application-specific data and fallback logic |
| Containerization         | Docker                                       |
| Orchestration            | Kubernetes, Minikube                         |
| CI/CD                    | GitHub Actions                               |
| Container Registry       | GitHub Container Registry (GHCR)             |
| Metrics                  | Prometheus, prom-client                      |
| Dashboards               | Grafana                                      |
| Log Aggregation          | Loki                                         |
| Log Collection           | Grafana Alloy                                |
| Browser APIs             | Web Speech API                               |

## 🏗 DevOps & Deployment Architecture

AI CropCare has been containerized and deployed on a local Kubernetes cluster using Minikube. Its DevOps implementation includes automated CI/CD, container image publishing, application health checks, resource management, metrics collection, alerting, and centralized logging.

### 1. Docker Containerization

The application uses a multi-stage Dockerfile based on Node.js 22 Alpine.

- Separates dependency installation from the production image.
- Installs production dependencies using `npm ci --omit=dev`.
- Uses a non-root Node.js user for improved container security.
- Exposes application port `3000`.
- Uses a lightweight production image.

Build the image locally:

```bash
docker build -t ai-cropcare:test .
```

### 2. Kubernetes Deployment

The application is deployed on Minikube using Kubernetes Deployment, Service, ConfigMap, and Ingress resources.

**Deployment configuration:**

| Configuration  | Value    |
| -------------- | -------- |
| Replicas       | 2        |
| Container Port | 3000     |
| Service Type   | NodePort |
| NodePort       | 30080    |
| CPU Request    | 100m     |
| CPU Limit      | 500m     |
| Memory Request | 128Mi    |
| Memory Limit   | 512Mi    |

Additional deployment features:

- Readiness and liveness probes using `/health`.
- Environment configuration through ConfigMaps and Kubernetes Secrets.
- NGINX Ingress routing using `cropcare.local`.
- Container images pulled from GitHub Container Registry.

### 3. GitHub Actions CI/CD Pipeline

The project uses GitHub Actions to automate code validation, testing, Docker image building, and publishing.

Workflow file: `.github/workflows/cicd.yml`

**Continuous Integration (CI)**

Triggered by pushes and pull requests targeting the `master` branch.

Pipeline steps:

1. Checkout repository.
2. Set up Node.js 22.
3. Install dependencies using `npm ci`.
4. Run ESLint.
5. Execute automated tests using `npm test`.
6. Build the Docker image.

**Continuous Delivery (CD)**

After successful CI, pushes to `master` trigger the publishing job.

- Authenticates with GitHub Container Registry.
- Builds the production Docker image.
- Publishes two image tags:
  - `ghcr.io/1-ahsan/ai-cropcare:latest`
  - `ghcr.io/1-ahsan/ai-cropcare:<short-commit-sha>`

This provides versioned container images associated with their source commits.

### 4. Monitoring & Observability

The Kubernetes environment includes a monitoring and logging stack.

**Prometheus — Metrics Collection**

- Collects application HTTP metrics through the `/metrics` endpoint.
- Collects Kubernetes container CPU and memory metrics.
- Evaluates configured alert rules.

**Grafana — Monitoring Dashboards**

- Visualizes application metrics.
- Displays CPU and memory usage.
- Provides access to centralized application logs through Loki.

**Loki — Log Aggregation**

- Stores application and Kubernetes pod logs.
- Supports log queries through Grafana.

**Grafana Alloy — Log Collection**

- Automatically discovers Kubernetes pods.
- Collects container logs.
- Adds namespace, pod, container, and application labels.
- Forwards collected logs to Loki.

### 5. Prometheus Alerting

Three application monitoring rules have been configured:

| Alert                | Condition                                              | Duration  |
| -------------------- | ------------------------------------------------------ | --------- |
| HighHTTP5xxErrorRate | HTTP 5xx error rate exceeds 5%                         | 2 minutes |
| HighCPUUsage         | Container CPU usage exceeds 400m                       | 2 minutes |
| HighMemoryUsage      | Container memory usage exceeds approximately 409.6 MiB | 2 minutes |

These thresholds correspond to 80% of the configured CPU and memory limits for the application container.

Alert rules are maintained in:

`monitoring/prometheus/alert-rules.yml`

## 🧪 Testing & Verification

The DevOps implementation has been tested in the local Minikube environment.

Verified activities include:

- Successful Docker image build.
- Successful Kubernetes deployment with two application replicas.
- Application health endpoint returning HTTP 200.
- Kubernetes readiness and liveness probes.
- CPU and memory resource monitoring.
- Prometheus metric collection and alert-rule evaluation.
- HTTP 5xx alert successfully triggered during a controlled monitoring test.
- Grafana dashboards displaying application metrics.
- Loki successfully receiving application logs through Alloy.
- GitHub Actions CI and container image publishing completing successfully.

## 📁 Project Structure

```text
AI-CropCare/
├── .github/
│   └── workflows/
│       └── cicd.yml
├── docker/
├── k8s/
│   ├── configmap.yaml
│   ├── deployment.yaml
│   ├── ingress.yaml
│   ├── service.yaml
│   └── secret.yaml          # Local only; not committed
├── monitoring/
│   ├── grafana/
│   ├── loki/
│   └── prometheus/
├── src/
│   └── server.js
├── tests/
│   └── health.test.js
├── Dockerfile
├── docker-compose.yml
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

## 🚀 Running Locally

### Prerequisites

- Node.js 22
- npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/1-ahsan/AI-CropCare.git
cd AI-CropCare
```

### 2. Install Dependencies

```bash
npm ci
```

### 3. Configure Environment Variables

Create a `.env` file in the project root:

```env
GEMINI_API_KEY=your_actual_api_key_here
PORT=3000
```

Keep API keys private. Never commit `.env` or Kubernetes Secret files to GitHub.

### 4. Start the Application

```bash
npm start
```

Alternatively:

```bash
node server.js
```

### 5. Open the Application

Visit:

```text
http://localhost:3000
```

### 6. Run Tests and Linting

```bash
npm test
npm run lint
```

## ☸️ Local Kubernetes Deployment

The Kubernetes manifests are maintained in the `k8s/` directory.

A running Minikube cluster and the required ConfigMap and Secret must be configured before deploying the application.

Apply the Kubernetes resources:

```bash
kubectl apply -f k8s/configmap.yaml
kubectl apply -f k8s/deployment.yaml
kubectl apply -f k8s/service.yaml
kubectl apply -f k8s/ingress.yaml
```

Check deployment status:

```bash
kubectl get deployments
kubectl get pods
kubectl get services
```

The application Service is configured to expose NodePort `30080`.

## 🔒 Note to Evaluators

The public repository does not contain active API keys or production secrets.

An offline mock fallback mode is implemented to allow evaluation of application workflows when a Gemini API key is unavailable. The fallback provides localized mock data for the Care Plan, Image Diagnosis, and Chat modules.

## 🔮 Future Improvements

- Deploy the Kubernetes environment to AWS.
- Adapt monitoring and logging configurations for cloud infrastructure.
- Improve production secrets management and deployment security.
- Expand automated testing and monitoring coverage.
- Improve application scalability and reliability.

## 👨‍💻 Author

**Ahsan Abbas**

- GitHub: [1-ahsan](https://github.com/1-ahsan)
- Portfolio: [Ahsan Portfolio](https://1-ahsan.github.io/Ahsan-Portfolio/)
