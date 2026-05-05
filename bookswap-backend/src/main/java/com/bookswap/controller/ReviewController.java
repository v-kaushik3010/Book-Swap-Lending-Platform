package com.bookswap.controller;

import com.bookswap.dto.ReviewCreateDTO;
import com.bookswap.dto.ReviewDTO;
import com.bookswap.service.ReviewService;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/reviews")
@AllArgsConstructor
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:5173"})
public class ReviewController {

    private final ReviewService reviewService;

    @PostMapping
    public ResponseEntity<ReviewDTO> createReview(@RequestBody ReviewCreateDTO reviewDTO) {
        String reviewerEmail = SecurityContextHolder.getContext().getAuthentication().getName();
        ReviewDTO createdReview = reviewService.createReview(reviewDTO, reviewerEmail);
        return ResponseEntity.status(HttpStatus.CREATED).body(createdReview);
    }

    @GetMapping("/{id}")
    public ResponseEntity<ReviewDTO> getReview(@PathVariable String id) {
        ReviewDTO reviewDTO = reviewService.getReview(id);
        return ResponseEntity.ok(reviewDTO);
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<ReviewDTO>> getUserReviews(@PathVariable String userId) {
        List<ReviewDTO> reviews = reviewService.getUserReviews(userId);
        return ResponseEntity.ok(reviews);
    }
}
