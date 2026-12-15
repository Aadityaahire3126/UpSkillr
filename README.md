# UpSkill LMS — Member 2: Landing + Login UI

A responsive React + Vite + Tailwind CSS frontend for the UpSkill LMS landing page and login screen.

## Run locally
1. Install Node.js LTS.
2. Open this folder in VS Code.
3. Run `npm install`
4. Copy `.env.example` to `.env` and set `VITE_API_URL` to your backend URL.
5. Run `npm run dev`
6. Open the local URL printed by Vite (usually http://localhost:5173).

## Included
- Landing page (`/`) with navigation, hero section, course preview and feature cards.
- Login page (`/login`) with required-field validation and loading/error/success states.
- Responsive desktop and mobile layout.
- Minimalist navy, teal and white visual system.

## Backend integration
Login submits JSON to:
`POST ${VITE_API_URL}/api/auth/login`

Request body:
```json
{ "email": "learner@example.com", "password": "your-password" }
```
If the response includes `token`, it is saved as `localStorage.upskill_token`.

Expected response example:
```json
{ "message": "Login successful", "token": "JWT_TOKEN", "user": { "id": "...", "role": "learner" } }
```

The API route is configurable in `src/App.jsx`. If Member 1 uses a different route or field names, update the fetch URL/body to match their authentication API. The post-login redirect is currently `/`; change it to your dashboard route during team integration.

## Notes
- This package contains frontend UI only. It does not create authentication APIs or a database.
- Do not store plaintext passwords in the frontend or database.
