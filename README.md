# Siarasystems Website

Full-stack corporate website and admin platform for **Siarasystems** across 4 core divisions (**Technology & AI**, **Digital Marketing & Growth**, **Creative & Media**, and **Business Consulting**).

## Project Structure

- `client/` — React 18 + Vite 5 + Bootstrap 5 + Framer Motion frontend
- `server/` — Node.js (ESM) + Express 5 + MySQL (`mysql2`) + JWT cookie auth backend
- `shared/` — Shared constants (`serviceCatalog.js`) used by both `client/` and `server/`

## Getting Started

### Backend (`server/`)
```bash
cd server
npm install
npm run dev
```
Runs on `http://localhost:5000` (configure `.env` for MySQL, `JWT_SECRET`, and `PORT`).

### Frontend (`client/`)
```bash
cd client
npm install
npm run dev
```
Runs on `http://localhost:5173` and proxies `/api` and `/uploads` to `http://localhost:5000`.

### Production Build (`client/`)
```bash
cd client
npm run build
```

## Documentation
- [project_rule.md](file:///d:/office%20work/siarasystem/siarasytemsite/project_rule.md) — Architecture, branding, and engineering rules
- [LAUNCH_BLOCKERS.md](file:///d:/office%20work/siarasystem/siarasytemsite/LAUNCH_BLOCKERS.md) — Pre-launch checklist
- [PLACEHOLDERS.md](file:///d:/office%20work/siarasystem/siarasytemsite/PLACEHOLDERS.md) — Sample content & placeholder inventory
- [IMAGE_CREDITS.md](file:///d:/office%20work/siarasystem/siarasytemsite/IMAGE_CREDITS.md) — Media asset registry
- [ICONS_TO_REPLACE.md](file:///d:/office%20work/siarasystem/siarasytemsite/ICONS_TO_REPLACE.md) — Completed icon migration record
