# Environment Configuration Templates

## Backend - application.properties

Copy this to `bookswap-backend/src/main/resources/application.properties`

```properties
# ==================== Application Configuration ====================
spring.application.name=bookswap-backend
server.port=8080
server.servlet.context-path=/

# ==================== Database Configuration ====================
# PostgreSQL
spring.datasource.url=jdbc:postgresql://localhost:5432/bookswap_db
spring.datasource.username=postgres
spring.datasource.password=postgres
spring.datasource.driver-class-name=org.postgresql.Driver

# Connection Pool
spring.datasource.hikari.maximum-pool-size=10
spring.datasource.hikari.minimum-idle=5
spring.datasource.hikari.connection-timeout=20000

# ==================== JPA/Hibernate Configuration ====================
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.PostgreSQLDialect
spring.jpa.properties.hibernate.format_sql=true
spring.jpa.properties.hibernate.jdbc.batch_size=20
spring.jpa.properties.hibernate.order_inserts=true
spring.jpa.properties.hibernate.order_updates=true

# ==================== Redis Configuration ====================
# Optional: For caching and real-time features
spring.redis.host=localhost
spring.redis.port=6379
spring.redis.timeout=60000ms
spring.redis.lettuce.pool.max-active=8
spring.redis.lettuce.pool.max-idle=8
spring.redis.lettuce.pool.min-idle=0

# ==================== JWT Configuration ====================
jwt.secret=bookswapjwtsecretkeythatisverylong123456789abcdefghijklmnopqrstuvwxyz
jwt.expiration=86400000
jwt.refresh-expiration=604800000

# ==================== Mail Configuration ====================
# Gmail: Use App Password from Google Account settings
# Also need: https://myaccount.google.com/apppasswords
spring.mail.host=smtp.gmail.com
spring.mail.port=587
spring.mail.username=${MAIL_USERNAME:your-email@gmail.com}
spring.mail.password=${MAIL_PASSWORD:your-app-password}
spring.mail.properties.mail.smtp.auth=true
spring.mail.properties.mail.smtp.starttls.enable=true
spring.mail.properties.mail.smtp.starttls.required=true
spring.mail.properties.mail.smtp.connectiontimeout=5000
spring.mail.properties.mail.smtp.timeout=5000

# From email address
spring.mail.default-encoding=UTF-8
mail.from.address=${MAIL_USERNAME:noreply@bookswap.com}

# ==================== Logging Configuration ====================
logging.level.root=INFO
logging.level.com.bookswap=DEBUG
logging.level.org.springframework.security=DEBUG
logging.level.org.springframework.web=INFO
logging.pattern.console=%d{yyyy-MM-dd HH:mm:ss} - %msg%n
logging.file.name=logs/bookswap.log

# ==================== OpenAPI/Swagger ====================
springdoc.api-docs.path=/v3/api-docs
springdoc.swagger-ui.path=/swagger-ui.html
springdoc.swagger-ui.enabled=true
springdoc.api-docs.enabled=true

# ==================== Server Configuration ====================
server.compression.enabled=true
server.compression.minResponseSize=1024
server.max-http-post-size=10MB
spring.servlet.multipart.max-file-size=10MB
spring.servlet.multipart.max-request-size=10MB

# ==================== Async Configuration ====================
spring.task.execution.pool.core-size=2
spring.task.execution.pool.max-size=5
spring.task.execution.pool.queue-capacity=100

# ==================== Scheduling ====================
spring.task.scheduling.pool.size=2

# ==================== CORS Configuration ====================
# Configured in SecurityConfig.java
# Allowed origins: localhost:3000, localhost:5173
```

## Frontend - .env Configuration

Create `.env` file in `bookswap-frontend/` root:

```env
# ==================== API Configuration ====================
VITE_API_BASE_URL=http://localhost:8080/api
VITE_WS_URL=ws://localhost:8080/ws

# ==================== App Configuration ====================
VITE_APP_NAME=BookSwap
VITE_APP_VERSION=1.0.0

# ==================== Feature Flags ====================
VITE_ENABLE_ANALYTICS=false
VITE_ENABLE_BETA_FEATURES=false

# ==================== Debug ====================
VITE_DEBUG=false
```

## Production - application-prod.properties

Create `bookswap-backend/src/main/resources/application-prod.properties`:

```properties
# ==================== Server Configuration ====================
spring.profiles.active=prod
server.port=8080

# ==================== Database Configuration ====================
# Use environment variables in production
spring.datasource.url=${DATABASE_URL}
spring.datasource.username=${DATABASE_USER}
spring.datasource.password=${DATABASE_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate

# ==================== JWT Configuration ====================
jwt.secret=${JWT_SECRET}
jwt.expiration=${JWT_EXPIRATION:86400000}
jwt.refresh-expiration=${JWT_REFRESH_EXPIRATION:604800000}

# ==================== Mail Configuration ====================
spring.mail.host=${MAIL_HOST}
spring.mail.port=${MAIL_PORT}
spring.mail.username=${MAIL_USERNAME}
spring.mail.password=${MAIL_PASSWORD}

# ==================== Logging ====================
logging.level.root=WARN
logging.level.com.bookswap=INFO
logging.file.name=/var/log/bookswap/app.log

# ==================== Redis ====================
spring.redis.host=${REDIS_HOST}
spring.redis.port=${REDIS_PORT}
spring.redis.password=${REDIS_PASSWORD}

# ==================== Security ====================
server.ssl.enabled=true
server.ssl.key-store=${KEY_STORE_PATH}
server.ssl.key-store-password=${KEY_STORE_PASSWORD}
```

## Environment Variables Setup

### For Development

**Linux/Mac:**
```bash
export MAIL_USERNAME="your-email@gmail.com"
export MAIL_PASSWORD="your-app-password"
export JWT_SECRET="your-very-long-secret-key-at-least-256-bits"
```

**Windows (PowerShell):**
```powershell
$env:MAIL_USERNAME="your-email@gmail.com"
$env:MAIL_PASSWORD="your-app-password"
$env:JWT_SECRET="your-very-long-secret-key-at-least-256-bits"
```

### For Production (Docker/Cloud)

**Docker Environment File** (.env.prod):
```env
DATABASE_URL=jdbc:postgresql://postgres:5432/bookswap_db
DATABASE_USER=postgres
DATABASE_PASSWORD=your_secure_password
JWT_SECRET=your_very_secure_secret_key_minimum_256_bits
MAIL_HOST=smtp.gmail.com
MAIL_PORT=587
MAIL_USERNAME=your-email@gmail.com
MAIL_PASSWORD=your-app-password
REDIS_HOST=redis
REDIS_PORT=6379
REDIS_PASSWORD=your_redis_password
```

## Running with Different Profiles

### Run Backend with Specific Profile

**Development:**
```bash
mvn spring-boot:run -Dspring-boot.run.arguments="--spring.profiles.active=dev"
```

**Production:**
```bash
mvn spring-boot:run -Dspring-boot.run.arguments="--spring.profiles.active=prod"
```

**JAR File:**
```bash
java -jar bookswap-backend-1.0.0.jar --spring.profiles.active=prod
```

## Docker Compose Configuration

Create `docker-compose.yml` in root directory:

```yaml
version: '3.8'

services:
  postgres:
    image: postgres:15-alpine
    container_name: bookswap-postgres
    environment:
      POSTGRES_DB: bookswap_db
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: postgres
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data
    networks:
      - bookswap-network

  redis:
    image: redis:7-alpine
    container_name: bookswap-redis
    ports:
      - "6379:6379"
    networks:
      - bookswap-network

  backend:
    build: ./bookswap-backend
    container_name: bookswap-backend
    environment:
      SPRING_DATASOURCE_URL: jdbc:postgresql://postgres:5432/bookswap_db
      SPRING_DATASOURCE_USERNAME: postgres
      SPRING_DATASOURCE_PASSWORD: postgres
      SPRING_REDIS_HOST: redis
      SPRING_REDIS_PORT: 6379
      JWT_SECRET: ${JWT_SECRET}
      MAIL_USERNAME: ${MAIL_USERNAME}
      MAIL_PASSWORD: ${MAIL_PASSWORD}
    ports:
      - "8080:8080"
    depends_on:
      - postgres
      - redis
    networks:
      - bookswap-network

  frontend:
    build: ./bookswap-frontend
    container_name: bookswap-frontend
    environment:
      VITE_API_BASE_URL: http://localhost:8080/api
      VITE_WS_URL: ws://localhost:8080/ws
    ports:
      - "5173:5173"
    depends_on:
      - backend
    networks:
      - bookswap-network

volumes:
  postgres_data:

networks:
  bookswap-network:
    driver: bridge
```

## Running Docker Compose

```bash
# Create .env file with required variables
echo "JWT_SECRET=your_secret_key" > .env
echo "MAIL_USERNAME=your_email" >> .env
echo "MAIL_PASSWORD=your_password" >> .env

# Build and run all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

---

**Note**: Never commit sensitive information to version control. Always use environment variables for secrets in production.
