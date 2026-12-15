# UpSkill LMS — Member 3: Registration UI

A responsive React + Vite + Tailwind CSS frontend for the UpSkill LMS registration screen.

## Run locally
1. Install Node.js LTS.
2. Open this folder in VS Code.
3. Run `npm install`
4. Copy `.env.example` to `.env` and set `VITE_API_URL` to your backend URL.
5. Run `npm run dev`
6. Open the local URL printed by Vite (usually http://localhost:5173).

## Included
- Registration page with full name, email, role, password and confirm-password fields.
- Learner / Instructor role selection.
- Client-side validation, loading, error and success states.
- Responsive minimalist design matching Member 2's landing/login pages.

## Backend integration
Registration submits JSON to:
`POST ${VITE_API_URL}/api/auth/register`

Request body:
```json
{ "name": "A Student", "email": "learner@example.com", "password": "your-password", "role": "learner" }
```
Allowed roles in this UI: `learner` and `instructor`. Confirm these exact values with Member 1's backend before integration.

Expected response example:
```json
{ "message": "Registration successful", "user": { "id": "...", "role": "learner" } }
```

If Member 1's endpoint, field names, or role values differ, update the fetch URL/body in `src/App.jsx` to match their API. Do not store plaintext passwords.

## Notes
- This package contains frontend UI only. It does not create authentication APIs or a database.
- For production, validate all inputs again on the backend and hash passwords securely.
