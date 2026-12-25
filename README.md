# Search and Find

A small React (JavaScript) app built with Vite, react-router-dom, and plain CSS. It shows 20 cards that you can search by name, plus sign in and log in pages.

## Features

- Home page with a card grid (4 columns on desktop, 2 on tablet, 1 on mobile)
- Live, case-insensitive search by card name. Typing on another page takes you to Home with the query kept in the URL (`/?q=...`)
- Sign in (create account), with duplicate-email rejection
- Log in, with email and password verification
- Passwords hashed with SHA-256 (Web Crypto) before they are stored
- JWT-style token (HMAC-SHA256, 1 hour expiry) created in the browser and verified on app load
- Guest-only routes: logged-in users are redirected away from `/signin` and `/login`
- Not Found page for unknown routes

## Storage

There is no backend or database. All data lives in the browser's localStorage:

| Key        | Contents                                              |
| ---------- | ----------------------------------------------------- |
| `sf_users` | Registered users, with hashed passwords               |
| `sf_token` | The JWT for the logged-in user                        |
| `sf_cards` | The 20 cards (`[{ id, name }]`), generated once       |

Logout removes only `sf_token`.

## Running

```bash
npm install
npm run dev
```

## Security note

This is a client-side demo. JWT secrets in the browser are not secure: the signing secret ships with the code, so anyone can forge tokens. Do not use this approach for real authentication.
