# Luvia — Full-Stack Luxury Designer Bags App

This workspace contains the React frontend (`frontend/`), Node.js + Express + SQLite backend (`backend/`), and the original static HTML source (`Luvia-main/`).

## Project Structure

- `frontend/` — Vite + React + React Router SPA (`HomePage`, `ProductPage`, `AboutPage`, `CartDrawer`, `QuickViewModal`)
- `backend/` — Express REST API with built-in Node.js SQLite (`node:sqlite`) persistence
- `Luvia-main/` — Original static HTML/CSS/JS files

## Running Locally

### 1. Start the Backend (`http://localhost:5000`)

```bash
cd backend
npm install
npm run dev
```

The SQLite database is automatically initialized and seeded at `backend/data/luvia.db` on startup (or manually via `npm run seed`).

### 2. Start the Frontend (`http://localhost:5173`)

```bash
cd frontend
npm install
npm run dev
```

Vite proxies `/api/*` requests to `http://localhost:5000`.

## API Endpoints

- `GET /api/health` — Health check
- `GET /api/products` — List products (`?collection=true` or `?featured=true`)
- `GET /api/products/:key` — Fetch single product details
- `GET /api/pricing` — Fetch pricing tiers
- `GET /api/testimonials` — Fetch client testimonials
- `POST /api/vip/subscribe` — Subscribe email to the VIP Inner Circle
- `GET /api/cart` — Fetch current session's shopping bag
- `POST /api/cart` — Add an item (`productKey`, `color`, `quantity`, `includeCareKit`)
- `PATCH /api/cart/:id` — Update item quantity or Care Kit toggle
- `DELETE /api/cart/:id` — Remove item from bag
- `POST /api/orders` — Place an order from the current bag
- `GET /api/orders/:orderNumber` — Fetch order confirmation details
