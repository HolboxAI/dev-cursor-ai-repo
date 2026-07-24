# TeaPost — Full-Stack E-Commerce

A premium loose-leaf tea shop built with **Spring Boot** (Java + JPA + REST) and
**React (Vite) + Tailwind CSS**. It includes modules for **Authentication, Users,
Categories, Products, Cart, and Orders**.

```
teapost/
├── backend/     Spring Boot + Maven REST API (MySQL/JPA, H2 default)
└── frontend/    React (Vite) + Tailwind CSS storefront
```

---

## Tech stack

| Layer     | Technology                                             |
|-----------|--------------------------------------------------------|
| Backend   | Java 17+, Spring Boot 3.3, Spring Security (JWT), JPA/Hibernate, Maven |
| Database  | MySQL (production) · H2 in-memory (default, zero-setup)  |
| Frontend  | React 18, Vite 5, React Router, Axios, Tailwind CSS 3    |

---

## Prerequisites

- **JDK 17+** (tested on JDK 24)
- **Maven 3.9+**
- **Node.js 18+** and **npm**
- **MySQL 8+** *(only if you use the MySQL profile — optional)*

---

## 1. Run the backend

```bash
cd teapost/backend
mvn spring-boot:run
```

- Starts on **http://localhost:8081**
- Uses an **in-memory H2 database by default**, so it runs with **zero setup**.
- On startup it **auto-seeds** 4 categories, 8 products, and 2 demo users.
- H2 console (dev): http://localhost:8081/h2-console  (JDBC URL `jdbc:h2:mem:teapost`, user `sa`, empty password)

### Demo accounts (auto-created)

| Role  | Email               | Password  |
|-------|---------------------|-----------|
| User  | `demo@teapost.com`  | `demo123` |
| Admin | `admin@teapost.com` | `admin123`|

### Using MySQL instead of H2

1. Ensure MySQL is running and create the database (or let the driver create it):
   ```sql
   CREATE DATABASE teapost;
   ```
2. Adjust credentials in `backend/src/main/resources/application-mysql.properties`
   (defaults to user `root`, empty password).
3. Run with the `mysql` profile:
   ```bash
   cd teapost/backend
   mvn spring-boot:run -Dspring-boot.run.profiles=mysql
   ```

---

## 2. Run the frontend

```bash
cd teapost/frontend
npm install
npm run dev
```

- Starts on **http://localhost:5173** (falls back to **5174** if 5173 is busy).
- The Vite dev server **proxies `/api` → `http://localhost:8081`**, so no CORS
  configuration is needed during development.

Open the printed URL in your browser and shop.

---

## REST API reference

Base URL: `http://localhost:8081/api`

### Auth (public)
| Method | Endpoint          | Body                              |
|--------|-------------------|-----------------------------------|
| POST   | `/auth/register`  | `{ name, email, password }`       |
| POST   | `/auth/login`     | `{ email, password }` → JWT       |

### Catalog (public GET)
| Method | Endpoint                        |
|--------|---------------------------------|
| GET    | `/products`                     |
| GET    | `/products?categoryId=1`        |
| GET    | `/products?search=green`        |
| GET    | `/products/{id}`                |
| GET    | `/categories`                   |
| GET    | `/categories/{id}`              |

### Cart (requires `Authorization: Bearer <token>`)
| Method | Endpoint                              | Notes                       |
|--------|---------------------------------------|-----------------------------|
| GET    | `/cart`                               | current user's cart         |
| POST   | `/cart/items`                         | `{ productId, quantity }`   |
| PUT    | `/cart/items/{itemId}?quantity=2`     | update quantity             |
| DELETE | `/cart/items/{itemId}`                | remove one line             |
| DELETE | `/cart`                               | empty the cart              |

### Orders (requires auth)
| Method | Endpoint             | Body                        |
|--------|----------------------|-----------------------------|
| POST   | `/orders/checkout`   | `{ shippingAddress }`       |
| GET    | `/orders`            | current user's orders       |
| GET    | `/orders/{id}`       | single order                |

### Users
| Method | Endpoint       | Notes                    |
|--------|----------------|--------------------------|
| GET    | `/users/me`    | authenticated profile    |

---

## Quick smoke test (curl)

```bash
# Login as the demo user and capture the token
TOKEN=$(curl -s -X POST http://localhost:8081/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"demo@teapost.com","password":"demo123"}' | python3 -c "import sys,json;print(json.load(sys.stdin)['token'])")

# Add a product to the cart
curl -s -X POST http://localhost:8081/api/cart/items \
  -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  -d '{"productId":1,"quantity":2}'

# Checkout
curl -s -X POST http://localhost:8081/api/orders/checkout \
  -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  -d '{"shippingAddress":"1 Tea Lane"}'
```
