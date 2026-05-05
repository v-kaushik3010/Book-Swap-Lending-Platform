package com.bookswap.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "book_requests")
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class BookRequest {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private String id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "book_id", nullable = false)
    private Book book;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "requester_id", nullable = false)
    private User requester;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "book_owner_id", nullable = false)
    private User bookOwner;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private RequestType requestType = RequestType.BORROW;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private RequestStatus status = RequestStatus.PENDING;

    @Column
    private String message;

    @Column
    private LocalDateTime borrowStartDate;

    @Column
    private LocalDateTime borrowEndDate;

    @Column
    private LocalDateTime borrowReturnDate;

    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt = LocalDateTime.now();

    @Column(nullable = false)
    private LocalDateTime updatedAt = LocalDateTime.now();

    public enum RequestType {
        BORROW, SWAP, DONATE
    }

    public enum RequestStatus {
        PENDING, APPROVED, REJECTED, COMPLETED, RETURNED
    }
}
