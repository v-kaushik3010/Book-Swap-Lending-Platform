package com.bookswap.dto;

import lombok.*;

@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class UserRegistrationDTO {
    private String email;
    private String firstName;
    private String lastName;
    private String password;
    private String location;
}
