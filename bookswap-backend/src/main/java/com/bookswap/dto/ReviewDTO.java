package com.bookswap.dto;

import lombok.*;
import java.time.LocalDateTime;

@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ReviewDTO {
    private String id;
    private String bookRequestId;
    private UserDTO reviewer;
    private UserDTO reviewedUser;
    private Integer rating;
    private String comment;
    private LocalDateTime createdAt;
}
