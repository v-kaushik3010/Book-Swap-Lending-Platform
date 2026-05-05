# Setup Guide - BookSwap Platform

## Prerequisites
- Java 17 or higher
- Node.js 16+ and npm
- PostgreSQL 12+
- Redis (optional, for caching)
- Git

## Step 1: Database Setup

### PostgreSQL Installation

**Windows:**
1. Download from https://www.postgresql.org/download/windows/
2. Follow the installer
3. Remember your password for postgres user

**macOS:**
```bash
brew install postgresql
brew services start postgresql
```

**Linux (Ubuntu):**
```bash
sudo apt-get update
sudo apt-get install postgresql postgresql-contrib
sudo systemctl start postgresql
```

### Create Database

```bash
# Connect to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE bookswap_db;

# Exit
\q
```

## Step 2: Backend Setup

### 1. Navigate to Backend Directory
```bash
cd bookswap-backend
```

### 2. Configure Database Connection
Edit `src/main/resources/application.properties`:
```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/bookswap_db
spring.datasource.username=postgres
spring.datasource.password=your_postgres_password
```

### 3. Configure Email (Optional)
For email notifications, configure:
```properties
spring.mail.username=your-email@gmail.com
spring.mail.password=your-app-password
```

For Gmail, use App Password from Google Account settings.

### 4. Build Backend
```bash
mvn clean install
```

### 5. Run Backend
```bash
mvn spring-boot:run
```

Backend will start on `http://localhost:8080`

Check if it's running:
```bash
curl http://localhost:8080/swagger-ui.html
```

## Step 3: Frontend Setup

### 1. Navigate to Frontend Directory
```bash
cd ../bookswap-frontend
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Start Development Server
```bash
npm run dev
```

Frontend will start on `http://localhost:5173`

## Step 4: Verify Installation

### Backend Health Check
```bash
curl http://localhost:8080/actuator/health
```

### Frontend Access
Open browser and go to `http://localhost:5173`

### Test API
```bash
# Register user
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email":"test@example.com",
    "firstName":"Test",
    "lastName":"User",
    "password":"password123",
    "location":"New York"
  }'
```

## Common Issues & Solutions

### Port Already in Use

**Backend (Port 8080):**
```bash
# Find process using port 8080
lsof -i :8080

# Kill process
kill -9 <PID>
```

**Frontend (Port 5173):**
```bash
# Find process using port 5173
lsof -i :5173

# Kill process
kill -9 <PID>
```

### Database Connection Error
1. Check PostgreSQL is running
2. Verify database name, username, password
3. Ensure port 5432 is not blocked

### Maven Build Fails
```bash
# Clear Maven cache
mvn clean

# Rebuild
mvn install
```

### npm Dependencies Error
```bash
# Clear npm cache
npm cache clean --force

# Reinstall
rm -rf node_modules package-lock.json
npm install
```

## Development Workflow

### Backend Development
1. Make changes to Java files
2. Spring Boot will auto-reload (if using DevTools)
3. Test with Postman or curl

### Frontend Development
1. Make changes to React files
2. Vite will hot-reload automatically
3. Check browser console for errors

## Building for Production

### Backend
```bash
cd bookswap-backend
mvn clean package -DskipTests
java -jar target/bookswap-backend-1.0.0.jar
```

### Frontend
```bash
cd bookswap-frontend
npm run build
# dist/ folder will contain production build
```

## Docker Setup (Optional)

### Build Docker Images

**Backend:**
```bash
cd bookswap-backend
docker build -t bookswap-backend:1.0 .
docker run -p 8080:8080 bookswap-backend:1.0
```

**Frontend:**
```bash
cd bookswap-frontend
docker build -t bookswap-frontend:1.0 .
docker run -p 80:80 bookswap-frontend:1.0
```

## Debugging

### Backend Debugging
1. Edit run configuration in IDE
2. Set breakpoints
3. Run in debug mode
4. Use browser DevTools for frontend

### Frontend Debugging
```bash
npm run dev -- --inspect
```

## Testing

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

## Performance Optimization

### Redis Caching
1. Install Redis
2. Uncomment Redis configuration in application.properties
3. Services will automatically cache frequently accessed data

### Database Optimization
1. Indexes are already created
2. Connection pooling is configured
3. Use stateless architecture for scalability

## Deployment Checklist

- [ ] Change JWT secret
- [ ] Update CORS origins
- [ ] Configure email settings
- [ ] Set up HTTPS
- [ ] Configure Redis
- [ ] Set up database backups
- [ ] Enable logging
- [ ] Configure monitoring
- [ ] Set environment variables
- [ ] Test all features

## Additional Resources

- Spring Boot Documentation: https://spring.io/projects/spring-boot
- React Documentation: https://react.dev
- PostgreSQL Documentation: https://www.postgresql.org/docs/
- JWT Documentation: https://jwt.io/
- Vite Documentation: https://vitejs.dev/

## Support

For issues or questions:
1. Check error logs
2. Review API documentation
3. Check database schema
4. Contact development team

---

**Happy Development! 🚀**
