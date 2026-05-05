package com.bookswap.dto;

import lombok.*;

@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class BookRequestCreateDTO {
    private String bookId;
    private String requestType;
    private String message;
    private Integer borrowDays;
}
