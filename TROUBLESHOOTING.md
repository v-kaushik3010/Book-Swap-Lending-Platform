# Troubleshooting Guide - BookSwap Platform

## 🔴 Critical Issues

### Issue: Backend won't start - "Address already in use: 8080"

**Possible Causes:**
- Another application is using port 8080
- Previous backend process didn't shut down properly

**Solutions:**
```bash
# Check what's using port 8080
netstat -ano | findstr :8080              # Windows
lsof -i :8080                               # Mac/Linux

# Kill the process
taskkill /PID <PID> /F                    # Windows
kill -9 <PID>                               # Mac/Linux

# Or change the port in application.properties
server.port=8081
```

---

### Issue: "Cannot connect to PostgreSQL database"

**Possible Causes:**
- PostgreSQL not installed or running
- Wrong database name/credentials
- Port 5432 not accessible

**Solutions:**
```bash
# Check if PostgreSQL is running
psql --version                          # Check installation

# Start PostgreSQL
sudo systemctl start postgresql          # Linux
brew services start postgresql@14        # Mac
net start postgresql-x64-14              # Windows

# Verify connection
psql -U postgres -h localhost

# If database doesn't exist, create it
psql -U postgres
CREATE DATABASE bookswap_db;

# Check application.properties
spring.datasource.url=jdbc:postgresql://localhost:5432/bookswap_db
spring.datasource.username=postgres
spring.datasource.password=YOUR_PASSWORD
```

**Common Password Issues:**
```
❌ Error: password authentication failed for user "postgres"
✅ Solution 1: Reset PostgreSQL password
  psql -U postgres
  ALTER USER postgres PASSWORD 'newpassword';
  
✅ Solution 2: Update application.properties with correct password
```

---

### Issue: Frontend shows blank page or 404

**Possible Causes:**
- Vite dev server not running
- Port 5173 already in use
- Build errors in React code

**Solutions:**
```bash
cd bookswap-frontend

# Check Node.js installation
node --version
npm --version

# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install

# Run with detailed error output
npm run dev -- --debug

# Check if port 5173 is available
netstat -ano | findstr :5173

# If port is in use, kill it or change port
# In vite.config.js:
# server: { port: 3000 }

# Check for console errors
# Open DevTools (F12) → Console tab
```

---

### Issue: CORS errors when calling backend API

**Error Message:**
```
Access to XMLHttpRequest blocked by CORS policy
```

**Causes:**
- Backend not running
- Incorrect CORS configuration
- Frontend URL not whitelisted

**Solutions:**
```bash
# 1. Ensure backend is running on 8080
curl http://localhost:8080/api/books

# 2. Check SecurityConfig for CORS configuration
# File: bookswap-backend/src/main/java/com/bookswap/config/SecurityConfig.java

# Should have:
cors.allowedOrigins("http://localhost:3000", "http://localhost:5173")

# 3. Verify frontend is calling correct API URL
# File: bookswap-frontend/src/services/api.js
# Should have: baseURL: 'http://localhost:8080/api'

# 4. Check browser console for exact error
# DevTools → Network tab → Click failed request → Headers tab
```

---

## 🟠 Common Backend Issues

### Issue: "Could not find or load main class com.bookswap.BookSwapApplication"

**Causes:**
- Maven build failed
- Java not installed
- Wrong project structure

**Solutions:**
```bash
# Verify Java installation
java -version

# Clean and rebuild
cd bookswap-backend
mvn clean install
mvn compile

# Check for compilation errors
mvn clean verify

# Run with explicit main class
mvn spring-boot:run -Dspring-boot.run.main-class=com.bookswap.BookSwapApplication
```

---

### Issue: "400 Bad Request" on login/registration

**Possible Causes:**
- Invalid request payload
- Missing required fields
- Invalid email format

**Solutions:**
```bash
# Check request format (all fields required for registration)
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email":"user@test.com",
    "firstName":"John",
    "lastName":"Doe",
    "password":"password123",
    "location":"City"
  }'

# For login, only email and password needed
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email":"user@test.com",
    "password":"password123"
  }'

# Check backend logs for validation errors
```

---

### Issue: "401 Unauthorized" on protected endpoints

**Causes:**
- No JWT token provided
- Token expired or invalid
- Wrong header format

**Solutions:**
```bash
# Correct header format
Authorization: Bearer eyJhbGciOiJIUzUxMiJ9...

# Get new token by logging in
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@test.com","password":"password123"}'

# Verify token is stored in localStorage (Frontend)
# DevTools → Application → Storage → Local Storage
# Look for key: "bookswap-token"

# Check token expiration in browser console
# const token = localStorage.getItem('bookswap-token');
# Tokens expire after 24 hours

# If expired, use refresh token
curl -X POST http://localhost:8080/api/auth/refresh \
  -H "Authorization: Bearer REFRESH_TOKEN"
```

---

### Issue: "Hibernate could not parse mapping class"

**Causes:**
- Entity annotations incorrect
- Database type mismatch
- Missing @Entity annotation

**Solutions:**
```bash
# Clean and rebuild entire project
cd bookswap-backend
mvn clean
mvn install

# Check entity files for annotations
# All entity classes should have:
# @Entity
# @Table(name="table_name")
# public class ClassName { }

# Verify all repository interfaces extend JpaRepository
# @Repository
# public interface NameRepository extends JpaRepository<Entity, UUID> { }

# Check for circular JPA relationships
# Use @JsonBackReference/@JsonManagedReference if needed
```

---

### Issue: Connection timeout on health check

**Causes:**
- Database not responding
- Network connectivity issue
- Firewall blocking connection

**Solutions:**
```bash
# Test database connection directly
psql -U postgres -h localhost -d bookswap_db

# Use netcat to check port
nc -zv localhost 5432

# Check firewall (Windows)
netsh interface portproxy show all

# Clear connection pool (in code)
# Restart application: mvn spring-boot:run

# Increase connection timeout in application.properties
spring.datasource.hikari.connection-timeout=10000
spring.datasource.hikari.maximum-pool-size=5
```

---

## 🟡 Common Frontend Issues

### Issue: "Cannot find module" errors

**Causes:**
- Dependencies not installed
- Wrong import paths
- Typo in filename

**Solutions:**
```bash
cd bookswap-frontend

# Reinstall all dependencies
npm install

# Check package.json for all required packages:
# - react
# - react-dom
# - react-router-dom
# - axios
# - zustand
# - lucide-react
# - tailwindcss
# - react-hot-toast

# Check import statement format
# ✅ Correct: import Button from '@/components/Button'
# ❌ Wrong: import Button from './components/Button.jsx'

# Look for typos
# ✅ Correct: authStore.js
# ❌ Wrong: authstore.js or auth-store.js
```

---

### Issue: Styles not applying (Tailwind not working)

**Causes:**
- Tailwind CSS not configured
- CSS files not imported
- Template paths incorrect

**Solutions:**
```bash
# Check tailwind.config.js exists
# Should have content paths:
content: [
  './index.html',
  './src/**/*.{js,jsx}',
]

# Check globals imported in App.jsx
import './index.css'

# Check index.css has Tailwind directives
@tailwind base;
@tailwind components;
@tailwind utilities;

# Rebuild CSS
npm run build

# Clear browser cache
# DevTools → Settings → Disable cache (while DevTools open)
```

---

### Issue: "Cannot read property 'token' of undefined"

**Causes:**
- useAuthStore not initialized
- localStorage cleared
- Component rendered before auth loaded

**Solutions:**
```bash
# Check that authStore is properly initialized
# File: src/context/authStore.js
# Should export: export const useAuthStore = create(...)

# Verify store is imported correctly
import { useAuthStore } from '@/context/authStore'

# Check component uses hook correctly
const { token } = useAuthStore()
// Use token only in useEffect or after checking if defined

// Safe usage:
const token = useAuthStore(state => state.token)
if (!token) return <Loading />

# Check localStorage isn't cleared
# DevTools → Application → Storage → Local Storage
```

---

### Issue: API call returns 404 "Endpoint not found"

**Causes:**
- Wrong API endpoint URL
- Backend not running
- Typo in endpoint path

**Solutions:**
```bash
# Verify backend is running
curl http://localhost:8080/api/health

# Check correct endpoint in API_DOCUMENTATION.md

# Common endpoints:
# ✅ POST /api/auth/register
# ✅ POST /api/auth/login
# ✅ GET /api/books
# ✅ POST /api/books
# ✅ GET /api/books/{id}

# Check for typos in api.js
// ✅ Correct
GET: `${BASE_URL}/books`

// ❌ Wrong
GET: `${BASE_URL}/bools`  // typo

# Test with curl
curl http://localhost:8080/api/books
```

---

### Issue: WebSocket connection fails

**Causes:**
- Backend WebSocket endpoint not configured
- Wrong WebSocket URL
- Token not provided in query params

**Solutions:**
```bash
# Check WebSocketConfig in backend
# File: src/main/java/com/bookswap/config/WebSocketConfig.java
# Should register endpoint: /ws/notifications

# Check WebSocket service in frontend
// File: src/services/websocket.js
const token = useAuthStore.getState().token
const ws = new WebSocket(`ws://localhost:8080/ws/notifications?token=${token}`)

# Test endpoint with curl
curl -i -N -H "Connection: Upgrade" -H "Upgrade: websocket" \
  -H "Sec-WebSocket-Key: SGVsbG8sIHdvcmxkIQ==" \
  -H "Sec-WebSocket-Version: 13" \
  "http://localhost:8080/ws/notifications"

# Check browser DevTools Network tab for WS connections
```

---

### Issue: "react-router-dom v6 route not matching"

**Causes:**
- Wrong path syntax
- Nested routes not configured
- ProtectedRoute not working

**Solutions:**
```bash
# Check React Router v6 syntax in App.jsx
// ✅ Correct v6 syntax
<Route path="/dashboard" element={<Dashboard />} />

// ❌ Old v5 syntax
<Route exact path="/dashboard" component={Dashboard} />

# Check ProtectedRoute component
// Should check isAuthenticated and redirect to /login

# Verify route order (specific routes before wildcard)
<Route path="/dashboard" element={<Dashboard />} />
<Route path="/books/:id" element={<BookDetail />} />
<Route path="*" element={<NotFound />} />  // Wildcard last

# Check case sensitivity
// ✅ Correct: /MyLibrary
// ❌ Wrong case: /myLibrary
```

---

## 🟢 Performance Issues

### Issue: App loads slowly

**Causes:**
- Large bundle size
- Inefficient renders
- Network latency

**Solutions:**
```bash
# Check bundle size
cd bookswap-frontend
npm run build
# Check dist/ folder size

# Analyze what's large
npm install -D vite-plugin-visualizer
# Add to vite.config.js and run build

# Optimize imports
// Instead of: import { Button, Card } from '@/components'
// Use: import Button from '@/components/Button'

# Memoize components
import { memo } from 'react'
export default memo(BookCard)

# Use React DevTools Profiler
# DevTools → Profiler tab → Record → Stop → Analyze
```

---

### Issue: API calls are slow

**Causes:**
- Database queries unoptimized
- Network latency
- No pagination/filtering

**Solutions:**
```bash
# Check database indexes
# File: DATABASE_SCHEMA.md
# Ensure indexes on commonly searched columns

# Add pagination to list endpoints
// In frontend api.js
getAllBooks: (page = 0, size = 10) => 
  get(`/books?page=${page}&size=${size}`)

// In backend controller
@GetMapping
public Page<BookDTO> getBooks(Pageable pageable) { }

# Use CDN for static assets
# Configure in backend for static resource caching

# Check request/response size
# DevTools → Network → Sort by Size
```

---

## 🟣 Data Issues

### Issue: Data not persisting in database

**Causes:**
- Transaction not committed
- Entity not properly mapped
- Primary key issue

**Solutions:**
```bash
# Check @Transactional annotation
@Service
@Transactional  // Required for commits
public class BookService { }

# Verify entity has @Id and @GeneratedValue
@Entity
public class Book {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;
}

# Check cascading rules
@OneToMany(cascade = CascadeType.ALL)
private List<BookRequest> requests;

# Query database directly to verify
psql -U postgres -d bookswap_db
SELECT * FROM books;
SELECT * FROM users;

# Check Hibernate logs
logging.level.org.hibernate.SQL=DEBUG
logging.level.org.hibernate.type.descriptor.sql.BasicBinder=TRACE
```

---

### Issue: Foreign key constraint violation

**Error:**
```
ERROR: insert or update on table violates foreign key constraint
```

**Solutions:**
```bash
# The parent record must exist first
// ✅ Correct sequence
1. Create user
2. Create book with user_id reference
3. Create book_request with book_id and user_id references

// ❌ Wrong
1. Create book (user doesn't exist)

# Check database relationships
psql -d bookswap_db
\d book_requests
# Should show: book_id → books.id, owner_id → users.id

# Ensure cascade delete is configured if needed
@OneToMany(cascade = CascadeType.ALL, orphanRemoval = true)
private List<BookRequest> requests;

# Test manually
INSERT INTO books (id, title, owner_id) 
VALUES ('123', 'Title', 'user-123');
# user-123 must exist in users table
```

---

### Issue: Duplicate entries in database

**Causes:**
- No unique constraint
- API called multiple times
- Race condition

**Solutions:**
```bash
# Add unique constraint
@Entity
public class User {
    @Column(unique = true)
    private String email;
}

// Or in SQL
ALTER TABLE users ADD CONSTRAINT unique_email UNIQUE(email);

# Check for idempotency
@PostMapping
public ResponseEntity<?> createBook(@RequestBody BookCreateDTO dto) {
    // Should check if exists before creating
    if (bookRepository.findByIsbn(dto.getIsbn()).isPresent()) {
        return ResponseEntity.status(409).build();  // Conflict
    }
}

# Use database constraints in application.properties
spring.jpa.database-platform=org.hibernate.dialect.PostgreSQLDialect
```

---

## 🔧 Debug Techniques

### Backend Debugging

**1. Enable SQL Logging**
```bash
# In application.properties
logging.level.org.hibernate.SQL=DEBUG
logging.level.org.hibernate.type.descriptor.sql.BasicBinder=TRACE

# See actual SQL queries executed
```

**2. Add Request/Response Logging**
```bash
# In application.properties
logging.level.org.springframework.web=DEBUG
logging.level.org.springframework.security=DEBUG
```

**3. Use Spring Boot Actuator**
```bash
# In pom.xml (already included)
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-actuator</artifactId>
</dependency>

# Endpoints:
http://localhost:8080/actuator/health
http://localhost:8080/actuator/metrics
http://localhost:8080/actuator/env
```

**4. Debug Mode**
```bash
mvn spring-boot:run -Dspring-boot.run.arguments="--debug"

# Or attach debugger in IDE
# Set breakpoints and step through code
```

---

### Frontend Debugging

**1. Browser DevTools**
- F12 or Ctrl+Shift+I
- Console tab: See errors and logs
- Network tab: Check API calls
- Application tab: View localStorage, sessionStorage
- Debugger tab: Set breakpoints

**2. React DevTools**
```bash
npm install react-devtools
npx react-devtools

# Then in browser: Tools → React DevTools Components
# View component hierarchy and props
```

**3. Redux DevTools (Zustand)**
```bash
# install zustand devtools
npm install zustand/middleware

# See state changes in real-time
# DevTools → Redux tab
```

**4. Network Request Tracing**
```javascript
// In DevTools Console
// View all API calls
console.log(localStorage.getItem('bookswap-token'))

// Monitor specific requests
const observer = new PerformanceObserver((list) => {
  for (const entry of list.getEntries()) {
    console.log(entry.name, entry.duration);
  }
});
observer.observe({ entryTypes: ["resource"] });
```

---

## 📋 System Health Check

Run this to verify everything is working:

```bash
#!/bin/bash

echo "=== BookSwap System Health Check ==="

echo "1. PostgreSQL"
psql -U postgres -c "SELECT version();" && echo "✅ PostgreSQL OK" || echo "❌ PostgreSQL FAILED"

echo "2. Java"
java -version && echo "✅ Java OK" || echo "❌ Java FAILED"

echo "3. Maven"
mvn --version && echo "✅ Maven OK" || echo "❌ Maven FAILED"

echo "4. Node.js"
node --version && echo "✅ Node OK" || echo "❌ Node FAILED"

echo "5. npm"
npm --version && echo "✅ npm OK" || echo "❌ npm FAILED"

echo "6. Backend Port 8080"
curl -s http://localhost:8080/api/health && echo "✅ Backend OK" || echo "❌ Backend NOT RUNNING"

echo "7. Frontend Port 5173"
curl -s http://localhost:5173 > /dev/null && echo "✅ Frontend OK" || echo "⚠️ Frontend not verified"

echo "=== Health Check Complete ==="
```

---

## 🚨 Emergency Recovery

**If everything is broken:**

```bash
# 1. Stop all processes
pkill -f "java"
pkill -f "node"

# 2. Clean build directories
cd bookswap-backend
mvn clean
rm -rf target/

cd ../bookswap-frontend
rm -rf node_modules dist

# 3. Restart database
sudo systemctl restart postgresql

# 4. Rebuild from scratch
cd bookswap-backend
mvn install -DskipTests

cd ../bookswap-frontend
npm install

# 5. Start fresh
cd bookswap-backend
mvn spring-boot:run

# In another terminal
cd bookswap-frontend
npm run dev

# 6. If still broken, check logs
tail -f bookswap-backend/target/logs/app.log
```

---

## 📞 Getting More Help

1. **Check logs first**: Almost always contains the answer
2. **Read API_DOCUMENTATION.md**: Verify endpoint usage
3. **Read SETUP_GUIDE.md**: Check configuration
4. **Check GitHub Issues**: Your question might be answered
5. **Stack Overflow**: Tag: spring-boot, react, postgresql

---

**Last Updated**: May 5, 2026  
**Version**: 1.0.0
