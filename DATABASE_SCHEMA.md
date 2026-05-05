# Database Schema - BookSwap Platform

## ER Diagram

```
┌─────────────────┐
│     Users       │
├─────────────────┤
│ id (PK, UUID)   │
│ email (UNIQUE)  │
│ firstName       │
│ lastName        │
│ passwordHash    │
│ bio             │
│ profileImageUrl │
│ location        │
│ rating          │
│ totalRatings    │
│ isActive        │
│ role            │
│ createdAt       │
│ updatedAt       │
└────────┬────────┘
         │
         │ owns (1:M)
         │
    ┌────▼──────────┐
    │    Books      │
    ├───────────────┤
    │ id (PK, UUID) │
    │ title         │
    │ author        │
    │ description   │
    │ isbn          │
    │ genre         │
    │ coverImageUrl │
    │ publishYear   │
    │ condition     │
    │ availability  │
    │ owner_id (FK) │
    │ location      │
    │ createdAt     │
    │ updatedAt     │
    └────┬──────────┘
         │
         │ has (1:M)
         │
    ┌────▼──────────────┐
    │  Book_Requests    │
    ├──────────────────┤
    │ id (PK, UUID)    │
    │ book_id (FK)     │
    │ requester_id(FK) │
    │ book_owner_id(FK)│
    │ requestType      │
    │ status           │
    │ message          │
    │ borrowStartDate  │
    │ borrowEndDate    │
    │ borrowReturnDate │
    │ createdAt        │
    │ updatedAt        │
    └────┬─────────────┘
         │
         │ evaluated by (1:M)
         │
    ┌────▼──────────┐
    │   Reviews     │
    ├───────────────┤
    │ id (PK, UUID) │
    │ bookRequest_id│
    │ reviewer_id   │
    │ reviewedUser_ │
    │ rating        │
    │ comment       │
    │ createdAt     │
    └───────────────┘

    ┌─────────────────┐
    │ Notifications   │
    ├─────────────────┤
    │ id (PK, UUID)   │
    │ user_id (FK)    │
    │ title           │
    │ message         │
    │ type            │
    │ relatedEntityId │
    │ isRead          │
    │ createdAt       │
    └─────────────────┘
```

## Table Definitions

### users
User profiles and authentication information

```sql
CREATE TABLE users (
    id UUID PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    bio VARCHAR(1000),
    profile_image_url VARCHAR(500),
    location VARCHAR(255),
    rating DECIMAL(3, 2) DEFAULT 5.0,
    total_ratings INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    role VARCHAR(50) DEFAULT 'USER',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### books
Book inventory and details

```sql
CREATE TABLE books (
    id UUID PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    author VARCHAR(255) NOT NULL,
    description VARCHAR(2000),
    isbn VARCHAR(20) NOT NULL,
    genre VARCHAR(100) NOT NULL,
    cover_image_url VARCHAR(500),
    publish_year INTEGER,
    condition VARCHAR(20) DEFAULT 'GOOD',
    availability VARCHAR(20) DEFAULT 'AVAILABLE',
    owner_id UUID NOT NULL,
    location VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (owner_id) REFERENCES users(id) ON DELETE CASCADE
);
```

### book_requests
Borrow/swap requests between users

```sql
CREATE TABLE book_requests (
    id UUID PRIMARY KEY,
    book_id UUID NOT NULL,
    requester_id UUID NOT NULL,
    book_owner_id UUID NOT NULL,
    request_type VARCHAR(20) NOT NULL,
    status VARCHAR(20) DEFAULT 'PENDING',
    message VARCHAR(1000),
    borrow_start_date TIMESTAMP,
    borrow_end_date TIMESTAMP,
    borrow_return_date TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (book_id) REFERENCES books(id),
    FOREIGN KEY (requester_id) REFERENCES users(id),
    FOREIGN KEY (book_owner_id) REFERENCES users(id)
);
```

### reviews
User to user reviews

```sql
CREATE TABLE reviews (
    id UUID PRIMARY KEY,
    book_request_id UUID NOT NULL,
    reviewer_id UUID NOT NULL,
    reviewed_user_id UUID NOT NULL,
    rating INTEGER NOT NULL,
    comment VARCHAR(1000),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (book_request_id) REFERENCES book_requests(id),
    FOREIGN KEY (reviewer_id) REFERENCES users(id),
    FOREIGN KEY (reviewed_user_id) REFERENCES users(id)
);
```

### notifications
User notifications

```sql
CREATE TABLE notifications (
    id UUID PRIMARY KEY,
    user_id UUID NOT NULL,
    title VARCHAR(255) NOT NULL,
    message VARCHAR(1000),
    type VARCHAR(50) NOT NULL,
    related_entity_id VARCHAR(255),
    is_read BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
```

## Indexes

```sql
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_books_owner_id ON books(owner_id);
CREATE INDEX idx_books_genre ON books(genre);
CREATE INDEX idx_books_availability ON books(availability);
CREATE INDEX idx_book_requests_requester_id ON book_requests(requester_id);
CREATE INDEX idx_book_requests_book_owner_id ON book_requests(book_owner_id);
CREATE INDEX idx_book_requests_status ON book_requests(status);
CREATE INDEX idx_reviews_reviewed_user_id ON reviews(reviewed_user_id);
CREATE INDEX idx_notifications_user_id ON notifications(user_id);
CREATE INDEX idx_notifications_is_read ON notifications(is_read);
```

## Enums

### Book Condition
- LIKE_NEW
- GOOD
- ACCEPTABLE
- POOR

### Book Availability
- AVAILABLE
- LENT
- SWAPPED
- UNAVAILABLE

### Request Type
- BORROW
- SWAP
- DONATE

### Request Status
- PENDING
- APPROVED
- REJECTED
- COMPLETED
- RETURNED

### Notification Type
- BORROW_REQUEST
- SWAP_REQUEST
- REQUEST_APPROVED
- REQUEST_REJECTED
- DUE_DATE_REMINDER
- BOOK_RETURNED
- REVIEW_RECEIVED
- NEW_MESSAGE

### User Role
- USER
- ADMIN
