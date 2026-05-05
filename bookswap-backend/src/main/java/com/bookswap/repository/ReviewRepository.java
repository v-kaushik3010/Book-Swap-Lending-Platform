package com.bookswap.repository;

import com.bookswap.entity.Review;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ReviewRepository extends JpaRepository<Review, String> {
    List<Review> findByReviewedUserId(String userId);
    List<Review> findByReviewerId(String reviewerId);
}
