# Quick Reference Guide - BookSwap Platform

## ⚡ Quick Start (5 minutes)

### 1. Backend Setup
```bash
cd bookswap-backend
# Edit application.properties with your database credentials
mvn clean install
mvn spring-boot:run
# ✅ Runs on http://localhost:8080
```

### 2. Frontend Setup
```bash
cd bookswap-frontend
npm install
npm run dev
# ✅ Runs on http://localhost:5173
```

### 3. Test the App
1. Open http://localhost:5173
2. Register a new user
3. Login
4. Add a book
5. Browse books
6. Send a request

---

## 🔗 Important URLs

| Service | URL | Port |
|---------|-----|------|
| Frontend | http://localhost:5173 | 5173 |
| Backend API | http://localhost:8080/api | 8080 |
| API Docs | http://localhost:8080/swagger-ui.html | 8080 |
| WebSocket | ws://localhost:8080/ws/notifications | 8080 |
| PostgreSQL | localhost | 5432 |
| Redis | localhost | 6379 |

---

## 🗄️ Database Quick Commands

```bash
# Connect to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE bookswap_db;

# List databases
\l

# Connect to database
\c bookswap_db

# List tables
\dt

# View table structure
\d users

# Exit
\q
```

---

## 📡 Common API Calls

### Authentication
```bash
# Register
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email":"user@test.com",
    "firstName":"John",
    "lastName":"Doe",
    "password":"pass123",
    "location":"NYC"
  }'

# Login
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@test.com","password":"pass123"}'
```

### Books
```bash
# Add book
curl -X POST http://localhost:8080/api/books \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title":"1984",
    "author":"George Orwell",
    "isbn":"978-0-451-52494-2",
    "genre":"Fiction",
    "condition":"GOOD"
  }'

# Search books
curl http://localhost:8080/api/books?q=fiction

# Get my books
curl -H "Authorization: Bearer YOUR_TOKEN" \
  http://localhost:8080/api/books/my-library
```

### Requests
```bash
# Create request
curl -X POST http://localhost:8080/api/requests \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "bookId":"book-uuid",
    "requestType":"BORROW",
    "borrowDays":14,
    "message":"I would love to read this!"
  }'

# Get my requests
curl -H "Authorization: Bearer YOUR_TOKEN" \
  http://localhost:8080/api/requests/my-requests

# Approve request
curl -X PUT http://localhost:8080/api/requests/{id}/approve \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

## 🔐 Default Credentials (Dev Only)

**Note**: Change in production!

```
Email: test@example.com
Password: password123
JWT Secret: bookswapjwtsecretkeythatisverylong123456789
```

---

## 📁 Key File Locations

### Backend
- **Main App**: `bookswap-backend/src/main/java/com/bookswap/BookSwapApplication.java`
- **Controllers**: `bookswap-backend/src/main/java/com/bookswap/controller/`
- **Services**: `bookswap-backend/src/main/java/com/bookswap/service/`
- **Entities**: `bookswap-backend/src/main/java/com/bookswap/entity/`
- **Config**: `bookswap-backend/src/main/resources/application.properties`

### Frontend
- **Main App**: `bookswap-frontend/src/App.jsx`
- **Pages**: `bookswap-frontend/src/pages/`
- **Components**: `bookswap-frontend/src/components/`
- **Services**: `bookswap-frontend/src/services/api.js`
- **Store**: `bookswap-frontend/src/context/authStore.js`

---

## 🛠️ Common Tasks

### Regenerate Database Tables
```bash
# In application.properties, change:
spring.jpa.hibernate.ddl-auto=update
# to:
spring.jpa.hibernate.ddl-auto=create-drop
# Then restart the application
```

### Check Backend Logs
```bash
tail -f bookswap-backend/target/bookswap.log
```

### Clear Frontend Build
```bash
cd bookswap-frontend
rm -rf node_modules dist
npm install
npm run build
```

### Test API with Postman
1. Import the API endpoints
2. Add `Authorization: Bearer {token}` header
3. Use `application/json` Content-Type
4. Test each endpoint

### Debug Frontend
```bash
# Open DevTools (F12)
# Check Console tab for errors
# Check Network tab for API calls
# Check Application > Storage for tokens
```

---

## 🚨 Troubleshooting

### Backend won't start
```
❌ Error: Cannot connect to PostgreSQL
✅ Solution: Ensure PostgreSQL is running: sudo systemctl start postgresql
```

```
❌ Error: Port 8080 already in use
✅ Solution: Kill process: lsof -i :8080 | kill -9 <PID>
```

### Frontend won't load
```
❌ CORS error when calling API
✅ Solution: Check backend is running and CORS is configured

❌ Blank screen or 404
✅ Solution: Check Vite dev server is running on 5173
```

### Database errors
```
❌ Cannot create database user
✅ Solution: createuser -U postgres bookswap_user

❌ Password authentication failed
✅ Solution: Check PostgreSQL credentials in application.properties
```

---

## 📊 Database Schema Quick Reference

```
users
├── id (UUID)
├── email (unique)
├── firstName
├── lastName
├── passwordHash
├── rating
└── createdAt

books
├── id (UUID)
├── title
├── author
├── isbn
├── genre
├── availability
├── owner_id (FK → users)
└── createdAt

book_requests
├── id (UUID)
├── book_id (FK → books)
├── requester_id (FK → users)
├── book_owner_id (FK → users)
├── requestType (BORROW, SWAP, DONATE)
├── status (PENDING, APPROVED, REJECTED, RETURNED)
├── borrowEndDate
└── createdAt

reviews
├── id (UUID)
├── book_request_id (FK)
├── reviewer_id (FK)
├── reviewed_user_id (FK)
├── rating (1-5)
└── comment

notifications
├── id (UUID)
├── user_id (FK)
├── type (BORROW_REQUEST, REQUEST_APPROVED, etc)
├── message
├── isRead
└── createdAt
```

---

## 🔑 Environment Variables

```bash
# Database
DATABASE_URL=jdbc:postgresql://localhost:5432/bookswap_db
DATABASE_USER=postgres
DATABASE_PASSWORD=postgres

# JWT
JWT_SECRET=your_secret_key_here

# Email (Optional)
MAIL_USERNAME=your-email@gmail.com
MAIL_PASSWORD=app_specific_password

# Redis (Optional)
REDIS_HOST=localhost
REDIS_PORT=6379
```

---

## 🧪 Testing Checklist

- [ ] User can register
- [ ] User can login
- [ ] User can add a book
- [ ] User can search books
- [ ] User can send borrow request
- [ ] Book owner receives notification
- [ ] Book owner can approve request
- [ ] Requester receives approval notification
- [ ] Book owner receives book return notification
- [ ] User can leave review
- [ ] User rating is updated

---

## 🚀 Production Deployment

### Pre-deployment Checklist
- [ ] Change JWT secret
- [ ] Update database credentials
- [ ] Configure email service
- [ ] Enable HTTPS/SSL
- [ ] Set up Redis
- [ ] Configure CDN
- [ ] Enable monitoring/logging
- [ ] Set up backups
- [ ] Load test

### Deploy Command
```bash
# Build backend
mvn clean package -DskipTests

# Build frontend
npm run build

# Start with Docker
docker-compose up -d
```

---

## 📚 Documentation Files to Read

1. **START HERE**: `README.md`
2. **Setup**: `SETUP_GUIDE.md`
3. **API**: `API_DOCUMENTATION.md`
4. **Database**: `DATABASE_SCHEMA.md`
5. **Architecture**: `ARCHITECTURE.md`
6. **Configuration**: `CONFIGURATION.md`

---

## 🆘 Get Help

| Issue | Solution |
|-------|----------|
| Backend error | Check logs: `mvn spring-boot:run` output |
| Frontend error | Open DevTools (F12) and check Console |
| API error | Check API documentation |
| Database error | Check PostgreSQL logs |
| Deployment error | Check Docker logs |

---

## ⏱️ Module Load Times

| Module | Load Time |
|--------|-----------|
| Backend startup | ~5-10 seconds |
| Frontend build | ~3-5 seconds |
| Database migration | ~2-3 seconds |
| First API call | ~500ms |
| Page navigation | <100ms |

---

## 💡 Tips & Tricks

1. **Use curl with jq for pretty JSON**
   ```bash
   curl http://localhost:8080/api/books | jq '.'
   ```

2. **Hot reload enabled for development**
   - Backend: Spring Boot DevTools (auto-reload on file change)
   - Frontend: Vite (instant HMR)

3. **Use Swagger UI**
   - Visit: http://localhost:8080/swagger-ui.html
   - Test endpoints directly from browser

4. **Check database with IDE**
   - IntelliJ IDEA has built-in database tools
   - VS Code with SQLTools extension

5. **Use PostMan for API testing**
   - Download: https://www.postman.com/downloads/
   - Import collection from Swagger endpoint

---

**Version**: 1.0.0  
**Last Updated**: May 5, 2026  
**Status**: ✅ Ready for Use
