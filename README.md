<p align="center"><a href="https://laravel.com" target="_blank"><img src="https://raw.githubusercontent.com/laravel/art/master/logo-lockup/5%20SVG/2%20CMYK/1%20Full%20Color/laravel-logolockup-cmyk-red.svg" width="400" alt="Laravel Logo"></a></p>

<p align="center">
<a href="https://github.com/laravel/framework/actions"><img src="https://github.com/laravel/framework/workflows/tests/badge.svg" alt="Build Status"></a>
<a href="https://packagist.org/packages/laravel/framework"><img src="https://img.shields.io/packagist/dt/laravel/framework" alt="Total Downloads"></a>
<a href="https://packagist.org/packages/laravel/framework"><img src="https://img.shields.io/packagist/v/laravel/framework" alt="Latest Stable Version"></a>
<a href="https://packagist.org/packages/laravel/framework"><img src="https://img.shields.io/packagist/l/laravel/framework" alt="License"></a>
</p>

# About

Website Ikanmas adalah Website yang berisi informasi mengenai organisasi Ikanmas. Disini terdapat :

-   Informasi mengenai organisasi Ikanmas
-   Anggota-anggota Pengurus Ikanmas
-   Event yang sedang berlangsung, akan datang, dan selesai
-   Dokumentasi Event
-   Contact person
-   Blog

# Development

## Tech Stack

-   Laravel
-   MySQL
-   Inertia js
-   Tailwind CSS
-   React Js

## Updating the database
- change the migration file
- change the model in /app/model
- php artisan migrate:fresh (ini akan menghapus data)
- change controller in /app/Http/Controllers
- change CRUD frontend

## Page and Section

-   [ ] Hero Section
-   [ ] About Section
-   [ ] Events Section
-   [ ] Blog Section
-   [x] Pohon Anggota Section
-   [ ] Contact Section
-   [x] Login Page
-   [x] Register Page
-   [x] Forgot Password Page
-   [x] Reset Password Page

-   [ ] User Dashboard Page
-   [ ] User Profile Page
-   [ ] User Page

-   [ ] Admin Dashboard Page
-   [ ] CRUD Timeline Event
-   [ ] CRUD Blog
-   [ ] CRUD Pohon Anggota
-   [ ] CRUD Contact

### Pohon Anggota Section
Pengurus tahun 2025
- Ketua Umum
    - Wisam
- Divisi Kominfo
    - Fikri
    - Habib
    - Syahrul
    - Jack
- Divisi Hubungan Luar
    - Don
- Divisi Ekonomi Kreatif
    - Angga
- Divisi PPSDM
    - Hafidzh
- Divisi Wacana
    - Rafli
- Divisi BPH
    - Danang
    

## Time Planning

### Week 1

-   [x] Setup Laravel
-   [x] Setup Inertia js
-   [x] Setup Tailwind CSS
-   [x] Setup React Js
-   [x] Setup Database
-   [x] Basic CRUD
-   [x] Setup Authentication

### Week 2

-   [x] Setup GIT
-   [ ] Pohon Anggota Section (Fe and Be)(desktop and mobile)
-   [ ] Admin Dashboard CRUD Pohon Anggota (desktop and mobile)

### Week 3

-   [ ] Get Theme Color
-   [ ] Hero Section Design (light and dark) (desktop and mobile)
-   [ ] Hero Section Fe (desktop and mobile)

### Week 4

-   [ ] Hosting (fe and be)
-   [ ] Design Pohon Anggota (light and dark) (desktop and mobile)
-   [ ] Event Timeline Design (light and dark) (desktop and mobile)
-   [ ] Event Timeline (Fe and Be) (desktop and mobile)
-   [ ] Admin Dashboard CRUD Timeline (desktop and mobile)


### Week 5

-   [ ] About Section (Fe and Be)(desktop and mobile)
-   [ ] Admin Dashboard CRUD About section (desktop and mobile)
-   [ ] Blog Design (light and dark)(desktop and mobile)
-   [ ] Admin Dashboard CRUD Blog (desktop and mobile)
-   [ ] Blog Section (desktop and mobile)

### Week 6

-   [ ] Contact Section design (light and dark) (desktop and mobile)
-   [ ] Contact section (fe and be) (desktop and mobile)
-   [ ] Update data anggota, timeline event, blog, contact, dll

### Weeks ++

-   Fixing Bug
-   Update data anggota, timeline event, blog, contact, dll
-   Bayar biaya hosting dan domain

## About Laravel

Laravel is a web application framework with expressive, elegant syntax. We believe development must be an enjoyable and creative experience to be truly fulfilling. Laravel takes the pain out of development by easing common tasks used in many web projects, such as:

-   [Simple, fast routing engine](https://laravel.com/docs/routing).
-   [Powerful dependency injection container](https://laravel.com/docs/container).
-   Multiple back-ends for [session](https://laravel.com/docs/session) and [cache](https://laravel.com/docs/cache) storage.
-   Expressive, intuitive [database ORM](https://laravel.com/docs/eloquent).
-   Database agnostic [schema migrations](https://laravel.com/docs/migrations).
-   [Robust background job processing](https://laravel.com/docs/queues).
-   [Real-time event broadcasting](https://laravel.com/docs/broadcasting).

Laravel is accessible, powerful, and provides tools required for large, robust applications.

## Learning Laravel

Laravel has the most extensive and thorough [documentation](https://laravel.com/docs) and video tutorial library of all modern web application frameworks, making it a breeze to get started with the framework. You can also check out [Laravel Learn](https://laravel.com/learn), where you will be guided through building a modern Laravel application.

If you don't feel like reading, [Laracasts](https://laracasts.com) can help. Laracasts contains thousands of video tutorials on a range of topics including Laravel, modern PHP, unit testing, and JavaScript. Boost your skills by digging into our comprehensive video library.

## Laravel Sponsors

We would like to extend our thanks to the following sponsors for funding Laravel development. If you are interested in becoming a sponsor, please visit the [Laravel Partners program](https://partners.laravel.com).

### Premium Partners

-   **[Vehikl](https://vehikl.com)**
-   **[Tighten Co.](https://tighten.co)**
-   **[Kirschbaum Development Group](https://kirschbaumdevelopment.com)**
-   **[64 Robots](https://64robots.com)**
-   **[Curotec](https://www.curotec.com/services/technologies/laravel)**
-   **[DevSquad](https://devsquad.com/hire-laravel-developers)**
-   **[Redberry](https://redberry.international/laravel-development)**
-   **[Active Logic](https://activelogic.com)**

## Contributing

Thank you for considering contributing to the Laravel framework! The contribution guide can be found in the [Laravel documentation](https://laravel.com/docs/contributions).

## Code of Conduct

In order to ensure that the Laravel community is welcoming to all, please review and abide by the [Code of Conduct](https://laravel.com/docs/contributions#code-of-conduct).

## Security Vulnerabilities

If you discover a security vulnerability within Laravel, please send an e-mail to Taylor Otwell via [taylor@laravel.com](mailto:taylor@laravel.com). All security vulnerabilities will be promptly addressed.

## License

The Laravel framework is open-sourced software licensed under the [MIT license](https://opensource.org/licenses/MIT).
