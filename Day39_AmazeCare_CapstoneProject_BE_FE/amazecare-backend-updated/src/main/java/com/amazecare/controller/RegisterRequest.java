package com.amazecare.controller;

import jakarta.validation.constraints.*;
import lombok.*;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class RegisterRequest {

    @NotBlank(message = "Name is required")
    @Size(min = 2, max = 60, message = "Name must be between 2 and 60 characters")
    @Pattern(regexp = "^[A-Za-z\\s.'-]+$",
             message = "Name can only contain letters, spaces, dots, apostrophes, and hyphens")
    private String name;

    // Strict email validation with WHITELIST of only real, well-known providers.
    // Any domain not on this list is rejected — this catches ALL typos automatically
    // because typos like gmial.com, gmaill.com, gmai.com, yahho.com are simply not on the list.
    @NotBlank(message = "Email is required")
    @Pattern(
        regexp = "^[A-Za-z0-9._%+-]+@(gmail\\.com|yahoo\\.com|yahoo\\.co\\.in|yahoo\\.in|outlook\\.com|hotmail\\.com|live\\.com|icloud\\.com|me\\.com|mac\\.com|protonmail\\.com|proton\\.me|rediffmail\\.com|rediff\\.com|amazecare\\.com|hexaware\\.com)$",
        message = "Please use a real email domain: gmail.com, yahoo.com, outlook.com, hotmail.com, icloud.com, protonmail.com, rediffmail.com, amazecare.com, or hexaware.com. Check spelling carefully!"
    )
    private String email;

    @NotBlank(message = "Password is required")
    @Size(min = 6, message = "Password must be at least 6 characters")
    private String password;

    private String roles;
}
