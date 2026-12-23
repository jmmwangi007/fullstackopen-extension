# BlogList

Full Stack Open blog list application: a Vite + React client and an Express +
MongoDB server, with the server serving the built client in production.

## Structure

- `client/` - React frontend (Vite, React Router, Zustand)
- `server/` - Express API (Mongoose, JWT authentication)

## Development

The backend needs a MongoDB instance. Copy `server/.env.example` to
`server/.env` and either point it at a running MongoDB or set
`USE_MEMORY_DB=true` to run an in-memory MongoDB.

```sh
npm install                 # root tooling (concurrently, prettier)
npm --prefix server install
npm --prefix client install

npm run dev                 # starts server (3001) and client (5173)
```

The client dev server proxies `/api` requests to `http://localhost:3001`.

## Production

```sh
npm start                   # builds the client and serves it from the server
```

## API

- `GET/POST /api/blogs`, `GET/PUT/DELETE /api/blogs/:id`
- `POST /api/blogs/:id/comments`
- `GET/POST /api/users`
- `POST /api/login`
- `POST /api/testing/reset` (test mode only)
