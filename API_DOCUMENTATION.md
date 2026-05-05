# API Documentation - BookSwap Platform

## Base URL
```
http://localhost:8080/api
```

## Authentication
All endpoints (except /auth/*) require JWT token in Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

---

## Authentication Endpoints

### Register User
```
POST /auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "firstName": "John",
  "lastName": "Doe",
  "password": "password123",
  "location": "New York"
}

Response: 201 Created
{
  "token": "eyJhbGciOiJIUzUxMiJ9...",
  "refreshToken": "eyJhbGciOiJIUzUxMiJ9...",
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "rating": 5.0,
    "createdAt": "2024-05-05T10:30:00"
  },
  "message": "Registration successful"
}
```

### Login User
```
POST /auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}

Response: 200 OK
{
  "token": "eyJhbGciOiJIUzUxMiJ9...",
  "refreshToken": "eyJhbGciOiJIUzUxMiJ9...",
  "user": { ... },
  "message": "Login successful"
}
```

---

## Book Endpoints

### Search Books
```
GET /books?q=query&page=0&size=10

Response: 200 OK
{
  "content": [
    {
      "id": "uuid",
      "title": "The Great Gatsby",
      "author": "F. Scott Fitzgerald",
      "genre": "Fiction",
      "condition": "GOOD",
      "availability": "AVAILABLE",
      "owner": {
        "id": "uuid",
        "firstName": "Jane",
        "lastName": "Smith",
        "rating": 4.8
      },
      "location": "New York",
      "coverImageUrl": "https://..."
    }
  ],
  "totalElements": 42,
  "totalPages": 5
}
```

### Get Book Details
```
GET /books/{bookId}

Response: 200 OK
{
  "id": "uuid",
  "title": "The Great Gatsby",
  "author": "F. Scott Fitzgerald",
  "description": "...",
  "isbn": "978-0-7432-7356-5",
  "genre": "Fiction",
  "publishYear": 1925,
  "condition": "GOOD",
  "availability": "AVAILABLE",
  "owner": { ... },
  "location": "New York",
  "coverImageUrl": "https://...",
  "createdAt": "2024-05-05T10:30:00"
}
```

### Add Book to Library
```
POST /books
Content-Type: application/json

{
  "title": "1984",
  "author": "George Orwell",
  "isbn": "978-0-451-52494-2",
  "genre": "Fiction",
  "description": "A dystopian novel...",
  "publishYear": 1949,
  "condition": "LIKE_NEW",
  "coverImageUrl": "https://...",
  "location": "Boston"
}

Response: 201 Created
{ book object }
```

### Update Book
```
PUT /books/{bookId}
Content-Type: application/json

{
  "title": "1984",
  "condition": "GOOD",
  ...
}

Response: 200 OK
{ updated book object }
```

### Delete Book
```
DELETE /books/{bookId}

Response: 204 No Content
```

### Get My Books
```
GET /books/my-library

Response: 200 OK
[ array of user's books ]
```

### Filter by Genre
```
GET /books/filter/genre?genre=Fiction&page=0&size=10

Response: 200 OK
{ paginated results }
```

### Filter by Location
```
GET /books/filter/location?location=New York&page=0&size=10

Response: 200 OK
{ paginated results }
```

### Update Book Availability
```
PATCH /books/{bookId}/availability?availability=LENT

Response: 200 OK
{ updated book object }
```

---

## Request Endpoints

### Create Request (Borrow/Swap)
```
POST /requests
Content-Type: application/json

{
  "bookId": "uuid",
  "requestType": "BORROW",
  "message": "I would love to read this book!",
  "borrowDays": 14
}

Response: 201 Created
{
  "id": "uuid",
  "book": { ... },
  "requester": { ... },
  "bookOwner": { ... },
  "requestType": "BORROW",
  "status": "PENDING",
  "borrowStartDate": "2024-05-06",
  "borrowEndDate": "2024-05-20",
  "createdAt": "2024-05-05T10:30:00"
}
```

### Get Request Details
```
GET /requests/{requestId}

Response: 200 OK
{ request object }
```

### Get My Requests (as requester)
```
GET /requests/my-requests

Response: 200 OK
[ array of requests sent by user ]
```

### Get Owner Requests (as book owner)
```
GET /requests/owner-requests

Response: 200 OK
[ array of requests received by user ]
```

### Approve Request
```
PUT /requests/{requestId}/approve

Response: 200 OK
{
  ...request object,
  "status": "APPROVED"
}
```

### Reject Request
```
PUT /requests/{requestId}/reject

Response: 200 OK
{
  ...request object,
  "status": "REJECTED"
}
```

### Return Book
```
PUT /requests/{requestId}/return

Response: 200 OK
{
  ...request object,
  "status": "RETURNED",
  "borrowReturnDate": "2024-05-19"
}
```

---

## Review Endpoints

### Create Review
```
POST /reviews
Content-Type: application/json

{
  "bookRequestId": "uuid",
  "rating": 5,
  "comment": "Great book and wonderful owner! Very recommend."
}

Response: 201 Created
{
  "id": "uuid",
  "bookRequestId": "uuid",
  "reviewer": { ... },
  "reviewedUser": { ... },
  "rating": 5,
  "comment": "Great book and wonderful owner!",
  "createdAt": "2024-05-05T15:00:00"
}
```

### Get User Reviews
```
GET /reviews/user/{userId}

Response: 200 OK
[ array of reviews for user ]
```

### Get Review
```
GET /reviews/{reviewId}

Response: 200 OK
{ review object }
```

---

## Notification Endpoints

### Get Notifications
```
GET /notifications

Response: 200 OK
[
  {
    "id": "uuid",
    "title": "Borrow Request",
    "message": "John Doe requested to borrow 'The Great Gatsby'",
    "type": "BORROW_REQUEST",
    "relatedEntityId": "uuid",
    "isRead": false,
    "createdAt": "2024-05-05T10:30:00"
  }
]
```

### Get Unread Notifications
```
GET /notifications/unread

Response: 200 OK
[ array of unread notifications ]
```

### Mark Notification as Read
```
PUT /notifications/{notificationId}/read

Response: 204 No Content
```

---

## User Endpoints

### Get User Profile
```
GET /users/{userId}

Response: 200 OK
{
  "id": "uuid",
  "email": "user@example.com",
  "firstName": "John",
  "lastName": "Doe",
  "bio": "Book lover",
  "location": "New York",
  "rating": 4.8,
  "totalRatings": 12,
  "createdAt": "2024-05-05T10:30:00"
}
```

### Get Current User Profile
```
GET /users/profile/me

Response: 200 OK
{ current user object }
```

### Update Profile
```
PUT /users/{userId}
Content-Type: application/json

{
  "firstName": "John",
  "lastName": "Smith",
  "bio": "Passionate reader",
  "profileImageUrl": "https://...",
  "location": "Boston"
}

Response: 200 OK
{ updated user object }
```

### Get All Users
```
GET /users

Response: 200 OK
[ array of all users ]
```

---

## WebSocket

### Connect to Notifications
```
ws://localhost:8080/ws/notifications?token=your_jwt_token

Message Format:
{
  "id": "uuid",
  "title": "Request Approved",
  "message": "Your request was approved!",
  "type": "REQUEST_APPROVED",
  "createdAt": "2024-05-05T10:30:00"
}
```

---

## Error Responses

### 400 Bad Request
```json
{
  "message": "Validation error",
  "details": "Field 'email' is required"
}
```

### 401 Unauthorized
```json
{
  "message": "Invalid credentials",
  "details": "Email or password is incorrect"
}
```

### 403 Forbidden
```json
{
  "message": "Access denied",
  "details": "You do not have permission to access this resource"
}
```

### 404 Not Found
```json
{
  "message": "Resource not found",
  "details": "Book with id 'uuid' not found"
}
```

### 500 Internal Server Error
```json
{
  "message": "Internal server error",
  "details": "An unexpected error occurred"
}
```

---

## Rate Limiting
- Rate limit: 100 requests per minute per IP
- Headers returned:
  - `X-RateLimit-Limit: 100`
  - `X-RateLimit-Remaining: 95`
  - `X-RateLimit-Reset: 1620000000`
