# Server (Backend)

This directory contains the Socket.IO + Node.js backend for the Google Docs Clone project.

## Overview

- Socket.IO server listens for clients and manages document rooms.
- Provides events:
  - `get-document` — server fetches (or creates) the document and emits `load-document`.
  - `send-changes` — server broadcasts `receive-changes` to other clients in the document room.
  - `save-document` — server updates the document in MongoDB.
- Documents are persisted via Mongoose in the `GOOGLE-DOCS` database.

## Quick Start (backend)

```bash
cd server
npm install
node index.js
```

- Default Socket.IO port: `9000` (can be overridden by `process.env.PORT`).

## Important files

- `index.js` — sets up Socket.IO and event handlers.
- `controller/document-controller.js` — `getDocument(id)` and `updateDocument(id, data)`.
- `database/db.js` — Mongoose connection (`mongodb://127.0.0.1:27017/GOOGLE-DOCS` by default).
- `schema/documentSchema.js` — Mongoose schema for documents.

## Notes

- For production/use with MongoDB Atlas, update `database/db.js` to use your connection string and credentials.
- If you want server-side PDF generation for consistent layout, I can add a route that accepts a document and returns a PDF built by Puppeteer (headless Chrome).

---

If you'd like, I can implement an optional `/export/pdf` server route using Puppeteer for more reliable PDFs (especially for long documents).