# E-Commerce Server

This repository contains the backend (server) for a simple e-commerce application built with Node.js, Express and MongoDB.

Quick summary
- Entry point: `server.js`
- Package manifest: [package.json](D:/Projects/Self/full Stack/E-Commerce/server.worktrees/create-readme-for-server-folder/package.json)
- Main features: user authentication, product management (with image upload), order handling, payment integration (Razorpay), admin analytics, email notifications.

Tech stack
- Node.js (CommonJS)
- Express
- MongoDB (Mongoose)
- Cloudinary (image upload)
- Razorpay (payments)
- Nodemailer (emails)

Prerequisites
- Node.js (recommended v16+)
- npm
- A running MongoDB instance (Atlas or local)
- Cloudinary account (for image uploads)
- Razorpay key pair (for payment endpoints)
- A Gmail account (or other SMTP credentials) for sending emails

Installation
1. Clone the repository and open the server folder (this project root).
2. Install dependencies:

   npm install

3. Create a .env file in the project root with the required environment variables (see below).

Environment variables
Create a .env file with at least the following variables:

- PORT=3000
- MONGO_URI=your_mongodb_connection_string
- JWT_SECRET=your_jwt_secret
- CLIENT_URL=http://localhost:5173 (or your client app URL)

Cloudinary
- CLOUDINARY_CLOUD_NAME=your_cloud_name
- CLOUDINARY_API_KEY=your_api_key
- CLOUDINARY_API_SECRET=your_api_secret

Razorpay
- RAZORPAY_KEY_ID=your_key_id
- RAZORPAY_KEY_SECRET=your_key_secret

Email (nodemailer)
- EMAIL_USERNAME=your_email@example.com
- EMAIL_PASS=your_email_password_or_app_password

Notes on security: do not commit .env to source control.

Scripts
From [package.json](D:/Projects/Self/full Stack/E-Commerce/server.worktrees/create-readme-for-server-folder/package.json):

- npm run start    -> runs `node server.js` (production)
- npm run dev      -> runs `nodemon server.js` (development)
- npm test         -> placeholder test script

Run locally (development)
1. Ensure .env is set up.
2. Start the server:

   npm run dev

3. Server health check:

   GET /health

API overview
The server exposes the following route groups (base path /api):

- Auth: /api/auth
  - POST /register  — register new user
  - POST /login     — login and receive JWT
  - GET /users      — (admin) list users

- Products: /api/product
  - POST /          — (admin) create product (multipart: image)
  - GET /           — list products
  - GET /:id        — get product by id
  - PUT /:id        — (admin) update product (multipart: image)
  - DELETE /:id     — (admin) delete product

- Orders: /api/orders
  - POST /          — (auth) create order
  - GET /myorders   — (auth) get current user orders
  - GET /           — (admin) get all orders
  - PUT /:id/status — (admin) update order status

- Payment: /api/payment
  - POST /          — (auth) create razorpay order
  - POST /verify    — verify payment signature

- Analytics: /api/analytics
  - GET /           — (admin) get admin stats

Important files and folders
- [server.js](D:/Projects/Self/full Stack/E-Commerce/server.worktrees/create-readme-for-server-folder/server.js) — app entry
- [config/](D:/Projects/Self/full Stack/E-Commerce/server.worktrees/create-readme-for-server-folder/config) — DB and Cloudinary config
- [controllers/](D:/Projects/Self/full Stack/E-Commerce/server.worktrees/create-readme-for-server-folder/controllers) — request handlers
- [routes/](D:/Projects/Self/full Stack/E-Commerce/server.worktrees/create-readme-for-server-folder/routes) — express routes
- [middleware/](D:/Projects/Self/full Stack/E-Commerce/server.worktrees/create-readme-for-server-folder/middleware) — auth/validation middleware
- [model/](D:/Projects/Self/full Stack/E-Commerce/server.worktrees/create-readme-for-server-folder/model) — Mongoose models
- [utils/](D:/Projects/Self/full Stack/E-Commerce/server.worktrees/create-readme-for-server-folder/utils) — helpers (jwt, email, templates)
- [uploads/](D:/Projects/Self/full Stack/E-Commerce/server.worktrees/create-readme-for-server-folder/uploads) — temporary multer upload folder (local)

Notes & tips
- Images uploaded via multer are sent to Cloudinary and the temporary file path is used for upload. Ensure Cloudinary env vars are configured.
- Email uses SMTP (Gmail). For Gmail, configure an App Password if 2FA is enabled.
- Ensure CORS is configured for the CLIENT_URL used by the frontend.

Contributing
- Open issues or PRs for bugs or improvements. Add clear descriptions and steps to reproduce.

License
- License defined in package.json: ISC

If any part of this README should be changed (more detailed API docs, example requests, or environment variable defaults), say which sections to expand and more details to include.
