# Fastify BFF POC
This repository contains a minimal proof-of-concept (PoC) Backend-for-Frontend (BFF) implemented with Fastify.

What it does
- Starts a small HTTP server using Fastify.
- Exposes one or more simple endpoints that demonstrate how a BFF can proxy or aggregate requests for a frontend.
- Intentionally minimal: focuses on structure and run-flow rather than production-ready concerns (security, scaling, or full error handling).

How to run

1. Install dependencies (this project uses a Node.js package manager):

```bash
pnpm install
```

2. Start the server:

```bash
node server.js
```

3. The server will listen on the port defined in `server.js` (commonly 3000). Use curl or a browser to hit the endpoints.
