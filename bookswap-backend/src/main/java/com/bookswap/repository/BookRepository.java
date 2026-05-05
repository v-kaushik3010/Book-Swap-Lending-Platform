package com.bookswap.repository;

import com.bookswap.entity.Book;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface BookRepository extends JpaRepository<Book, String> {
    List<Book> findByOwnerId(String ownerId);

    @Query("SELECT b FROM Book b WHERE " +
            "LOWER(b.title) LIKE LOWER(CONCAT('%', :query, '%')) OR " +
            "LOWER(b.author) LIKE LOWER(CONCAT('%', :query, '%')) OR " +
            "LOWER(b.genre) LIKE LOWER(CONCAT('%', :query, '%'))")
    Page<Book> searchBooks(String query, Pageable pageable);

    @Query("SELECT b FROM Book b WHERE b.genre = :genre")
    Page<Book> findByGenre(String genre, Pageable pageable);

    @Query("SELECT b FROM Book b WHERE b.owner.location = :location")
    Page<Book> findByLocation(String location, Pageable pageable);
}
