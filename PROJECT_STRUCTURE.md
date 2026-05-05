# BookSwap & Lending Platform - Complete Project Structure

## 📁 Project Overview

This is a **full-stack Book Swap & Lending Platform** built with Spring Boot (Backend) and React (Frontend).

### Quick Links
- [Main README](./README.md) - Project overview and features
- [Setup Guide](./SETUP_GUIDE.md) - Installation and configuration
- [API Documentation](./API_DOCUMENTATION.md) - Complete API reference
- [Database Schema](./DATABASE_SCHEMA.md) - ERD and SQL definitions
- [Architecture](./ARCHITECTURE.md) - System design and diagrams

---

## 📂 Directory Structure

```
bookswap_project/
│
├── 📄 README.md                    ← Start here!
├── 📄 SETUP_GUIDE.md              ← Installation instructions
├── 📄 API_DOCUMENTATION.md        ← API endpoints
├── 📄 DATABASE_SCHEMA.md          ← Database design
├── 📄 ARCHITECTURE.md             ← System architecture
├── 📄 .gitignore                  ← Git ignore rules
│
├── 📁 bookswap-backend/           ← Spring Boot Backend
│   ├── pom.xml                    ← Maven dependencies
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/bookswap/
│   │   │   │   ├── BookSwapApplication.java    ← Main entry point
│   │   │   │   │
│   │   │   │   ├── 📁 entity/                  ← JPA Entities
│   │   │   │   │   ├── User.java
│   │   │   │   │   ├── Book.java
│   │   │   │   │   ├── BookRequest.java
│   │   │   │   │   ├── Review.java
│   │   │   │   │   └── Notification.java
│   │   │   │   │
│   │   │   │   ├── 📁 dto/                     ← Data Transfer Objects
│   │   │   │   │   ├── UserDTO.java
│   │   │   │   │   ├── BookDTO.java
│   │   │   │   │   ├── BookRequestDTO.java
│   │   │   │   │   ├── ReviewDTO.java
│   │   │   │   │   └── NotificationDTO.java
│   │   │   │   │
│   │   │   │   ├── 📁 repository/              ← Data Access Layer
│   │   │   │   │   ├── UserRepository.java
│   │   │   │   │   ├── BookRepository.java
│   │   │   │   │   ├── BookRequestRepository.java
│   │   │   │   │   ├── ReviewRepository.java
│   │   │   │   │   └── NotificationRepository.java
│   │   │   │   │
│   │   │   │   ├── 📁 service/                 ← Business Logic
│   │   │   │   │   ├── AuthService.java
│   │   │   │   │   ├── BookService.java
│   │   │   │   │   ├── BookRequestService.java
│   │   │   │   │   ├── ReviewService.java
│   │   │   │   │   ├── UserService.java
│   │   │   │   │   ├── NotificationService.java
│   │   │   │   │   └── CustomUserDetailsService.java
│   │   │   │   │
│   │   │   │   ├── 📁 controller/              ← REST Controllers
│   │   │   │   │   ├── AuthController.java
│   │   │   │   │   ├── BookController.java
│   │   │   │   │   ├── BookRequestController.java
│   │   │   │   │   ├── ReviewController.java
│   │   │   │   │   ├── NotificationController.java
│   │   │   │   │   └── UserController.java
│   │   │   │   │
│   │   │   │   ├── 📁 security/                ← Security & JWT
│   │   │   │   │   ├── JwtTokenProvider.java
│   │   │   │   │   ├── JwtAuthenticationFilter.java
│   │   │   │   │   └── JwtAuthentication.java
│   │   │   │   │
│   │   │   │   ├── 📁 config/                  ← Configuration
│   │   │   │   │   ├── SecurityConfig.java
│   │   │   │   │   ├── WebSocketConfig.java
│   │   │   │   │   └── MailConfig.java
│   │   │   │   │
│   │   │   │   └── 📁 util/                    ← Utilities
│   │   │   │       └── ModelMapperConfig.java
│   │   │   │
│   │   │   └── resources/
│   │   │       └── application.properties      ← Configuration file
│   │   │
│   │   └── test/                              ← Unit tests
│   │
│   └── target/                    ← Built JAR file (after build)
│
├── 📁 bookswap-frontend/          ← React Frontend
│   ├── package.json               ← NPM dependencies
│   ├── vite.config.js             ← Vite configuration
│   ├── tailwind.config.js         ← Tailwind CSS config
│   ├── postcss.config.js          ← PostCSS config
│   ├── .gitignore
│   ├── index.html                 ← HTML entry point
│   │
│   └── src/
│       ├── main.jsx               ← React entry point
│       ├── App.jsx                ← Main App component
│       ├── index.css              ← Global styles
│       │
│       ├── 📁 pages/              ← Page components
│       │   ├── Login.jsx
│       │   ├── Register.jsx
│       │   ├── Dashboard.jsx
│       │   ├── MyLibrary.jsx
│       │   ├── MyRequests.jsx
│       │   └── BookDetail.jsx
│       │
│       ├── 📁 components/         ← Reusable components
│       │   ├── Navbar.jsx
│       │   ├── BookCard.jsx
│       │   ├── BookRequestCard.jsx
│       │   ├── AddBookModal.jsx
│       │   ├── RequestCard.jsx
│       │   └── NotificationPanel.jsx
│       │
│       ├── 📁 services/           ← API services
│       │   ├── api.js             ← Axios instance & API calls
│       │   └── websocket.js       ← WebSocket hook
│       │
│       ├── 📁 context/            ← State management
│       │   └── authStore.js       ← Zustand stores
│       │
│       └── 📁 styles/             ← Additional styles
│
└── 📁 node_modules/               ← Frontend dependencies (after npm install)
```

---

## 🚀 Quick Start Commands

### Backend
```bash
cd bookswap-backend
mvn clean install
mvn spring-boot:run
# Runs on http://localhost:8080
```

### Frontend
```bash
cd bookswap-frontend
npm install
npm run dev
# Runs on http://localhost:5173
```

---

## 🔑 Key Features by Module

### Authentication Module
- **Files**: `AuthController.java`, `AuthService.java`, `JwtTokenProvider.java`
- **Features**: Registration, Login, JWT token generation
- **Endpoints**: `POST /api/auth/register`, `POST /api/auth/login`

### Book Management Module
- **Files**: `BookController.java`, `BookService.java`, `Book.java`
- **Features**: Add, Edit, Delete, Search, Filter books
- **Endpoints**: CRUD operations on `/api/books`

### Request Management Module
- **Files**: `BookRequestController.java`, `BookRequestService.java`
- **Features**: Create requests, Approve/Reject, Track status
- **Endpoints**: `/api/requests` - full request lifecycle management

### Review & Rating Module
- **Files**: `ReviewController.java`, `ReviewService.java`
- **Features**: Leave reviews, Calculate ratings
- **Endpoints**: `POST /api/reviews`, `GET /api/reviews/user/{userId}`

### Notification Module
- **Files**: `NotificationController.java`, `NotificationService.java`
- **Features**: Real-time WebSocket notifications, Email alerts
- **Endpoints**: `/api/notifications`, `ws://localhost:8080/ws/notifications`

### User Management Module
- **Files**: `UserController.java`, `UserService.java`
- **Features**: Profile management, View user info
- **Endpoints**: `GET /api/users`, `PUT /api/users/{id}`

---

## 📊 Database Tables

| Table | Purpose | Key Columns |
|-------|---------|------------|
| `users` | User accounts & profiles | id, email, firstName, lastName, rating |
| `books` | Book catalog | id, title, author, genre, owner_id, availability |
| `book_requests` | Borrow/swap requests | id, book_id, requester_id, status, borrowEndDate |
| `reviews` | User ratings & reviews | id, bookRequestId, reviewer_id, rating, comment |
| `notifications` | User notifications | id, user_id, type, title, message, isRead |

---

## 🔐 Security Features

✅ JWT Token-based authentication
✅ BCrypt password hashing
✅ Spring Security configuration
✅ CORS protection
✅ Request validation
✅ Role-based access control
✅ Secure WebSocket connections

---

## 🛠️ Technology Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| **Frontend** | React | 18.2 |
| | Vite | 4.4 |
| | Tailwind CSS | 3.3 |
| | Zustand | 4.4 |
| **Backend** | Spring Boot | 3.1.5 |
| | Java | 17 |
| | Maven | 3.8+ |
| **Database** | PostgreSQL | 12+ |
| **Cache** | Redis | 6+ (optional) |
| **Other** | JWT | 0.11.5 |
| | WebSocket | Native |

---

## 📝 File Naming Conventions

- **Components**: PascalCase (e.g., `BookCard.jsx`)
- **Pages**: PascalCase (e.g., `Dashboard.jsx`)
- **Services**: camelCase (e.g., `bookAPI`)
- **Java Classes**: PascalCase (e.g., `BookService.java`)
- **Java Interfaces**: PascalCase starting with I or Repository suffix
- **Utilities**: camelCase (e.g., `modelMapper`)

---

## 🧪 Testing

### Backend Tests
```bash
cd bookswap-backend
mvn test
```

### Frontend Tests
```bash
cd bookswap-frontend
npm test
```

---

## 📚 Documentation Files

1. **README.md** - Project overview
2. **SETUP_GUIDE.md** - Detailed setup instructions
3. **API_DOCUMENTATION.md** - Complete API reference with examples
4. **DATABASE_SCHEMA.md** - Database design and SQL
5. **ARCHITECTURE.md** - System design and diagrams
6. **This file** - Project structure and navigation

---

## 🔗 API Base URL
- Development: `http://localhost:8080/api`
- Production: `https://api.bookswap.com/api`

---

## 🆘 Common Issues

**Backend won't start?**
- Check PostgreSQL is running
- Check port 8080 isn't in use
- Verify database configuration

**Frontend won't load?**
- Check backend is running
- Clear browser cache
- Check console for errors

**Database connection error?**
- Verify database exists
- Check username/password
- Ensure PostgreSQL service is running

---

## 📞 Support Resources

- [Spring Boot Docs](https://spring.io/projects/spring-boot)
- [React Docs](https://react.dev)
- [PostgreSQL Docs](https://www.postgresql.org/docs/)
- [JWT.io](https://jwt.io/)
- [Vite Docs](https://vitejs.dev/)

---

## 🎯 Next Steps

1. Follow [SETUP_GUIDE.md](./SETUP_GUIDE.md) to set up the project
2. Review [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) for available endpoints
3. Check [ARCHITECTURE.md](./ARCHITECTURE.md) for system design
4. Start developing! 🚀

---

**Last Updated**: May 5, 2026  
**Project Status**: ✅ Complete and Ready for Development
