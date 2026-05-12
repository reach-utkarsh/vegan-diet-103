# Vegan Diet 103 — Newsletter Landing Page

A high-converting newsletter landing page with Airtable subscriber storage.

## Requirements

- Node.js 18+ (uses native `fetch`)
- An Airtable account

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Copy and fill in environment variables
cp .env.example .env

# 3. Start the development server
npm run dev
```

Open http://localhost:3000

## Airtable Setup

1. **Create a Base** in Airtable
2. **Add a table** (e.g. `Subscribers`) with one field:
   - Name: `Email`, Type: **Email**
3. **Create a Personal Access Token** at https://airtable.com/create/tokens
   - Scopes needed: `data.records:write`
   - Access: grant access to your specific base
4. **Find your Base ID** in the base URL:
   `https://airtable.com/appXXXXXXXXXXXXXX/...` → `appXXXXXXXXXXXXXX`

## Environment Variables

| Variable              | Description                              |
|-----------------------|------------------------------------------|
| `AIRTABLE_PAT`        | Your Airtable Personal Access Token      |
| `AIRTABLE_BASE_ID`    | Base ID from the Airtable URL            |
| `AIRTABLE_TABLE_NAME` | Exact table name (e.g. `Subscribers`)    |
| `PORT`                | Port to run the server on (default 3000) |

## Project Structure

```
vegan-diet-103/
├── public/
│   ├── index.html   # Landing page markup
│   ├── styles.css   # All styles (mobile-first)
│   └── script.js    # Form handling & API calls
├── server.js        # Express server + /api/subscribe endpoint
├── package.json
├── .env.example
└── README.md
```

## Notes

- The Airtable PAT is kept server-side — never exposed to the browser
- Duplicate email submissions will create duplicate Airtable records; add a unique constraint in Airtable automations if needed
- `npm run dev` uses `node --watch` (Node 18+) for auto-restart on file changes
