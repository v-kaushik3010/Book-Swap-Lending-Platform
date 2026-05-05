package com.bookswap.dto;

import lombok.*;
import java.time.LocalDateTime;

@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class BookDTO {
    private String id;
    private String title;
    private String author;
    private String description;
    private String isbn;
    private String genre;
    private String coverImageUrl;
    private Integer publishYear;
    private String condition;
    private String availability;
    private UserDTO owner;
    private String location;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
