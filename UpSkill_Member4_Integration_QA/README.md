# UpSkill LMS — Member 4: Frontend Integration & QA

This package is an integration starter for the Member 2 landing/login work and Member 3 registration work. It brings the screens into one React app, adds shared navigation, a shared API helper, authentication state, a protected dashboard placeholder, and a QA checklist.

## Run (Windows 11 / VS Code)
1. Extract this ZIP.
2. Open the `UpSkill_Member4_Integration_QA` folder in VS Code.
3. Open Terminal → New Terminal.
4. Run `npm install`.
5. Copy `.env.example` to `.env` and set `VITE_API_URL=http://localhost:5000` (or your backend URL).
6. Run `npm run dev`.
7. Open the Vite URL, usually http://localhost:5173.

## Routes
- `/` — landing page
- `/login` — login page
- `/register` — registration page
- `/dashboard` — protected placeholder; requires a saved token

## Expected backend endpoints
- `POST /api/auth/login` with `{ "email": "...", "password": "..." }`
- `POST /api/auth/register` with `{ "name": "...", "email": "...", "password": "...", "role": "learner" }`

Confirm the actual route names, payload fields, role names, and response format with Member 1. The frontend stores a returned JWT as `upskill_token` and optional user object as `upskill_user`. If the backend uses another contract, update `src/services/api.js`, `src/pages/Login.jsx`, and `src/pages/Register.jsx`.

## Member 4 responsibilities
- Merge Member 2 and Member 3 screens into one app.
- Keep shared styling, navigation and route conventions consistent.
- Integrate API endpoints and authentication state.
- Test success and failure cases; report bugs to the relevant member.
- Replace the dashboard placeholder with the completed learner/instructor modules when ready.

## QA checklist
- [ ] Landing page loads on desktop and mobile widths.
- [ ] Navigation links open the correct routes.
- [ ] Empty login fields are blocked by browser validation.
- [ ] Wrong login credentials show a readable error.
- [ ] Valid login stores the token and opens `/dashboard`.
- [ ] Registration rejects mismatched passwords.
- [ ] Registration rejects passwords shorter than 8 characters.
- [ ] Duplicate email / backend validation errors are displayed.
- [ ] Successful registration returns user to login.
- [ ] `/dashboard` redirects to login when not authenticated.
- [ ] Sign out clears local auth state.
- [ ] `npm run build` completes without errors.

## Important
This is frontend integration scaffolding, not a finished production authentication system. The backend must validate inputs, hash passwords, verify tokens, enforce roles, and protect APIs. Do not rely on frontend role selection for authorization.
