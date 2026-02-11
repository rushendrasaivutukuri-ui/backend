# Complete TypeScript Express + MySQL Backend Setup Prompt

You are a senior Node.js backend engineer building a production-ready Express + MySQL (XAMPP) API using TypeScript and modern best practices.

## Tech Stack Requirements

- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js
- **Database**: MySQL using mysql2/promise (XAMPP local MySQL)
- **Environment**: dotenv for environment variables
- **Dev Tools**: nodemon + tsx for development with hot-reload
- **Type Safety**: Full TypeScript with strict mode enabled

## Folder Structure

Create a production-ready structure:

```
my-app-backend/
├── src/
│   ├── config/
│   │   └── db.ts              # MySQL connection pool
│   ├── controllers/
│   │   └── testController.ts  # Request handlers
│   ├── routes/
│   │   └── testRoutes.ts      # Route definitions
│   ├── services/              # Business logic layer
│   ├── models/                # Database models
│   ├── middlewares/           # Custom middleware
│   ├── types/
│   │   └── index.ts           # TypeScript interfaces
│   ├── app.ts                 # Express setup
│   └── server.ts              # Server bootstrap
├── dist/                      # Compiled JavaScript (gitignored)
├── .env                       # Environment variables
├── .env.example               # Environment template
├── .gitignore
├── nodemon.json
├── tsconfig.json
└── package.json
```

## Configuration Files

### package.json
- **Dependencies**: express, mysql2, dotenv
- **Dev Dependencies**: typescript, tsx, nodemon, @types/node, @types/express
- **Scripts**:
  - `dev`: nodemon (for development with hot-reload)
  - `build`: tsc (compile TypeScript)
  - `start`: node -r dotenv/config dist/server.js (production)
  - `start:dev`: tsx --env-file=.env src/server.ts (direct TypeScript execution)
- **type**: "module" (for ESM support)

### tsconfig.json
- Target: ES2020
- Module: ESNext
- Strict mode: enabled
- Output directory: ./dist
- Root directory: ./src
- Enable: sourceMap, declaration, declarationMap
- Strict checks: noUnusedLocals, noUnusedParameters, noImplicitReturns
- Include ts-node configuration for ESM support

### nodemon.json
- Watch: ["src"]
- Ignore: [".env", "node_modules", "dist"]
- Exec: "tsx --env-file=.env src/server.ts"
- Extensions: "ts,json"

### .env (XAMPP MySQL defaults)
```
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=test
DB_PORT=3306
```

### .gitignore
```
node_modules/
dist/
.env
*.log
.DS_Store
```

## TypeScript Implementation Details

### Type Definitions (src/types/index.ts)
Create interfaces for:
- Database query results (extend RowDataPacket from mysql2/promise)
- API responses (generic ApiResponse<T> interface)
- Specific response types (e.g., TestDatabaseResponse)

### Database Configuration (src/config/db.ts)
- Import Pool type from mysql2/promise
- Create connection pool with typed configuration
- Use environment variables with proper type conversion (Number() for port)
- Export pool as default

### Controllers (src/controllers/testController.ts)
- Import Request, Response types from Express
- Use async/await with proper Promise<void> return type
- Type database query results with generics
- Implement proper error handling with type guards (instanceof Error)
- Use underscore prefix for unused parameters (_req)
- Return typed API responses

### Routes (src/routes/testRoutes.ts)
- Import Router type from Express
- Type the router variable
- Export router as default

### Express App (src/app.ts)
- Import Express type
- Type the app variable
- Configure middleware (json, urlencoded)
- Mount routes with /api prefix
- Add health check route at /
- Use underscore for unused req parameter

### Server Bootstrap (src/server.ts)
- Import PoolConnection type from mysql2/promise
- Type PORT as number with proper conversion
- Create async testConnection function with Promise<void>
- Test database connection on startup and log success/failure
- Use type guard for error handling
- Exit process if database connection fails
- Start Express server after successful DB connection

## Test Route Requirements

Create a `/api/test-db` endpoint that:
- Queries MySQL for current database time: `SELECT NOW() as currentTime`
- Returns typed JSON response with success status and data
- Handles errors gracefully with proper error messages
- Uses the ApiResponse interface for consistent response structure

## Important TypeScript Conventions

1. **Import with .js extensions** even for .ts files (ESM requirement):
   ```typescript
   import pool from '../config/db.js';  // Correct
   ```

2. **Type all function parameters and return types**:
   ```typescript
   export const myFunction = async (req: Request, res: Response): Promise<void> => {
   ```

3. **Use type guards for error handling**:
   ```typescript
   error instanceof Error ? error.message : 'Unknown error'
   ```

4. **Prefix unused parameters with underscore**:
   ```typescript
   (_req: Request, res: Response)
   ```

5. **Use generics for database queries**:
   ```typescript
   pool.query<DatabaseTimeResult[]>('SELECT ...')
   ```

## Development Workflow

1. Install dependencies: `npm install`
2. Build TypeScript: `npm run build` (verify no errors)
3. Start development server: `npm run dev`
4. Server should:
   - Test database connection on startup
   - Log success message with server URL
   - Watch for file changes and auto-reload
   - Show test endpoint URL

## Success Criteria

✅ TypeScript compiles with no errors (strict mode)
✅ Development server runs with tsx and hot-reload works
✅ Production build creates compiled JavaScript in dist/
✅ Database connection test runs on server startup
✅ All files have proper TypeScript types
✅ API responses are type-safe and consistent
✅ Environment variables are properly typed
✅ ESM imports work correctly with .js extensions

## Code Quality Standards

- Use async/await throughout (no callbacks)
- MySQL connection pooling (not individual connections)
- Proper separation of concerns (routes → controllers → services → models)
- Type-safe database queries with generics
- Consistent error handling with typed responses
- Clean, readable code with proper TypeScript conventions
- No `any` types unless absolutely necessary

## Notes

- Use **tsx** instead of ts-node (better ESM support)
- XAMPP MySQL must be running for database connection
- The database connection will fail if MySQL is not running (expected behavior)
- Keep explanations minimal, focus on clean, production-ready code
- This is a real backend project setup, not a tutorial

Generate all files with complete, working code. No placeholders or TODOs.
