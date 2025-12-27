# SupplyChain AI - Setup Guide

## Architecture Overview
- **Frontend**: React + Tailwind + Framer Motion (Port 3000)
- **API Gateway**: NestJS (Port 3001)
- **Core Service**: Java Spring Boot (Port 8080)
- **AI Engine**: Python FastAPI (Port 8000)
- **Database**: PostgreSQL (Port 5432)

## How to Run

### 1. Database & Infrastructure
If you have Docker installed, run:
```bash
docker-compose up -d
```
Otherwise, ensure you have a PostgreSQL server running with a database named `supplychain_db`.

### 2. AI Engine (Python)
```bash
cd ai-service
pip install -r requirements.txt
python main.py
```

### 3. Core Service (Java)
```bash
cd core-service
./mvnw spring-boot:run
```

### 4. API Gateway (NestJS)
```bash
cd gateway-service
npm install
npm run start:dev
```

### 5. Frontend (React)
```bash
cd frontend
npm install
npm run dev
```

## Technical Highlights
- **Pessimistic Locking**: Prevents race conditions during order placement using `SELECT ... FOR UPDATE` via JPA's `@Lock(LockModeType.PESSIMISTIC_WRITE)`.
- **Microservices**: Decoupled AI and Business logic for scalability.
- **AI Integration**: Time-series forecasting for demand prediction.
- **Glassmorphism UI**: Premium dashboard designed with Framer Motion and Recharts.
