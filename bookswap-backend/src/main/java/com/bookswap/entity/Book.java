package com.bookswap.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "books")
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Book {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private String id;

    @Column(nullable = false)
    private String title;

    @Column(nullable = false)
    private String author;

    @Column(length = 2000)
    private String description;

    @Column(nullable = false)
    private String isbn;

    @Column(nullable = false)
    private String genre;

    @Column
    private String coverImageUrl;

    @Column
    private Integer publishYear;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private BookCondition condition = BookCondition.GOOD;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private BookAvailability availability = BookAvailability.AVAILABLE;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "owner_id", nullable = false)
    private User owner;

    @Column
    private String location;

    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt = LocalDateTime.now();

    @Column(nullable = false)
    private LocalDateTime updatedAt = LocalDateTime.now();

    @OneToMany(mappedBy = "book", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<BookRequest> requests = new ArrayList<>();

    public enum BookCondition {
        LIKE_NEW, GOOD, ACCEPTABLE, POOR
    }

    public enum BookAvailability {
        AVAILABLE, LENT, SWAPPED, UNAVAILABLE
    }
}
