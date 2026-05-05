package com.bookswap.dto;

import lombok.*;
import java.time.LocalDateTime;

@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class NotificationDTO {
    private String id;
    private String title;
    private String message;
    private String type;
    private String relatedEntityId;
    private Boolean isRead;
    private LocalDateTime createdAt;
}
