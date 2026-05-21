# Premium Restaurant Management & Food Ordering Platform

A full-stack restaurant platform with modern UI/UX, customer storefront, admin dashboard, realtime order tracking, payments, reservations, and production-ready architecture.

## Tech Stack

- Frontend: React + Next.js + TypeScript + Tailwind CSS + Framer Motion
- Backend: Node.js + Express.js
- Database: PostgreSQL
- ORM: Prisma
- Authentication: JWT + Refresh Tokens + bcrypt
- Image storage: Cloudinary
- Payments: Stripe
- Realtime: Socket.io
- Deployment: Docker + Docker Compose

## Project Structure

- `/frontend` — Next.js app, customer storefront, admin UI skeleton
- `/backend` — Express API, auth, business logic, Prisma models
- `/prisma` — database schema and migration setup
- `/docker` — Dockerfiles and production deployment configs

## Quick Start

1. Copy environment variables from `.env.example` to `.env` and update values.
2. Start local services with Docker:

```bash
docker compose up --build
```

3. Frontend will run at `http://localhost:3000`.
4. Backend API will run at `http://localhost:4000`.

## Notes

This scaffold includes:
- MVC architecture and clean separation of routes/controllers/services
- Secure JWT authentication with refresh tokens
- Admin analytics endpoints
- Stripe payment and Cloudinary upload integration setup
- Swagger API documentation
- Tailwind-based modern UI with animations

## Production

- Use `docker compose -f docker-compose.prod.yml up --build` for production deployment.
- Ensure `NODE_ENV=production`, secure secrets, and database credentials are configured.
