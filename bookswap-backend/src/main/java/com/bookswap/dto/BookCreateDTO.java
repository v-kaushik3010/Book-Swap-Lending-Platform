package com.bookswap.dto;

import lombok.*;

@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class BookCreateDTO {
    private String title;
    private String author;
    private String description;
    private String isbn;
    private String genre;
    private String coverImageUrl;
    private Integer publishYear;
    private String condition;
    private String location;
}
