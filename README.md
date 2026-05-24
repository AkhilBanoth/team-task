# Team Task Manager Backend

This is the backend for the Team Task Manager application.

## Local setup

1. Install dependencies:
   ```powershell
   npm install
   ```

2. Create a `.env` file with:
   ```dotenv
   PORT=5000
   MONGO_URI=<your MongoDB connection string>
   JWT_SECRET=<your jwt secret>
   ```

3. Run locally:
   ```powershell
   npm run dev
   ```

## Tests

Run the test suite:
```powershell
npm test
```

The project includes:
- Jest + Supertest for HTTP tests
- `mongodb-memory-server` for in-memory DB integration tests
- A basic `/health` endpoint

## Deployment

For Railway deployment, see `README_DEPLOY_RAILWAY.md`.
