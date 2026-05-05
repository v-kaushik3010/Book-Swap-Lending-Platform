# BookSwap & Lending Platform

A modern, full-stack web application for users to swap, lend, and borrow books within their community.

## 🌟 Features

### User Features
- **User Registration & Authentication** - Secure JWT-based auth
- **Book Management** - Add, edit, and delete books from your library
- **Search & Filter** - Find books by title, author, genre, and location
- **Book Requests** - Request to borrow, swap, or donate books
- **Real-Time Notifications** - WebSocket-based instant notifications
- **User Ratings & Reviews** - Rate and review other users
- **Profile Management** - Customize your profile with bio and location

### Book Owner Features
- **Request Management** - View and manage borrow/swap requests
- **Book Availability Management** - Track borrowed and available books
- **Return Management** - Mark books as returned

### System Features
- **Real-Time WebSocket Notifications** - Instant request updates
- **Email Notifications** - Alerts for important events
- **Request Tracking** - Track borrowing and return dates
- **User Ratings** - Community-based reputation system

## 📋 Tech Stack

### Backend
- **Framework**: Spring Boot 3.1.5
- **Language**: Java 17
- **Database**: PostgreSQL
- **Cache**: Redis
- **Security**: JWT + Spring Security
- **Real-time**: WebSocket
- **Email**: Spring Mail
- **Build**: Maven

### Frontend
- **Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **HTTP Client**: Axios
- **Notifications**: React Hot Toast
- **Icons**: Lucide React
- **Routing**: React Router v6

## 🚀 Quick Start

### Prerequisites
- Java 17+
- Node.js 16+
- PostgreSQL 12+
- Redis (optional, for caching)

### Backend Setup

1. **Configure PostgreSQL**
   ```bash
   createdb bookswap_db
   ```

2. **Update application.properties**
   ```properties
   spring.datasource.url=jdbc:postgresql://localhost:5432/bookswap_db
   spring.datasource.username=postgres
   spring.datasource.password=your_password
   ```

3. **Build and Run**
   ```bash
   cd bookswap-backend
   mvn clean install
   mvn spring-boot:run
   ```

Backend runs on `http://localhost:8080`

### Frontend Setup

1. **Install Dependencies**
   ```bash
   cd bookswap-frontend
   npm install
   ```

2. **Start Dev Server**
   ```bash
   npm run dev
   ```

Frontend runs on `http://localhost:5173`

## 📁 Project Structure

```
bookswap_project/
├── bookswap-backend/
│   ├── src/main/java/com/bookswap/
│   │   ├── controller/      # REST Controllers
│   │   ├── service/         # Business Logic
│   │   ├── repository/      # Data Access
│   │   ├── entity/          # JPA Entities
│   │   ├── dto/             # Data Transfer Objects
│   │   ├── security/        # JWT & Security
│   │   ├── config/          # Configuration Classes
│   │   └── util/            # Utilities
│   ├── src/main/resources/
│   │   └── application.properties
│   └── pom.xml
│
└── bookswap-frontend/
    ├── src/
    │   ├── components/      # React Components
    │   ├── pages/          # Page Components
    │   ├── services/       # API Services
    │   ├── context/        # Zustand Stores
    │   ├── styles/         # CSS Files
    │   ├── App.jsx
    │   └── main.jsx
    ├── package.json
    ├── vite.config.js
    └── tailwind.config.js
```

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Books
- `GET /api/books` - Search books
- `GET /api/books/{id}` - Get book details
- `POST /api/books` - Add new book
- `PUT /api/books/{id}` - Update book
- `DELETE /api/books/{id}` - Delete book
- `GET /api/books/my-library` - Get user's books
- `GET /api/books/filter/genre` - Filter by genre
- `GET /api/books/filter/location` - Filter by location

### Requests
- `POST /api/requests` - Create borrow/swap request
- `GET /api/requests/my-requests` - Get user's requests
- `GET /api/requests/owner-requests` - Get requests to user
- `PUT /api/requests/{id}/approve` - Approve request
- `PUT /api/requests/{id}/reject` - Reject request
- `PUT /api/requests/{id}/return` - Mark as returned

### Reviews
- `POST /api/reviews` - Create review
- `GET /api/reviews/user/{userId}` - Get user reviews

### Notifications
- `GET /api/notifications` - Get user notifications
- `GET /api/notifications/unread` - Get unread notifications
- `PUT /api/notifications/{id}/read` - Mark as read

### Users
- `GET /api/users/{id}` - Get user profile
- `GET /api/users/profile/me` - Get current user profile
- `PUT /api/users/{id}` - Update profile

## 🔐 Security Features

- JWT Token-based Authentication
- Password Encryption with BCrypt
- Role-Based Access Control
- CORS Configuration
- Request Validation
- Secure WebSocket Connections

## 🗄️ Database Schema

### Tables
- `users` - User information
- `books` - Book catalog
- `book_requests` - Borrow/swap requests
- `reviews` - User reviews
- `notifications` - User notifications

## 📝 Key Business Logic

1. **Book Request Flow**
   - User sends request (PENDING)
   - Owner approves/rejects
   - If approved, owner marks as RETURNED when book comes back
   - After completion, both can leave reviews

2. **User Rating**
   - Calculated from average of all reviews
   - Updated when new review is added
   - Displayed on user profile

3. **Notifications**
   - Sent via WebSocket for real-time updates
   - Email notifications for important events
   - Marked as read by user

## 🛣️ User Flow

1. Register/Login
2. Browse available books (filtered by genre/location)
3. Add books to personal library
4. Send requests to borrow/swap books
5. Manage incoming requests
6. Track borrowed books
7. Return books and leave reviews
8. Build reputation through ratings

## 🔄 Real-Time Features

- **WebSocket Notifications**
  - URL: `ws://localhost:8080/ws/notifications`
  - Instant request status updates
  - Real-time notifications

- **Email Notifications**
  - Request received alerts
  - Approval/Rejection confirmations
  - Due date reminders
  - Return confirmations

## 🎯 Future Enhancements

- Advanced recommendation engine
- Book swap matching algorithm
- Social features (follow users, activity feed)
- Mobile app with push notifications
- Integration with book APIs (Google Books, OpenLibrary)
- Analytics dashboard for platform statistics
- Community forums and discussions
- Wishlist feature
- Advanced search with filters
- Payment system for damages/fees

## 📞 Support

For issues or questions, please create an issue or contact the development team.

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

**Built with ❤️ for book lovers everywhere**
