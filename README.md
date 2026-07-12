# Bless Fashion House

A complete multi-module project scaffold for the Bless Fashion House website and backend.

## Project overview

This repository contains the current static frontend website, a working contact/newsletter backend, Gmail email sample utilities, and a planned architecture for a Spring Boot backend-powered e-commerce platform.

### Current contents
- `index.html`, `about.html`, `services.html`, `contact.html`, `shop.html`, `cart.html`, `checkout.html`, `account.html` — static storefront and commerce UI pages
- `css/` — shared site styling and cart/account experience styles
- `js/` — frontend interactivity, theme toggle, cart persistence, and animations
- `images/` — logo and site assets
- `server/` — Node.js backend for newsletter, contact form, PDF invoice generation, and SMTP/Gmail email support
- `src/main/java/com/bless/gmail/` — Java Gmail OAuth sample with email templates
- `frontend/` — scaffold folders for Home, Shop, About, Services, Gallery
- `backend/` — planned Spring Boot backend module
- `admin-dashboard/` — planned admin interface module
- `database/` — planned database artifacts and migrations
- `documentation/` — project docs, architecture, and setup guides

## Architecture overview

```
              Bless Fashion House

                           │
         ┌─────────────────┴─────────────────┐
         │                                   │
     Customer Website                  Admin Dashboard
         │                                   │
         └───────────────┬───────────────────┘
                         │
                Spring Boot Backend
                         │
 ┌──────────────┬──────────────┬──────────────┬──────────────┐
 │              │              │              │              │
Products      Orders        Customers     Contact       AI Assistant
Database      Database      Accounts      Messages
 │              │              │              │
 └──────────────┴──────────────┴──────────────┘
                         │
                     MySQL Database
                         │
        Gmail API • MTN MoMo • Airtel Money • Payment Gateway
```

## Core modules

### Frontend
- Home
- Shop
- About
- Services
- Gallery
- Contact
- Customer Account

### Backend
- Spring Boot API
- Authentication
- Products
- Orders
- Customers
- Contact Messages
- Email Service
- Payment Service
- AI Assistant

### Database
- Schema and migrations
- Product catalog
- Orders and payments
- Customers and accounts
- Contact messages and history

### Admin dashboard
- Message inbox
- Order management
- Product management
- Customer management
- Reports and analytics

### Documentation
- Architecture diagrams
- Setup guides
- API reference
- Deployment instructions

## What the backend manages

- Website content
- Product catalog
- Categories
- Inventory
- Shopping cart
- Customer accounts
- Orders
- Payments
- Contact form
- Email notifications
- Reviews
- Coupons
- Wishlists
- AI shopping assistant
- Admin dashboard
- Reports and analytics

## Technology stack

- **Frontend:** HTML, CSS, JavaScript (React later if desired)
- **Backend:** Java 21 + Spring Boot
- **Database:** MySQL or PostgreSQL
- **Authentication:** Spring Security
- **Email:** Gmail API
- **Image storage:** Cloudinary or local storage
- **Payments:** MTN MoMo, Airtel Money, Flutterwave, or another supported gateway
- **Hosting:** VPS, Render, Railway, Azure, AWS, or Java-compatible host

## Current working paths

### Frontend site
Open the site in a browser or run a local server:

```bash
python -m http.server 8000
```

Then open http://127.0.0.1:8000/

### Contact backend
Run from `server/`:

```bash
cd server
npm install
npm start
```

### Gmail sample
Use the Maven wrapper from the root:

```bash
export EMAIL_RECIPIENT="you@example.com"
./run-gmail.sh
```

On Windows PowerShell:

```powershell
.\run-gmail.ps1 -Recipient "you@example.com"
```

## Notes

- The repo currently includes a functional website and contact backend, plus a Gmail OAuth demo.
- The top-level directory also contains scaffolded modules for the future Spring Boot backend, admin dashboard, database scripts, and documentation.
- The architecture is designed so new features can be added without rebuilding the core backend.
