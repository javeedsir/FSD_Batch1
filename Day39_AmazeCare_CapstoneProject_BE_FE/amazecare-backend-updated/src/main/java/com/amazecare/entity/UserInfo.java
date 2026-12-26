package com.amazecare.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "user_info")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class UserInfo {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(nullable = false, unique = true)
    private String name;

    private String email;
    private String password;
    private String roles;

    // true = user must change their password before doing anything else.
    // Set true whenever ADMIN creates an account (doctor/admin) with a password on their behalf.
    // Set false when the user chooses their own password (patient self-registration) or after they change it.
    private boolean passwordChangeRequired = false;

    // --- Forgot-password support ---
    // A random one-time token emailed to the user; null when no reset is in progress.
    private String resetToken;
    // When that token stops being valid (short-lived - see UserService.forgotPassword).
    private java.time.LocalDateTime resetTokenExpiry;
}
