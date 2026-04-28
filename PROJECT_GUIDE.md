# Cricket Club Management System - Documentation

## 🚀 Getting Started

### Backend (Laravel)
1. Navigate to `backend/` folder.
2. Run `composer install`.
3. Configure your `.env` (DB credentials).
4. Run `php artisan migrate --seed` (to create tables and the initial admin).
5. Default Admin Credentials:
   - **Email:** `admin@cricket.com`
   - **Password:** `admin123`
6. Run `php artisan serve --port=8000` to start the API.

### Frontend (React)
1. Navigate to `forntend/` folder.
2. Run `npm install`.
3. Run `npm run dev` to start the development server.

---

## ☁️ Hosting Guide

### 1. Deploying Laravel on Shared Hosting
1. Upload all files from the `backend/` folder to your site's root or a subdirectory.
2. Move the contents of the `public/` folder to the `public_html/` folder of your hosting.
3. Edit `index.php` in `public_html/` to point to the correct paths.
4. Configure `.env` with production DB details.
5. Set `APP_DEBUG=false` and `APP_ENV=production`.

### 2. Building React for Production
1. In `forntend/`, update `.env` with the production API URL.
2. Run `npm run build`.
3. Copy the contents of the `dist/` folder to your hosting.

---

## 🛠 Features (Updated with Bootstrap 5)
- **Framework:** Transitioned to **Bootstrap 5** for maximum reliability and ease of customization.
- **Role-based Auth:** Separate portals for Admin and Players.
- **Approval System:** Admin must approve player registrations.
- **Match Management:** Create matches and update scores per player.
- **Statistics:** Real-time calculation of runs, wickets, and play history.
- **News System:** Post club updates with images.
- **Responsive Design:** Mobile-first design using Bootstrap grid and components.
- **Icons:** Powered by **Bootstrap Icons**.
