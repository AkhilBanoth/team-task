# Deploying Team Task Manager to Railway

This guide shows two recommended options to deploy the backend to Railway: (A) provision a MongoDB instance in Railway (recommended), or (B) use your existing MongoDB Atlas cluster.

Prerequisites
- Push your backend repo to GitHub and ensure `server.js` is at the repository root (or point Railway to the correct folder).
- Create a Railway account and connect it to your GitHub account: https://railway.app

A. Deploy with Railway-managed MongoDB (recommended)

1. Push changes to GitHub
```powershell
git add .
git commit -m "Prepare for Railway deployment"
git push origin main
```

2. Create a Railway project from GitHub
- In Railway: New Project → Deploy from GitHub → select your repo and branch.
- Railway will detect the project and create a service. If your repo has multiple services, pick the folder that contains `server.js`.

3. Add the MongoDB plugin
- In the Railway project, open the "Plugins" tab → Add Plugin → MongoDB.
- Railway will provision a managed MongoDB and show a connection string.
- Copy the connection string (it will look like `mongodb+srv://...` or `mongodb://...`).

4. Add environment variables
- In the Railway project, open the "Variables" (or Settings → Variables) panel and add:
  - `MONGO_URI` = (the MongoDB connection string from the plugin)
  - `JWT_SECRET` = (a strong secret value)
  - `PORT` = `5000` (optional — Railway will supply a port if omitted)

5. Deploy and check logs
- Railway usually deploys automatically after linking the repo. If not, trigger the deploy from the Deployments tab.
- Open the project logs and look for these messages:
  - `MongoDB Connected: <host>`
  - `Server running on 5000`

6. Use the public URL
- Railway will provide a public URL for the deployed service (e.g., `https://my-app.up.railway.app`). Use this as `baseUrl` in Postman.

B. Deploy with MongoDB Atlas (if you prefer Atlas)

1. Push to GitHub and create Railway project as in steps A.1-A.2.
2. In Atlas, make sure Network Access allows Railway connections:
  - If you use Atlas, either whitelist the Railway IPs (difficult because they change), or temporarily set Network Access to `0.0.0.0/0` for testing.
3. In Railway Project → Variables, add:
  - `MONGO_URI` = (your Atlas connection string `mongodb+srv://...`)
  - `JWT_SECRET` = (your secret)
4. Deploy and check logs as above.

Railway CLI (optional) — quick commands
- Install Railway CLI from https://docs.railway.app/develop/cli
- Example usage after login:
```bash
railway login
railway init         # link this folder to a Railway project
railway variables set MONGO_URI "<value>"
railway variables set JWT_SECRET "<value>"
railway up           # deploy
```

Post-deploy checklist
- Confirm logs show a successful MongoDB connection and server start.
- Test endpoints with the Postman collection (`postman_collection.json`) using the Railway public URL.
- Securely store and rotate credentials; remove any wide-open Atlas whitelists after testing.

Troubleshooting
- DNS/SRV errors connecting to Atlas: prefer Railway-managed MongoDB plugin, or use the non-SRV connection string from Atlas.
- If the app fails to start, inspect Railway build logs and runtime logs for stack traces.

If you'd like, I can also:
- Walk through the Railway UI with screenshots.
- Use the Railway CLI commands to deploy from this environment (if you want me to attempt that).

