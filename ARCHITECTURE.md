# Architecture & System Design

## System Architecture

```
┌─────────────────────────────────────────────────────────────────────────┐
│                           User's Browser                                 │
└────────────────────────────┬────────────────────────────────────────────┘
                             │ HTTP/HTTPS
                             │
                ┌────────────▼──────────────┐
                │   React Frontend (5173)   │
                ├──────────────────────────┤
                │ - React Router            │
                │ - Zustand Store          │
                │ - Axios HTTP Client      │
                │ - Tailwind CSS           │
                └────────────┬──────────────┘
                             │ JSON
                             │ WebSocket
                ┌────────────▼──────────────────────────┐
                │  Spring Boot Backend (8080)           │
                ├───────────────────────────────────────┤
                │                                       │
                │  ┌───────────────────────────────┐   │
                │  │   Security Layer              │   │
                │  │ - JWT Token Provider          │   │
                │  │ - Spring Security             │   │
                │  │ - Authentication Filter       │   │
                │  └───────────────────────────────┘   │
                │                                       │
                │  ┌───────────────────────────────┐   │
                │  │   REST Controllers            │   │
                │  │ - AuthController              │   │
                │  │ - BookController              │   │
                │  │ - RequestController           │   │
                │  │ - ReviewController            │   │
                │  │ - NotificationController      │   │
                │  │ - UserController              │   │
                │  └───────────────────────────────┘   │
                │                                       │
                │  ┌───────────────────────────────┐   │
                │  │   Business Logic (Services)   │   │
                │  │ - AuthService                 │   │
                │  │ - BookService                 │   │
                │  │ - BookRequestService          │   │
                │  │ - ReviewService               │   │
                │  │ - NotificationService         │   │
                │  │ - UserService                 │   │
                │  └───────────────────────────────┘   │
                │                                       │
                │  ┌───────────────────────────────┐   │
                │  │   Data Access Layer           │   │
                │  │ - UserRepository              │   │
                │  │ - BookRepository              │   │
                │  │ - BookRequestRepository       │   │
                │  │ - ReviewRepository            │   │
                │  │ - NotificationRepository      │   │
                │  └───────────────────────────────┘   │
                │                                       │
                │  ┌───────────────────────────────┐   │
                │  │   WebSocket Handler           │   │
                │  │ - Real-time Notifications     │   │
                │  └───────────────────────────────┘   │
                │                                       │
                └────────────┬──────────────────────────┘
                             │
                ┌────────────┼──────────────────┐
                │            │                  │
        ┌───────▼────────┐   │      ┌──────────▼──────────┐
        │  PostgreSQL    │   │      │     Redis Cache     │
        │  Database      │   │      │   (Optional)        │
        │  (5432)        │   │      │   (6379)            │
        └────────────────┘   │      └─────────────────────┘
                             │
                      ┌──────▼──────────┐
                      │  Email Service  │
                      │  (SMTP)         │
                      └─────────────────┘
```

## Component Interaction Flow

```
┌──────────────────────────────────────────────────────────────────────┐
│                        User Registration Flow                         │
└─────────────────────────────────────────────────────────────────────┘

1. User enters credentials → Frontend
2. Frontend → POST /api/auth/register → Backend
3. AuthController validates input
4. AuthService → UserRepository → PostgreSQL (Save User)
5. JwtTokenProvider generates tokens
6. Response with tokens → Frontend
7. Frontend stores token in localStorage
8. Frontend redirects to dashboard

┌──────────────────────────────────────────────────────────────────────┐
│                    Book Request Flow (Borrow)                        │
└──────────────────────────────────────────────────────────────────────┘

1. User browses books → GET /api/books → BookService
2. User selects book and sends request
3. Frontend → POST /api/requests → BookRequestController
4. BookRequestService creates request (PENDING status)
5. NotificationService creates notification entry
6. WebSocket sends real-time notification to book owner
7. Book owner receives notification
8. Owner approves/rejects via PUT /api/requests/{id}/approve
9. Database updated with new status
10. WebSocket notifies requester
11. Requester receives book
12. Requester marks as returned via PUT /api/requests/{id}/return
13. Both can leave reviews via POST /api/reviews

┌──────────────────────────────────────────────────────────────────────┐
│                    Real-time Notification Flow                        │
└──────────────────────────────────────────────────────────────────────┘

1. BookRequestService creates notification event
2. NotificationService saves to database
3. WebSocket broadcasts to connected user
4. Frontend receives via WebSocket
5. Toast notification displayed
6. Notification added to notification panel
7. User can mark as read via PUT /api/notifications/{id}/read
8. Email sent asynchronously (if configured)

┌──────────────────────────────────────────────────────────────────────┐
│                    Rating Calculation Flow                            │
└──────────────────────────────────────────────────────────────────────┘

1. User completes book request
2. Requester leaves review via POST /api/reviews
3. ReviewService saves review
4. ReviewService calculates average rating
5. User entity updated with new rating
6. User profile updated in database
7. Frontend fetches updated profile
```

## Database Relationships

```
User (1) ─────── Owns (M) ─────── Book
  │
  ├─────── Sends (M) ─────── BookRequest (M) ─────── Reviews (M)
  │                                   │
  │                                   ├─── Is Reviewed By
  │                                   │
  ├─────── Receives (M) ────────────────┘
  │
  └─────── Has (M) ─────── Notification
```

## Technology Stack Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                     DevOps & Infrastructure                  │
│  - Docker - Kubernetes - CI/CD Pipeline - Cloud Deployment  │
└─────────────────────────────────────────────────────────────┘
                           ▲
┌──────────────────┐  ┌────┴─────────────┐  ┌──────────────────┐
│   Frontend       │  │    Backend       │  │     Database     │
│   ─────────────  │  │    ─────────────  │  │     ──────────   │
│ • React 18       │  │ • Spring Boot 3  │  │ • PostgreSQL     │
│ • Vite           │  │ • Java 17        │  │ • Redis (Opt)    │
│ • Tailwind CSS   │  │ • Spring Data    │  │                  │
│ • Axios          │  │ • Spring Security│  │ Persistence:     │
│ • Zustand        │  │ • Spring WebSocket  │ • JPA/Hibernate  │
│ • React Router   │  │ • Spring Mail    │  │ • Flyway         │
│ • Hot Toast      │  │ • JWT            │  │                  │
│ • Lucide Icons   │  │ • OpenAPI/Swagger│  │ Caching:         │
│                  │  │ • ModelMapper    │  │ • Redis          │
└──────────────────┘  └──────────────────┘  └──────────────────┘
```

## Security Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                   Security Layers                            │
├─────────────────────────────────────────────────────────────┤
│ 1. HTTPS/TLS - Encrypted communication                      │
│ 2. CORS - Cross-Origin Resource Sharing control            │
│ 3. Authentication - JWT Token-based                         │
│ 4. Authorization - Role-based access control               │
│ 5. Input Validation - Request validation                    │
│ 6. SQL Injection Prevention - Parameterized queries         │
│ 7. Password Encryption - BCrypt hashing                     │
│ 8. WebSocket Security - Token validation                    │
└─────────────────────────────────────────────────────────────┘

Request Flow with Security:
┌────────────────┐
│  Browser       │
└────────┬───────┘
         │ 1. Login with credentials
         ▼
    ┌─────────────────────────┐
    │ AuthController          │
    │ (Public endpoint)       │
    └──────────┬──────────────┘
               │ 2. Verify credentials
               ▼
    ┌─────────────────────────┐
    │ AuthService             │
    │ - Check user            │
    │ - Verify password       │
    │ - Generate JWT          │
    └──────────┬──────────────┘
               │ 3. Return JWT
               ▼
    ┌─────────────────────────┐
    │ Client stores JWT       │
    └──────────┬──────────────┘
               │ 4. Next requests with Authorization header
               ▼
    ┌─────────────────────────┐
    │ JwtAuthenticationFilter │
    │ - Extract token        │
    │ - Validate token       │
    │ - Set SecurityContext   │
    └──────────┬──────────────┘
               │ 5. Proceed to protected endpoint
               ▼
    ┌─────────────────────────┐
    │ Protected Controller    │
    │ (Requires valid JWT)    │
    └─────────────────────────┘
```

## Scalability Considerations

```
Horizontal Scaling:
┌──────────────────────────────────────────────────────────┐
│                    Load Balancer                          │
├──────────────────────────────────────────────────────────┤
│                                                           │
│  ┌─────────────────┐  ┌─────────────────┐              │
│  │ Backend Instance 1│  │ Backend Instance 2│  ...      │
│  │ Spring Boot       │  │ Spring Boot       │            │
│  │ Port: 8080        │  │ Port: 8080        │            │
│  └────────┬──────────┘  └────────┬──────────┘            │
│           │                     │                        │
│           └─────────────┬───────┘                        │
│                         │                                │
│            ┌────────────▼───────────┐                    │
│            │  Shared PostgreSQL DB   │                   │
│            │  (Read/Write)           │                   │
│            └────────────────────────┘                    │
│                                                           │
│            ┌────────────────────────┐                    │
│            │  Shared Redis Cache     │                   │
│            │ (Session/Data Caching)  │                   │
│            └────────────────────────┘                    │
└──────────────────────────────────────────────────────────┘
```

## Performance Optimization

```
Caching Strategy:
- Frontend: LocalStorage for user data
- Backend: Redis for frequently accessed data
  - Book listings (5 min TTL)
  - User profiles (10 min TTL)
  - Search results (2 min TTL)

Database Optimization:
- Indexed columns on common queries
- Connection pooling (HCP - 10-20 connections)
- Read replicas for scaling reads

API Optimization:
- Pagination for large result sets
- Request/Response compression
- HTTP caching headers
- Batch operations support
```

## Deployment Architecture

```
Development:
localhost:3000/5173 ──► localhost:8080 ──► PostgreSQL (local)

Staging:
staging.frontend.com ──► staging-api.example.com ──► PostgreSQL
                        (Docker container)            (Cloud DB)

Production:
bookswap.com (CDN) ──► api.bookswap.com (K8s) ──► PostgreSQL
   (CloudFlare)         (AWS/Azure/GCP)            (Managed Service)
                        
                        Redis (Managed)
                        Load Balancer
                        SSL/TLS Certificates
                        WAF (Web Application Firewall)
```

---

**This architecture is designed to be:**
- ✅ Scalable - Horizontal scaling support
- ✅ Secure - Multiple security layers
- ✅ Maintainable - Clear separation of concerns
- ✅ Performant - Caching and optimization
- ✅ Reliable - Error handling and validation
- ✅ Extensible - Easy to add new features
