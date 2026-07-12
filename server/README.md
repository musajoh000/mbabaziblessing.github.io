Bless Fashion House — Backend

This lightweight Express backend provides:

- POST `/api/newsletter` { email }
- POST `/api/contact` { name, email, message }
- GET `/api/invoice/:id` — returns a generated PDF invoice
- POST `/api/send` { to, subject, html } — generic SMTP send (configure via env)

Setup

1. Install dependencies:

```bash
cd server
npm install
```

2. Create `.env` from `.env.example` and update SMTP settings if you want to send email.

3. Start server:

```bash
npm start
```

Notes

- The server saves newsletter and contact submissions to `server/data/newsletter.json` and `server/data/contacts.json`.
- For Gmail sending, configure an SMTP relay (SMTP_HOST/SMTP_USER/SMTP_PASS) or use OAuth2-enabled transports — see Nodemailer docs.
