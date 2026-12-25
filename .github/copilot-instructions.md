# PakkaJob Project Knowledge

## Project locations

- Shared parent folder containing both codebases: `C:\Users\USER\Documents\Non Tech`.
- Frontend React repository: `C:\Users\USER\Documents\Non Tech\pakkajobPreprodDotIn`.
- Backend code folder: `C:\Users\USER\Documents\Non Tech\PakkaJobBackend25June2026`.

## Frontend and API configuration

- This repository is the PakkaJob frontend (`pakkajobPreprodDotIn`). Before diagnosing API connectivity, inspect `axios.defaults.baseURL` in `src/App.js`; the current local workspace points it to `http://localhost:8080`. Do not assume production or hardcode a different backend URL.
- CSC login state uses `CSCId` and `CSCLog` in `localStorage`. Existing requests use an `authorization` header in the form `<CSC id> <CSC token>`; login flows have stored the token both base64-encoded and raw, so follow the established decoding pattern carefully.
- Super Admin requests use `IdLog` with `SupAdMLog` (and existing admin components commonly use `AdMLog`) to form the same `<id> <token>` authorization header. Do not substitute generic `token` or `adminToken` storage keys without verifying the active login flow.

## Frontend push and Render API

- Before every frontend Git push/deployment, switch the API base URL used by the pushed frontend from the local backend (`http://localhost:8080`) to the configured Render backend URL. In this repository, inspect `axios.defaults.baseURL` in `src/App.js` and any other API base URL configuration before changing it.
- Never guess or fabricate the Render service URL. If the correct deployed URL is not already present in repository configuration or known from the user, ask the user to provide or confirm it before preparing a push.
- Preserve local development behavior: make the Render switch for the push without unintentionally leaving the user's local development configuration broken, and inspect current changes before editing so unrelated work is preserved.

## Type2Print and e-Khata integration

- The CSC portal is routed from the Type2Print item in the desktop side navigation (`src/Job-Portal/BigSideNav.js`) and mobile side navigation (`src/Job-Portal/NaveBar/SidebarNav.js`). Super Admin navigation is in `src/Job-Portal/NaveBar/Nav.js`; the route table is in `src/App.js`.
- The Type2Print integration added `/Type2Print` and `/BIAddmin@EKhataRequests` routes in `src/App.js`, CSC-only Type2Print entries in both left-side navigation components, and the Super Admin e-Khata navigation entry in both desktop and mobile admin navigation.
- The existing Resume Builder gallery is `src/Job-Portal/Resumes/AllResumes.js`; the existing 300 DPI photo editor is `src/Job-Portal/PhotoEditor/PhotoEditor.jsx`.
- Type2Print implementation files are `src/Type2Print/EKhataForm.js`, `src/Type2Print/Type2PrintPortal.js`, `src/Type2Print/AdminEKhataTab.js`, `src/Type2Print/Type2Print.css`, and `src/Type2Print/EKhataForm.test.js`. The form fields/payload use `ownerName`, `mobileNumber`, `aadhaarLast4`, `sasApplicationNo`, `pidNumber`, `wardName`, `zone`, and `propertyType`, plus `cscId` and `cscCenterName`. PID is optional in the supplied form; mobile is 10 digits and Aadhaar input is limited to its final 4 digits.
- `Type2PrintPortal` resolves the CSC name from login navigation state or `cscCenterName` storage, and otherwise fetches `/CSRoute/viewProfile/:cscId`. Its tabs render the e-Khata form and CSC history, `AllResumes`, and `PhotoEditor`. The e-Khata history refresh callback runs after submission.
- Type2Print calls `POST /api/ekhata/submit`, `GET /api/ekhata/csc/:cscId`, `GET /api/ekhata/admin/all`, and `PATCH /api/ekhata/admin/status/:id` with `{ status }`. The submit UI expects JSON with `referenceId`; request-list UIs accept an array or `{ requests }`, `{ result }`, or `{ data }` containing an array. The Super Admin UI supports text search, status filtering, and the statuses `Submitted`, `In Progress`, `Completed`, and `Rejected`.
- Backend uses `Routes/` and `Schema/` (capitalized), not the supplied sample's lowercase `routes/` and `models/`. `Schema/CS_Schema.js` registers the CSC model as `CS-Profile` and its profile fields include `name`, `email`, `phoneNumber`, and `city`; use this model name for e-Khata `cscId` population.
- Backend `/api/ekhata` is mounted. E-Khata reuses `CSRoutes.verifyToken` and `AdminRoutes.verifyToken` middleware without exporting signing keys; validated IDs are set on `req.authenticatedId`. CSC submit/list operations enforce account ownership, and admin list/status operations require a database-verified Super Admin.
- The backend exposes `POST /api/ekhata/submit`, `GET /api/ekhata/csc/:cscId`, `GET /api/ekhata/admin/all`, and `PATCH /api/ekhata/admin/status/:id`. Submission responds with HTTP 201 and a `referenceId`; list routes return arrays; status updates return the updated application. API behavior was checked with isolated model stubs; live database connectivity was not exercised.
- CSC/Admin verifier middleware now returns explicit HTTP 401 JSON errors for missing or invalid authorization and attaches the validated account ID to `req.authenticatedId`. Signing keys remain private.
- The focused Type2Print form tests cover successful submission/reference/refresh, invalid mobile validation, and plain-text API error handling; the latest targeted run passes all 3 tests. The production build succeeds with pre-existing ESLint warnings (including unused imports in `src/index.js`) and the existing large-bundle warning. The full existing Jest suite also has unrelated baseline failures: `src/App.test.js` has no active tests, and `src/Job-Portal/sum.test.js` imports a missing `./sum` module.

## Current handoff

- The user clarified that Type2Print should open from the CSC left navigation like Photo Editor. Frontend navigation, portal, CSC submission/history, and Super Admin request UI have been implemented; focused form tests pass and the production build succeeds with existing warnings.
- Backend integration is complete for the four frontend-required e-Khata endpoints. The route is mounted at `/api/ekhata`, verifies CSC ownership and Super Admin access, and does not expose signing keys.
- Backend syntax checks and route-level behavior checks passed. The route-level checks used isolated model stubs, so verify behavior against the configured database when doing a live end-to-end check.
- The observed `Itwalkin could not fetch this API` banner and CSC-list 404 were the backend's catch-all 404 response: the running backend process did not have the e-Khata route mounted (or the page was calling a different backend). Local source changes are not live until the backend process is restarted; the backend start script is `node index.js`, so it does not hot-reload. For a deployed site, deploy/restart the backend service as well.
- Both local development servers were restarted and checked: frontend at `http://localhost:3000` returned 200, and an unauthenticated request to `http://localhost:8080/api/ekhata/admin/all` returned 401, confirming the e-Khata router is mounted and protected. After restart, refresh the browser and retry while logged in; do not treat the unauthenticated 401 as a route failure.
- Relevant decisions: implement only the four e-Khata APIs; Resume Builder and Photo Sheet already have their own APIs and were left unchanged. Type2Print remains accessible through the CSC navigation like Photo Editor; frontend is `pakkajobPreprodDotIn` and backend is `PakkaJobBackend25June2026`.

## Working conventions

- Preserve unrelated existing worktree changes. In particular, check the current API base URL before editing `src/App.js`.
- Surface API failures in the UI rather than silently treating non-JSON responses or failed requests as success.
- Backend secrets belong in `PakkaJobBackend25June2026/.env`, which is ignored by the backend repository's `.gitignore`; never print or commit its values. Before staging or pushing backend changes, verify `git check-ignore -v .env` and confirm `git ls-files --error-unmatch .env` does not find a tracked file. `.gitignore` does not untrack a file already committed.
