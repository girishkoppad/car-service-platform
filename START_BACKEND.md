# How to Start the Backend Server

## The login error occurs because the backend server is not running!

### Start the Backend:

1. Open a NEW terminal/command prompt
2. Navigate to the server directory:
   ```bash
   cd "d:\arena blitz\fix fleet\user-portal-builder\server"
   ```

3. Install dependencies (first time only):
   ```bash
   npm install
   ```

4. Start the server:
   ```bash
   npm run dev
   ```

### You should see:
```
AutoAid server running on http://localhost:3001
Connected to AutoAid database.
```

### Keep BOTH terminals running:
- Terminal 1: Frontend (npm run dev) - Port 5173
- Terminal 2: Backend (npm run dev in server folder) - Port 3001

### Then login will work!

If you get "ERR_CONNECTION_REFUSED", it means the backend server is not running.
