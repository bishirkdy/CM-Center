# CM Memorial Centre Madavoor — V252 (deployable compatibility edition)

Plain HTML/CSS/JavaScript frontend, independent Express/MongoDB backend. No React, Vite or TypeScript. The original 28 top-level V252 scripts and 55 styles remain; main storage and startup/navigation saving were adapted for the database. Original local-only secondary administration PIN and detached sheet draft storage are unchanged. Login and logout are new technical access controls. The backend supports separate staff accounts with roles (administrator, office, management, field executive, cashier). Role-based enforcement is being added feature by feature; the full multi-user authorization model is not complete yet.

## Local setup (Node 22 recommended)

1. Extract the archive. Keep `.env` private. `backend/.env` contains the existing Atlas URI and administrator credentials. Change `APP_ADMIN_PASSWORD` to a strong unique password (minimum 16 characters) before deployment. Only backend receives these secrets.
2. Terminal 1: `cd backend`, `npm ci`, `npm run dev`. The API listens on port 3000 locally.
3. Terminal 2: `cd frontend`, `npm run dev`. No install/build step is required for the plain frontend. Open http://localhost:5173. If a port is occupied, stop the other process or change the port and update `frontend/public/js/config.js` and `FRONTEND_ORIGINS` in backend/.env accordingly.
4. Sign in using the `APP_ADMIN_USER` and `APP_ADMIN_PASSWORD` values in backend/.env. This account is seeded once into `cm_v252_users` and is not overwritten on later starts. Sessions expire after 8 hours. `Logout` waits for pending saves before revoking the session and clearing it from the browser.
5. API test: `cd backend` then `npm test` after npm ci. Tests use an in-memory mock, not Atlas. Frontend storage/loader tests: `cd frontend` then `npm test`.

## Staff accounts and roles

The seeded administrator opens the Administration panel (the small icon beside the clock), unlocks it with the local administration PIN, and uses **Users** to create, disable or update staff accounts. Roles are `admin`, `office`, `management`, `field_executive` and `cashier`. A staff account may be linked to one business profile, which later phases use to scope "own" data. Roles are stored in the session and enforced by the API; changing a role, password or active state revokes that user's existing sessions. At least one active administrator must remain. Until each feature has its scoped API, non-administrator roles are read-only on the shared snapshot and only see the navigation groups assigned to their role; their view settings stay in the current browser tab.

## Deploy backend on Render

Push the source to a private Git repository (never force-add `.env`). Create a Node Web Service from the repo, with root directory `backend`, build command `npm ci`, start command `npm start`, health check path `/health`. A root `render.yaml` is also supplied. Set environment variables in the Render dashboard:
- `MONGODB_URI`: existing Atlas URI (keep it private).
- `APP_ADMIN_USER`: your chosen admin username.
- `APP_ADMIN_PASSWORD`: unique password, at least 16 characters.
- `FRONTEND_ORIGINS`: exact HTTPS frontend origin, no trailing slash (e.g. https://your-project.vercel.app). Multiple origins may be comma-separated; do not allow arbitrary origins.
- `TRUST_PROXY`: `1` on Render, only when the proxy configuration is appropriate.
- `NODE_VERSION`: `22.16.0`.

Render provides PORT automatically. Ensure Atlas permits the deployment service to connect (configure its network access and database user permissions). Use HTTPS. Check the deployed `/health` endpoint; startup requires a working Atlas connection. Do not expose the database URI through frontend files.

## Deploy frontend on Vercel

Edit `frontend/public/js/config.js`, setting `CM_DEPLOYED_API` to the actual HTTPS Render backend URL (no trailing slash). Commit this public URL only. Create a Vercel project using the same Git repo with root directory `frontend`, framework preset Other, no build command, output directory `public`. The included vercel.json supplies these settings. Add the exact assigned Vercel origin to `FRONTEND_ORIGINS` on Render and redeploy if needed. Visit the Vercel URL and sign in. The frontend and API are independent deployments. Do not deploy `.env` to Vercel or embed credentials in config.js.

## Persistence and existing data

Main state is saved in the existing `cm_v252_vanilla_snapshots` collection under `_id: main`. The frontend loads it asynchronously before starting the original scripts; saves are queued in order and a save status is displayed. Do not close or reload while "Saving changes…" appears. The version check rejects stale writes; if a write fails or conflicts, the app stops and displays an error rather than silently continuing. The database is not rewritten or migrated automatically from previous MERN entity collections or the original HTML's browser storage. Export and reconcile those separately before real use. Original V193 opening-reset logic is preserved; take a backup before loading legacy data. Staff accounts live in `cm_v252_users` with scrypt password hashes, a role and an optional linked profile. Sessions use `cm_v252_vanilla_sessions`, containing hashed opaque tokens, the role and an expiry index. Snapshot writes are restricted to administrators while feature-level APIs are rolled out; other roles are read-only on the legacy snapshot until their scoped endpoints exist. No MongoDB data was changed during packaging. Main snapshot limit is 12 MiB including attachments and reset backup; large files or many records require a dedicated migration to entity/attachment storage. Browser-only detached report draft and the original secondary administration PIN remain local.

Opening a new app or changing view settings no longer writes unchanged business data. View-only updates and unfinished form drafts are also kept in the current browser tab's session storage; a genuine business save still includes legacy UI fields in the shared snapshot for compatibility. On a save conflict, download the unsaved snapshot from the error panel before loading the latest state; never import it over newer records without reviewing differences. Render logs for `/api/state` PUTs include an abbreviated session hash, operation, expected/current versions and outcome, but no snapshot or credentials. Existing data that has not undergone the V193 opening-balance reset requires an explicit confirmation before that reset and its backup are saved; declining it leaves the database untouched. Receiving an order still updates inventory, but opening Overview does not silently repair old inventory records.

## Database backup before each deployment

New features add collections and optional snapshot fields; they must not rewrite existing records. Before deploying a phase to the live database, run `cd backend` then `npm run backup -- D:\backups\cm-centre-YYYY-MM-DD`. The script reads `MONGODB_URI` from `backend/.env`, exports every collection as Extended JSON plus a `_manifest.json`, and never prints the connection string. Keep backups outside the repository (`backend/backups/` is ignored). Restore by importing the affected collection JSON with `mongoimport` or `EJSON.parse` after reviewing the diff; never import a whole backup over a database that has newer live records.

## Verification and limits

The original V252 scripts and styles were compared against the uploaded HTML during packaging; storage and startup/navigation code have since changed. Frontend storage tests and backend in-memory API tests cover unchanged writes, two sessions, genuine conflicts and draft recovery. Live Atlas connectivity, Vercel/Render deployment, full browser workflows, responsive behavior and financial reconciliation have not been validated. This is an admin-only compatibility edition, not a security-reviewed multi-user production accounting service. All original accounting validation still occurs in browser JavaScript; an authenticated administrator can submit arbitrary snapshots. The session token resides in sessionStorage; original inline scripts and HTML rendering need security review before Internet-facing use. Additional Cashier enforcement, staff accounts, and full address catalogue are not implemented here because that would change original workflows and require backend domain validation. Use a private test deployment and backup before any live accounting activity.
