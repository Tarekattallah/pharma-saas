<div align="center">

# 💊 Pharma SaaS — Backend API

**A multi-tenant pharmaceutical management system built with Node.js, Express & MongoDB**

[![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933?style=flat-square&logo=node.js&logoColor=white)](https://nodejs.org)
[![Express](https://img.shields.io/badge/Express-4.x-000000?style=flat-square&logo=express&logoColor=white)](https://expressjs.com)
[![MongoDB](https://img.shields.io/badge/MongoDB-7.x-47A248?style=flat-square&logo=mongodb&logoColor=white)](https://mongodb.com)
[![Mongoose](https://img.shields.io/badge/Mongoose-7.x-880000?style=flat-square)](https://mongoosejs.com)
[![License](https://img.shields.io/badge/License-MIT-blue?style=flat-square)](LICENSE)

---

**Phase 1 — Project Setup & Foundation** · [Report Bug](../../issues) · [Request Feature](../../issues)

</div>

---

## 📋 Table of Contents

- [About The Project](#-about-the-project)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Environment Variables](#environment-variables)
- [Running the App](#-running-the-app)
- [API Overview](#-api-overview)
- [Architecture](#-architecture)
- [Roadmap](#-roadmap)

---

## 📌 About The Project

**Pharma SaaS** is a multi-tenant backend system designed for pharmaceutical companies to manage their entire operations from a single platform — including doctors, pharmacies, distributors, orders, inventory, shipments, and financials.

Each company (tenant) operates in complete isolation using a `companyId`-based data separation strategy on a shared database.

### ✅ What's in Phase 1

This phase establishes the **complete project foundation**:

- Professional folder structure following MVC + Service Layer pattern
- Express server with global error handling
- MongoDB connection via Mongoose
- Environment variable management & validation
- Reusable utility helpers (`asyncHandler`, unified response format)
- Hot-reload development environment with `nodemon`

---

## 🛠 Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| **Node.js** | 18+ | Runtime environment |
| **Express** | 4.x | HTTP framework & routing |
| **MongoDB** | 7.x | NoSQL database |
| **Mongoose** | 7.x | MongoDB ODM & schema validation |
| **dotenv** | 16.x | Environment variable management |
| **bcryptjs** | 2.x | Password hashing |
| **jsonwebtoken** | 9.x | JWT authentication |
| **nodemon** | 3.x | Development auto-restart |

---

## 📁 Project Structure

```
pharma-saas/
├── src/
│   ├── config/
│   │   ├── database.js        # MongoDB connection
│   │   └── env.js             # Environment variables loader & validator
│   │
│   ├── middlewares/
│   │   ├── auth.js            # JWT token verification
│   │   ├── checkRole.js       # Role-based access control
│   │   └── errorHandler.js    # Global error handler
│   │
│   ├── modules/               # Feature modules (each follows same pattern)
│   │   ├── auth/
│   │   │   ├── auth.routes.js
│   │   │   ├── auth.controller.js
│   │   │   └── auth.service.js
│   │   │
│   │   └── doctors/           # Example module
│   │       ├── doctor.routes.js
│   │       ├── doctor.controller.js
│   │       ├── doctor.service.js
│   │       └── doctor.model.js
│   │
│   └── utils/
│       ├── response.js        # Unified API response format
│       └── asyncHandler.js    # Async error wrapper
│
├── .env                       # ⚠️ Secret variables — never commit!
├── .env.example               # Template for required env vars
├── .gitignore
├── package.json
└── app.js                     # Entry point — server bootstrap
```

### Module Pattern

Every feature module follows the **same 4-file structure**:

```
Request → Route → Controller → Service → Database
```

| File | Responsibility |
|---|---|
| `*.model.js` | Mongoose Schema — shape of data in MongoDB |
| `*.routes.js` | URL endpoints definition |
| `*.controller.js` | Handles req/res — calls service layer |
| `*.service.js` | Business logic — talks to database |

---

## 🚀 Getting Started

### Prerequisites

Make sure you have these installed:

```bash
node --version   # v18.0.0 or higher
npm --version    # v8.0.0 or higher
```

> Don't have Node.js? Download the LTS version from [nodejs.org](https://nodejs.org)

You also need **MongoDB** — pick one:

- **Option A (Recommended for beginners):** [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) — free cloud database, no install needed
- **Option B:** [MongoDB Community](https://www.mongodb.com/try/download/community) — local installation

---

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/YOUR_USERNAME/pharma-saas.git
cd pharma-saas
```

**2. Install dependencies**

```bash
npm install
```

This installs all packages listed in `package.json`. A `node_modules/` folder will be created — don't touch it and don't commit it.

---

### Environment Variables

**3. Create your `.env` file**

```bash
cp .env.example .env
```

**4. Fill in your values:**

```env
# Server
PORT=5000

# Database
MONGODB_URI=mongodb://localhost:27017/pharma-saas
# For Atlas: mongodb+srv://username:password@cluster.mongodb.net/pharma-saas

# JWT
JWT_SECRET=your-super-secret-key-make-it-long-and-random
JWT_EXPIRES_IN=7d

# Environment
NODE_ENV=development
```

| Variable | Description | Example |
|---|---|---|
| `PORT` | Port the server will run on | `5000` |
| `MONGODB_URI` | Full MongoDB connection string | See above |
| `JWT_SECRET` | Secret key for signing tokens — keep it random & long | `xK9#mP2...` |
| `JWT_EXPIRES_IN` | Token expiry duration | `7d`, `1h`, `30d` |
| `NODE_ENV` | Environment mode | `development` / `production` |

> ⚠️ **Never commit `.env` to Git.** It's already listed in `.gitignore`.

---

## ▶️ Running the App

**Development mode** (with auto-restart on file changes):

```bash
npm run dev
```

**Production mode:**

```bash
npm start
```

**Expected output on success:**

```
[nodemon] starting `node app.js`
✅ MongoDB Connected: localhost
🚀 Server running on http://localhost:5000
```

---

## 🌐 API Overview

### Health Check

```http
GET /
```

```json
{
  "message": "✅ Pharma SaaS API is running!"
}
```

### Response Format

All API responses follow a unified structure:

**Success:**
```json
{
  "success": true,
  "message": "Doctors retrieved successfully",
  "data": { ... }
}
```

**Error:**
```json
{
  "success": false,
  "message": "Invalid token",
  "data": null
}
```

---

## 🏗 Architecture

### Multi-Tenancy

This system uses **Shared Database with `companyId` isolation**. Every table has a `companyId` column, and every query filters by it using the value extracted from the JWT token.

```
User logs in → Gets JWT with { userId, companyId, role }
         ↓
Every request → Middleware extracts companyId from JWT
         ↓
Every DB query → WHERE companyId = req.user.companyId
```

This ensures complete data isolation between companies without needing separate databases.

### Request Lifecycle

```
Incoming Request
      ↓
  Express Router
      ↓
  Auth Middleware  (verifies JWT, attaches user to req)
      ↓
  Role Middleware  (checks if user role has permission)
      ↓
  Controller       (validates input, calls service)
      ↓
  Service          (business logic, DB operations)
      ↓
  MongoDB / Mongoose
      ↓
  Unified Response (successResponse / errorResponse)
      ↓
Global Error Handler (catches anything that slips through)
```

### Error Handling

The `errorHandler` middleware catches and formats:

| Error Type | Status Code | Cause |
|---|---|---|
| Mongoose `ValidationError` | `400` | Schema validation failed |
| MongoDB `11000` (duplicate key) | `400` | Unique field already exists |
| `JsonWebTokenError` | `401` | Invalid or malformed token |
| Default | `500` | Unexpected server error |

In `development` mode, the full stack trace is included in the response for easier debugging.

---

## 🗺 Roadmap

| Phase | Description | Status |
|---|---|---|
| **Phase 1** | Project setup, folder structure, DB connection, error handling | ✅ **Complete** |
| **Phase 2** | Mongoose Schemas — 21 Entity models | 🔜 Next |
| **Phase 3** | Authentication — Register, Login, JWT | ⏳ Planned |
| **Phase 4** | Doctors, Pharmacies, Distributors CRUD | ⏳ Planned |
| **Phase 5** | Orders & Order Items | ⏳ Planned |
| **Phase 6** | Inventory — FEFO Stock Management | ⏳ Planned |
| **Phase 7** | Shipments & Returns | ⏳ Planned |
| **Phase 8** | Payments & Financials | ⏳ Planned |

---

## 🔧 Common Issues

| Error | Cause | Fix |
|---|---|---|
| `Cannot find module 'express'` | Packages not installed | Run `npm install` inside the project folder |
| `EADDRINUSE: port 5000` | Port already in use | Change `PORT` in `.env` to `3001` or any free port |
| `MongoServerError: connect ECONNREFUSED` | MongoDB not running | Start MongoDB service or check `MONGODB_URI` |
| `.env values undefined` | `dotenv.config()` not called | Make sure it's the first line in `env.js` |
| `SyntaxError: Unexpected token` | Code syntax error | Check for missing `{}` or `[]` brackets |

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

---

<div align="center">
  Built with ❤️ — Phase 1 of Pharma SaaS
</div>
