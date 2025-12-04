**GAPSENSE Backend**

Ye backend Node.js + Express + MongoDB app frontend repo ke liye banaya gaya hai. Yahan setup steps, environment variables, aur basic API usage mil jayega.

**Server structure**
- `src/` main source
- `src/config/` database config
- `src/controllers/` route logic
- `src/routes/` express routes
- `src/models/` mongoose schemas
- `src/middleware/` auth, logger, error handlers
- `src/utils/` helpers like mailer and token generators

**Required env variables (.env)**
Use `.env.example` as reference. Main variables:
- `PORT` - server port
- `MONGODB_URI` - mongo connection string
- `JWT_SECRET`, `JWT_REFRESH_SECRET`
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_EMAIL`, `SMTP_PASSWORD`
- `CLIENT_URL` - frontend origin

Quick setup (Windows PowerShell):
```powershell
cd backend
npm install
copy .env.example .env
# edit .env with your values
npm run dev
```

API notes (Hinglish):
- Register/Login: `/api/auth/register`, `/api/auth/login`
- Refresh token: `/api/auth/refresh-token` (uses httpOnly cookie)
- Forgot/reset password: `/api/auth/forgot-password`, `/api/auth/reset-password/:token`
- Posts: `/api/posts` (CRUD)
- Comments: `/api/comments` (create, delete)
- Mentors: `/api/mentors` (list, recommend)
- Bookings: `/api/bookings` (create, list)
- Admin: `/api/admin/users`, `/api/admin/posts` (admin only)

Postman collection is included as `postman_collection.json`.

Deployment hints:
- Set `NODE_ENV=production` and adjust cookie `secure` to `true` for HTTPS.
- Use process manager (PM2) or Docker for production.
