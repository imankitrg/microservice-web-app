# Microservices Server Application

A containerized microservices backend deployed on an Oracle Cloud virtual machine, with a Next.js frontend hosted separately. The project demonstrates independent backend services, API gateway instances, Nginx reverse proxy/load balancing, Docker Compose orchestration, and MongoDB Atlas connectivity.

> **Project status:** This README documents the architecture and implementation details currently known. Confirm every endpoint, environment variable, service status, and public deployment URL against the latest repository before publishing. Features marked as planned or unverified are not claimed as complete.

## Screenshots and architecture diagrams

### 1. Original architecture sketch

![Original project architecture sketch](./images/microdiagram.png)

<!-- ### 2. Deployment architecture

![Deployment architecture](./images/02-deployment-architecture.svg)

### 3. API request flow

![API request flow](./images/03-api-request-flow.svg) -->

## Overview

The frontend sends HTTP requests to the backend through a public API entry point. On the VPS, Nginx distributes traffic across two API Gateway instances. The gateway forwards each request to the appropriate microservice:

- **Auth Service** — user registration, login, and profile operations.
- **Order Service** — order creation and order retrieval.
- **Product Service** — product CRUD operations.
- **Payment Service** — work was started/planned; implementation and deployment status must be verified before treating it as an available service.

The services use MongoDB Atlas through Mongoose. Docker Compose is used to build and run the containers.

## Technology stack

| Technology | Role |
|---|---|
| Node.js | Backend runtime |
| Express.js | REST API framework |
| MongoDB Atlas | Cloud database |
| Mongoose | MongoDB object modeling |
| bcrypt | Password hashing |
| JSON Web Token (JWT) | Token-based authentication |
| Docker | Containerization |
| Docker Compose | Multi-container orchestration |
| Nginx | Reverse proxy and load balancing |
| Next.js | Frontend |
| Vercel | Frontend hosting |
| Oracle Cloud Infrastructure | VPS / compute hosting |
| Cloudflare | DNS and tunnel layer (configuration status to verify) |
| GitHub | Source control |

## Architecture

The intended request path is:

```text
Next.js frontend (Vercel)
        |
        v
Domain / Cloudflare entry point
        |
        v
Oracle Cloud VPS
        |
        v
Nginx reverse proxy / load balancer
        |
        +-------------------+
        |                   |
        v                   v
    Gateway 1           Gateway 2
        |                   |
        +---------+---------+
                  |
          Backend services
          |       |       |
          v       v       v
         Auth    Order  Product
          |       |       |
          +-------+-------+
                  |
             MongoDB Atlas
```

The Cloudflare Tunnel and custom-domain setup should only be described as active once the permanent tunnel has been configured and tested. The diagram is a conceptual overview; confirm the live network path in the current deployment.

## Services

### API Gateway

Two gateway containers are configured:

| Instance | Container port | Environment label |
|---|---:|---|
| Gateway 1 | 5000 | `first-gateway` |
| Gateway 2 | 5000 | `second-gateway` |

The gateway receives routed API requests and forwards them to the corresponding backend service.

### Nginx

Nginx acts as the reverse proxy and distributes requests between the gateway instances. The upstream configuration used in the project is:

```nginx
upstream gateway {
    server gateway1:5000;
    server gateway2:5000;
}
```

### Auth Service

Known operations:

- `POST /api/register` — register a user.
- `POST /api/login` — authenticate a user.
- `GET /api/profile/:id` — retrieve a user profile.
- `PUT /api/profile` — update a user profile.
- `DELETE /api/delete` — delete a user.

User data includes name, email, hashed password, and role (`user` or `admin`). Verify the current route definitions and request payloads before relying on this endpoint list.

### Product Service

Known operations:

- `POST /api/create` — create a product.
- `GET /api/` — retrieve products.
- `GET /api/:id` — retrieve a product by ID.
- `PUT /api/update/:id` — update a product.
- `DELETE /api/delete/:id` — delete a product.

Known product fields include name, description, price, stock, and category.

### Order Service

Known operations:

- `POST /api/create` — create an order.
- `GET /api/` — retrieve orders.

Known order fields include `userId`, `product`, `quantity`, `price`, and `status`. The default status used in the model was `pending`.

### Payment Service

Payment-service work was started in the project history. Confirm its routes, payment provider, persistence, security, and deployment before documenting it as implemented.

## Docker Compose ports

The following mappings were used in the deployment configuration discussed during development. Confirm them against the current `docker-compose.yml` before deployment.

| Component | Host port | Container port |
|---|---:|---:|
| Nginx | `8080` | `80` |
| Gateway 1 | `7001` | `5000` |
| Gateway 2 | `7002` | `5000` |
| Auth Service | `5001` | `8001` |
| Order Service | `5002` | `8002` |
| Product Service | `5003` | `8003` |

For local testing through Nginx, the base URL used was:

```text
http://localhost:8080
```

Example routed paths:

```text
/auth/api/register
/auth/api/login
/order/api/create
/order/api/
/product/api/create
/product/api/
```

The exact gateway prefix and endpoint paths must match the current gateway and service route configuration.

## Database

MongoDB Atlas is used as the cloud database, with Mongoose handling database access. Connection strings and credentials must be provided through environment variables rather than committed to source control.

During development, Docker DNS resolution caused an `EAI_AGAIN` connection error. A DNS configuration was added to the Compose services:

```yaml
dns:
  - 1.1.1.1
  - 8.8.8.8
```

Database connectivity was subsequently confirmed in service logs. Do not publish database connection strings, usernames, passwords, JWT secrets, or other credentials.

## Project structure

The structure below is a guide based on the project layout discussed during development. Adjust names to match the actual repository:

```text
microservice-web-app/
├── backend/
│   ├── gateway/
│   └── services/
│       ├── auth/
│       ├── order/
│       ├── products/
│       └── payment/       # verify current implementation
├── frontend/              # verify actual directory name
├── nginx/
│   └── nginx.conf
├── docker-compose.yml
├── .gitignore
└── README.md
```

## Local development

### Prerequisites

- Git
- Docker Engine
- Docker Compose plugin
- Node.js and npm (if running an individual service outside Docker)
- MongoDB Atlas database and connection string

### Clone the repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd <YOUR_PROJECT_DIRECTORY>
```

### Configure environment variables

Create the required `.env` files in the locations expected by each service and by `docker-compose.yml`.

Typical values may include:

```env
MONGODB_URI=<YOUR_MONGODB_ATLAS_CONNECTION_STRING>
JWT_SECRET=<YOUR_JWT_SECRET>
```

These are examples only. Use the exact variable names expected by the current source code. Never commit real `.env` files or secrets.

### Build and start containers

```bash
docker compose up -d --build
```

### Check running containers

```bash
docker compose ps
```

### View logs

```bash
docker compose logs -f
```

### Stop containers

```bash
docker compose down
```

## VPS deployment

The backend was deployed to an Oracle Cloud Ubuntu virtual machine using Docker and Docker Compose.

A typical deployment workflow is:

1. Create and secure an Oracle Cloud compute instance.
2. Connect to the VM over SSH.
3. Install Docker Engine and the Docker Compose plugin.
4. Clone the project repository.
5. Configure environment variables securely.
6. Build and start the containers with Docker Compose.
7. Configure Nginx and verify gateway-to-service routing.
8. Configure DNS and the Cloudflare Tunnel if using that public access design.
9. Test the API routes and inspect service logs.

Do not expose internal service ports publicly unless there is a specific operational need. Prefer exposing only the required public entry point and restrict access through cloud firewall rules and the host firewall.

## Testing

Test the API endpoints with Postman or another HTTP client. Verify:

- User registration and login.
- Profile retrieval and update.
- Product create, read, update, and delete operations.
- Order creation and retrieval.
- Nginx routing to both gateway instances.
- Gateway forwarding to the correct service.
- Database connectivity.
- Container health and restart behavior.

## Security notes

- Keep `.env` files out of Git.
- Use strong, unique JWT secrets.
- Hash passwords; never store plaintext passwords.
- Validate and authorize protected API requests.
- Restrict public ports and configure firewall rules.
- Use HTTPS for public traffic.
- Do not use permissive database network access in production unless there is a justified and controlled requirement.
- Add request validation, rate limiting, and appropriate logging before handling real users or sensitive data.

## Roadmap

- [ ] Verify and complete Payment Service.
- [ ] Configure a permanent Cloudflare Tunnel with a custom domain.
- [ ] Strengthen API authentication, authorization, and validation.
- [ ] Restrict unnecessary public ports.
- [ ] Add Docker health checks and restart policies.
- [ ] Set up GitHub Actions CI/CD.
- [ ] Add production monitoring and centralized logging.
- [ ] Review HTTPS, secrets management, and database network access.

## Contributing

This is a learning and development project. Suggestions, issues, and improvements are welcome.

## License

Add a license before distributing or accepting reuse of this project. No license is specified here yet.
