package com.bookswap.repository;

import com.bookswap.entity.BookRequest;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface BookRequestRepository extends JpaRepository<BookRequest, String> {
    List<BookRequest> findByRequesterId(String requesterId);
    List<BookRequest> findByBookOwnerId(String bookOwnerId);
    List<BookRequest> findByBookId(String bookId);

    @Query("SELECT br FROM BookRequest br WHERE br.borrowEndDate < :now AND br.status = 'APPROVED'")
    List<BookRequest> findOverdueRequests(LocalDateTime now);
}
