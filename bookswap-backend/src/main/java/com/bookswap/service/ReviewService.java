package com.bookswap.service;

import com.bookswap.dto.ReviewCreateDTO;
import com.bookswap.dto.ReviewDTO;
import com.bookswap.entity.BookRequest;
import com.bookswap.entity.Review;
import com.bookswap.entity.User;
import com.bookswap.repository.BookRequestRepository;
import com.bookswap.repository.ReviewRepository;
import com.bookswap.repository.UserRepository;
import lombok.AllArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Slf4j
@Service
@AllArgsConstructor
public class ReviewService {

    private final ReviewRepository reviewRepository;
    private final BookRequestRepository bookRequestRepository;
    private final UserRepository userRepository;
    private final ModelMapper modelMapper;

    public ReviewDTO createReview(ReviewCreateDTO reviewDTO, String reviewerEmail) {
        BookRequest bookRequest = bookRequestRepository.findById(reviewDTO.getBookRequestId())
                .orElseThrow(() -> new RuntimeException("Request not found"));

        User reviewer = userRepository.findByEmail(reviewerEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Review review = Review.builder()
                .bookRequest(bookRequest)
                .reviewer(reviewer)
                .reviewedUser(bookRequest.getRequester().getId().equals(reviewer.getId()) ? bookRequest.getBookOwner() : bookRequest.getRequester())
                .rating(reviewDTO.getRating())
                .comment(reviewDTO.getComment())
                .build();

        review = reviewRepository.save(review);

        // Update user rating
        updateUserRating(review.getReviewedUser());

        return modelMapper.map(review, ReviewDTO.class);
    }

    private void updateUserRating(User user) {
        List<Review> reviews = reviewRepository.findByReviewedUserId(user.getId());
        if (!reviews.isEmpty()) {
            double averageRating = reviews.stream()
                    .mapToInt(Review::getRating)
                    .average()
                    .orElse(5.0);
            user.setRating(averageRating);
            user.setTotalRatings(reviews.size());
            userRepository.save(user);
        }
    }

    public List<ReviewDTO> getUserReviews(String userId) {
        return reviewRepository.findByReviewedUserId(userId)
                .stream()
                .map(review -> modelMapper.map(review, ReviewDTO.class))
                .collect(Collectors.toList());
    }

    public ReviewDTO getReview(String reviewId) {
        Review review = reviewRepository.findById(reviewId)
                .orElseThrow(() -> new RuntimeException("Review not found"));
        return modelMapper.map(review, ReviewDTO.class);
    }
}
