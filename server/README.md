# Noble Backend (inventory + records)

This is a minimal Node + Express backend using Knex for migrations.
- Development DB: SQLite (`dev.sqlite3` in the `server` folder)
- Production: use `DATABASE_URL` (Postgres) and set `NODE_ENV=production`

Quick start (Windows PowerShell):

```powershell
cd server
npm install
# create the SQLite file and run migrations
npm run migrate
# run the server in dev (uses nodemon)
npm run dev
```

API endpoints
- `GET /health` - health check
- `GET /api/inventory` - list items
- `GET /api/inventory/:id` - get item
- `POST /api/inventory` - create item (body: `{ name, sku?, description?, quantity?, price? }`)
- `PUT /api/inventory/:id` - update item
- `DELETE /api/inventory/:id` - delete item

- `GET /api/records` - list recent inventory records
- `POST /api/records` - create a record and adjust item quantity (body: `{ item_id, type: 'in'|'out'|'sale'|'adjustment', quantity, unit_price?, note? }`)

Frontend examples (from `script.js` or browser devtools)

Fetch all inventory items:

```js
fetch('http://localhost:4000/api/inventory')
  .then(r => r.json())
  .then(items => console.log(items));
```

Create an item:

```js
fetch('http://localhost:4000/api/inventory', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ name: 'Widget', sku: 'W-001', quantity: 10, price: 9.99 })
}).then(r => r.json()).then(console.log);
```

Create a sale record (reduces quantity):

```js
fetch('http://localhost:4000/api/records', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ item_id: 1, type: 'sale', quantity: 2, unit_price: 9.99 })
}).then(r => r.json()).then(console.log);
```

Deployment notes:
- If deploying to a platform that provides Postgres, set `DATABASE_URL` and `NODE_ENV=production`.
- Run `npm run migrate` after deploy (many platforms have migration hooks or allow running commands).
- Use HTTPS and protect the API with authentication before exposing it publicly.

Authentication
- This project includes a simple auth system using JWT (`/api/auth/register`, `/api/auth/login`).
- Provide `JWT_SECRET` in your environment before starting the server.

Docker / Compose
- Example `docker-compose.yml` is included to run Postgres + the web service locally.
- Start with:

```powershell
cd server
docker-compose up --build
```

This will run migrations then start the app on port `4000`.

If you want, I can:
- Add simple token-based auth (JWT) and `users` table
- Add UI pages for inventory management and wire them to these endpoints
- Create a `Dockerfile` and `docker-compose.yml` for easy local testing with Postgres
