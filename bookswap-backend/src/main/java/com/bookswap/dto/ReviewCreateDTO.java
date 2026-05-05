package com.bookswap.dto;

import lombok.*;

@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ReviewCreateDTO {
    private String bookRequestId;
    private Integer rating;
    private String comment;
}
