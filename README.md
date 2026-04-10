# 🔐 User Authentication App — React + Spring Boot

A full-stack authentication system with Register, Login, Home, and Profile pages.

## 📁 Project Structure
```
auth-project/
├── frontend/   → React (CRA)
└── backend/    → Spring Boot + H2
```

---

## 🚀 Running the Project

### Step 1 — Backend (Spring Boot)
> **Requirements:** Java 17+, Maven 3.6+

```bash
cd backend
mvn spring-boot:run
```
Backend starts at: `http://localhost:8080`
H2 Console (DB viewer): `http://localhost:8080/h2-console`
- JDBC URL: `jdbc:h2:mem:authdb`
- Username: `sa`, Password: *(leave blank)*

---

### Step 2 — Frontend (React)
> **Requirements:** Node.js 16+, npm

```bash
cd frontend
npm install
npm start
```
App opens at: `http://localhost:3000`

---

## 🔗 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login and get userId |
| GET  | `/api/auth/profile/{userId}` | Fetch user profile by ID |

### Register Request Body
```json
{
  "fullName": "Jane Doe",
  "username": "janedoe",
  "email": "jane@example.com",
  "password": "secret123"
}
```

### Login Request Body
```json
{
  "username": "janedoe",
  "password": "secret123"
}
```

---

## 📐 Architecture

```
Browser
  │
  ├── React Router (protected routes)
  │     ├── /register  → Register.js
  │     ├── /login     → Login.js
  │     ├── /home      → Home.js       (protected)
  │     └── /profile   → Profile.js   (protected)
  │
  └── API calls → Spring Boot (port 8080)
        └── AuthController
              ├── AuthService
              └── UserRepository → H2 Database
```

---

## ⚠️ Production Notes
- Passwords are stored in plaintext for simplicity. Use **BCryptPasswordEncoder** in production.
- Replace H2 with **MySQL or PostgreSQL** for production (update `application.properties`).
- Add **JWT tokens** for stateless authentication.
- Move sensitive config to environment variables.

---

## 🛠 Tech Stack
- **Frontend:** React 18, React Router 6, CSS3
- **Backend:** Spring Boot 3, Spring Data JPA, H2 Database
- **Build:** Maven (backend), Create React App (frontend)
