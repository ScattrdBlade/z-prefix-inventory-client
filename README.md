# Inventory Manager

React front end for the Inventory Manager app. Inventory managers can create an account, log in, and add, edit and delete their items. Visitors can browse every item without logging in.

- Live site: https://z-prefix-inventory.onrender.com
- Deployed API: https://z-prefix-inventory-server.onrender.com
- API repo: https://github.com/ScattrdBlade/z-prefix-inventory-api

The API is on a free host, so the first load can take about a minute while it wakes up.

## Setup

Start the API first (see the API repo), then:

```
npm install
npm run dev
```

Open http://localhost:5173. Requires Node 22.

The app calls the API at `VITE_API_URL`. Locally this comes from `.env.development` (http://localhost:8080). When deploying, set `VITE_API_URL` to the deployed API URL, without a trailing slash.

On a Render static site, add a rewrite rule from `/*` to `/index.html` so refreshing a page like `/items/1` works.

## Test accounts

| Username | Password |
|---|---|
| cshitagi | password123 |
| jgriffith | password123 |
