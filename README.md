# Electronic Store Microservices

A comprehensive microservices-based e-commerce application built with Java, Spring Boot, Spring Cloud, and React.

## 🚀 Project Overview

The **Electronic Store** is a scalable e-commerce platform designed using a microservices architecture. It allows users to browse products, manage their cart, place orders, and track them. The system is decomposed into several autonomous services that communicate via REST APIs, with a centralized API Gateway and Service Discovery.

## 🛠️ Tech Stack

### Backend
*   **Language:** Java 17
*   **Framework:** Spring Boot 3.2.0
*   **Microservices:** Spring Cloud 2023.0.0 (Gateway, Eureka)
*   **Database:** MySQL 8.0
*   **Caching:** Redis 7
*   **Build Tool:** Maven

### Frontend
*   **Library:** React 18
*   **Bundler:** Vite
*   **UI Framework:** Material UI (MUI)
*   **HTTP Client:** Axios

### Infrastructure
*   **Containerization:** Docker, Docker Compose

## 🏗️ Architecture

The project consists of the following microservices:

| Service | Port | Description | Database |
| :--- | :--- | :--- | :--- |
| **Discovery Service** | `8761` | Eureka Server for service registration and discovery. | N/A |
| **API Gateway** | `8080` | Entry point for all client requests. Routes to specific services. | N/A |
| **Product Service** | `8081` | Manages product catalog and details. | `electronic_store_product` |
| **Order Service** | `8082` | Handles order placement and management. | `electronic_store_order` |
| **Customer Service** | `8083` | Manages user profiles and authentication. | `electronic_store_customer` |
| **Inventory Service** | `8084` | Tracks product stock levels. | `electronic_store_inventory` |
| **Payment Service** | `8085` | Processes payments. | `electronic_store_payment` |
| **Email Service** | `8086` | Sends email notifications. | N/A (Uses MailHog/SMTP) |

## 📋 Prerequisites

Ensure you have the following installed on your machine:
*   [Java 17 JDK](https://adoptium.net/)
*   [Maven](https://maven.apache.org/)
*   [Node.js & npm](https://nodejs.org/)
*   [Docker & Docker Compose](https://www.docker.com/)

## ⚙️ Setup & Running

### 1. Infrastructure Setup
Start the required databases (MySQL and Redis) using Docker Compose:

```bash
docker-compose up -d
```
This will start:
*   **MySQL** on port `3306` (User: `root`, Password: `root`)
*   **Redis** on port `6379`

### 2. Backend Setup
Navigate to the project root and build the entire project:

```bash
mvn clean install
```

Run the services in the following order (recommended):
1.  **Discovery Service**
2.  **API Gateway**
3.  **Other Services** (Product, Order, Customer, Inventory, Payment, Email)

You can run each service by navigating to its directory and using:
```bash
mvn spring-boot:run
```
Or by running the JAR file in the `target` directory.

### 3. Frontend Setup
Navigate to the `frontend` directory:

```bash
cd frontend
```

Install dependencies:
```bash
npm install
```

Start the development server:
```bash
npm run dev
```

The frontend application will be available at [http://localhost:5173](http://localhost:5173).

## 🔌 API Usage

The frontend communicates with the backend via the **API Gateway** running on port `8080`.
The Vite proxy is configured to forward requests from `/api` to `http://localhost:8080`.

Example routes:
*   Products: `/api/products` -> `product-service`
*   Orders: `/api/orders` -> `order-service`
*   Customers: `/api/customers` -> `customer-service`
