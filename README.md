<div align="center">

# ✨ Aurelia

**Вебзастосунок салону краси з онлайн-записом до майстрів**

![.NET](https://img.shields.io/badge/.NET_9-512BD4?style=flat-square&logo=dotnet&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL_15-4169E1?style=flat-square&logo=postgresql&logoColor=white)
![React](https://img.shields.io/badge/React_19-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white)

</div>

---

## 💅 Можливості

| Роль | Що доступно |
| --- | --- |
| **Гість** | Перегляд послуг за категоріями та майстрів, реєстрація і вхід |
| **Клієнт** | Запис у 4 кроки (послуга → майстер → дата й час → підтвердження), перегляд і скасування своїх записів |
| **Майстер** | Особистий кабінет: список записів, фільтр за статусом, зміна статусу |
| **Адмін** | Керування майстрами й послугами через API, робота із записами |

Запис проходить статуси `Pending` → `Confirmed` → `Completed` або `Cancelled`.

## 🧱 Стек

**Backend:** .NET 9, ASP.NET Core Web API, EF Core 9, PostgreSQL, FluentValidation, JWT Bearer, BCrypt, Swagger

**Frontend:** React 19, TypeScript, Vite, Tailwind CSS 4, Redux Toolkit, TanStack Query, React Router 7, React Hook Form, Zod, Axios

## 📁 Структура

```text
Aurelia/
├── client/client/src/
│   ├── api/                 # Axios-клієнт і запити до API
│   ├── components/          # Секції сторінок, BookingWizard, auth, management
│   ├── pages/               # HomePage, AuthPage, MasterCabinetPage
│   ├── store/               # Redux: стан авторизації
│   └── types/               # Типи, узгоджені з DTO
├── server/
│   ├── Aurelia.API/             # Контролери, Program.cs
│   ├── Aurelia.Application/     # Сервіси, DTO, валідатори, інтерфейси
│   ├── Aurelia.Domain/          # Сутності та енами
│   └── Aurelia.Infrastructure/  # EF Core, міграції, репозиторії, JWT
└── docker-compose.yml       # PostgreSQL
```

## 🚀 Запуск

**Потрібно:** .NET 9 SDK, Node.js, Docker і `dotnet-ef` (`dotnet tool install --global dotnet-ef`).

### 1. База даних

Скопіюйте `.env.example` у `.env` у корені проєкту і заповніть значення:

```bash
cp .env.example .env
```

- `POSTGRES_PASSWORD` — пароль до локальної БД;
- `Jwt__SecretKey` — ключ для підпису JWT, мінімум 32 символи (`openssl rand -hex 64`).

Без цих змінних API не запуститься.

```bash
docker compose up -d
```

### 2. Backend

```bash
cd server
dotnet ef database update --project Aurelia.Infrastructure --startup-project Aurelia.API
dotnet run --project Aurelia.API --launch-profile https
```

API: `https://localhost:7131` · Swagger: `https://localhost:7131/swagger`

### 3. Frontend

Залежності лежать у двох `package.json`, тому `npm install` потрібен в обох папках:

```bash
cd client
npm install
cd client
npm install
npm run dev
```

Застосунок: `http://localhost:5173`

## 🔌 API

Базовий шлях: `/api`. Для захищених маршрутів потрібен заголовок `Authorization: Bearer <token>`.

### Авторизація

| Метод | Маршрут | Доступ | Опис |
| --- | --- | --- | --- |
| `POST` | `/auth/register` | Усі | Реєстрація |
| `POST` | `/auth/login` | Усі | Вхід |
| `GET` | `/auth/me` | Авторизовані | Поточний користувач |

### Каталог

| Метод | Маршрут | Доступ | Опис |
| --- | --- | --- | --- |
| `GET` | `/categories` | Усі | Категорії з послугами |
| `GET` | `/masters` | Усі | Список майстрів |
| `GET` | `/masters/by-service/{serviceId}` | Усі | Майстри, які надають послугу |
| `GET` | `/masters/{id}/slots?serviceId=&date=` | Усі | Вільні часові слоти |

### Записи

| Метод | Маршрут | Доступ | Опис |
| --- | --- | --- | --- |
| `POST` | `/appointments` | Авторизовані | Створити запис |
| `GET` | `/appointments/my` | Авторизовані | Мої записи |
| `PATCH` | `/appointments/{id}/cancel` | Авторизовані | Скасувати запис |
| `GET` | `/management/appointments` | Admin, Master | Записи для керування |
| `PATCH` | `/management/appointments/{id}/status` | Admin, Master | Змінити статус |

### Адміністрування

Доступ лише для `Admin`.

| Метод | Маршрут | Опис |
| --- | --- | --- |
| `POST` | `/admin/masters` | Додати майстра |
| `PUT` | `/admin/masters/{id}` | Оновити майстра |
| `PATCH` | `/admin/masters/{id}/toggle-status` | Перемкнути статус майстра |
| `DELETE` | `/admin/masters/{id}` | Видалити майстра |
| `POST` | `/admin/services` | Додати послугу |
| `PUT` | `/admin/services/{id}` | Оновити послугу |
| `PATCH` | `/admin/services/{id}/toggle-status` | Перемкнути статус послуги |
| `DELETE` | `/admin/services/{id}` | Видалити послугу |

## 🗺️ Сторінки

| Шлях | Сторінка | Доступ |
| --- | --- | --- |
| `/` | Головна: про салон, послуги, майстри, запис | Усі |
| `/auth` | Вхід і реєстрація | Усі |
| `/master/cabinet` | Кабінет майстра | Master |
