# Microservice Deployment and Kubernetes Monitoring

**PRESENTED BY:**
- KARTHIKEYAN J S – 23CDR066
- MANAV D – 23CDR086
- NISHOK S – 23CDR114
**BATCH NO:** 13
**PROJECT GUIDE:** Ms. K. VIJAYA

---

## 🎯 Aim
To design, deploy, and continuously monitor a robust Microservice-based application using Docker and Kubernetes, ensuring high availability, efficient inter-service communication, and real-time observability.

## 🚀 Objective
- To architect and build a scalable microservice infrastructure.
- To containerize individual services using **Docker**.
- To orchestrate, manage, and scale containerized applications using **Kubernetes (K8s)**.
- To establish comprehensive deployment monitoring using **Prometheus** and **Grafana**.
- To enable seamless networking between services and simplify continuous deployment across DevOps environments.

## 📖 Introduction
Microservices architecture is a modern software development approach where applications are divided into smaller, independent services. Each service handles a specific business function and can be developed, deployed, and scaled autonomously. 

**Docker** facilitates this approach by packaging each service—along with its code, runtime, and dependencies—into lightweight containers, guaranteeing consistent performance across all environments. 

As the system grows, managing multiple containers requires orchestration. **Kubernetes** is used to automate deployment, scaling, and container management. To ensure the cluster remains healthy, a centralized **Monitoring Stack** is deployed to provide real-time metrics, bottleneck alerts, and visual dashboards for system observability.

## 🛠️ Tools and Technologies Used

| Component | Technology |
| :--- | :--- |
| **Frontend/Client** | Next.js, React (with AR integration) |
| **Microservices & API** | Node.js, Express.js |
| **Database** | MongoDB, Supabase |
| **Containerization** | Docker, Docker Compose |
| **Orchestration** | Kubernetes (K8s) |
| **Monitoring Stack** | Prometheus, Grafana |
| **Development IDE** | Visual Studio Code |

### 🌐 Monitoring Access
Once deployed locally, the monitoring stack can be accessed at:
- **Prometheus Component**: [http://localhost:8080](http://localhost:8080)
- **Grafana Dashboard**: [http://localhost:3000](http://localhost:3000) (Login: `admin` / `admin`)

## 🏗️ System Architecture
Our system architecture securely divides the application workload into distinct, managed containers running inside a Kubernetes cluster:

1. **User Service:** Handles user authentication, profile creation, and session management.
2. **Product Service:** Manages the product catalog, data, and AR (Augmented Reality) previews.
3. **Order Service:** Processes customer orders, cart states, and transactions securely.
4. **Monitoring Service:** An independent observability layer capturing system health.

Each microservice runs in its own isolated Docker container (managed as Kubernetes Pods) and communicates with other services through REST APIs using secure, internal K8s networking.

## ⚙️ Procedure (Deployment & Monitoring Lifecycle)
1. **Containerization:** Develop individual services and create a `Dockerfile` for each.
2. **Local Composition:** Define all components in a `docker-compose.yml` file and build using `docker-compose up --build`.
3. **Cluster Configuration:** Write Kubernetes manifests (`Deployments`, `Services`, `Ingress`) to define the desired state.
4. **K8s Deployment:** Apply manifests to the Kubernetes cluster to spin up the required pods.
5. **Monitoring Setup:** 
   - Deploy **Prometheus** ConfigMaps and deployments to securely scrape cluster and pod metrics.
   - Deploy **Grafana** to connect to Prometheus and visualize the dataset.
6. **Observability:** Monitor auto-generated dashboards to track CPU/Memory usage, network traffic, and microservice uptime.

## ✨ Advantages
- **Independent Deployment & Zero Downtime:** Individual services can be updated without rebuilding or taking down the entire application.
- **Dynamic Scalability:** Kubernetes can automatically scale specific microservices (like OrderService during high-traffic) independent of others.
- **Proactive Monitoring:** Real-time metric visualization allows for rapid identification of performance bottlenecks and automated alerting.
- **Built-in Self-Healing:** Kubernetes automatically replaces or restarts containers that fail.
- **Environment Consistency:** "Write once, run anywhere" methodology ensuring dev, staging, and production environments are strictly identical.

## 🌍 Applications
- Cloud-native E-commerce platforms
- Large-scale web and SaaS platforms
- Enterprise supply chain and transaction systems
- High-traffic streaming platforms
