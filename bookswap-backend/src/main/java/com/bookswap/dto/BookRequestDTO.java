package com.bookswap.dto;

import lombok.*;
import java.time.LocalDateTime;

@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class BookRequestDTO {
    private String id;
    private BookDTO book;
    private UserDTO requester;
    private UserDTO bookOwner;
    private String requestType;
    private String status;
    private String message;
    private LocalDateTime borrowStartDate;
    private LocalDateTime borrowEndDate;
    private LocalDateTime borrowReturnDate;
    private LocalDateTime createdAt;
}
