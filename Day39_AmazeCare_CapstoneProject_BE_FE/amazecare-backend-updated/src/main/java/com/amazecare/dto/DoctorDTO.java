package com.amazecare.dto;

import jakarta.validation.constraints.*;
import lombok.*;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class DoctorDTO {

    private Integer doctorId;

    @NotBlank(message = "Doctor name is required")
    @Size(min = 2, max = 60, message = "Name must be 2-60 characters")
    private String name;

    @NotBlank(message = "Email is required")
    @Email(message = "Please provide a valid email address")
    @Pattern(
        regexp = "^[A-Za-z0-9._%+-]+@(gmail\\.com|yahoo\\.com|outlook\\.com|hotmail\\.com|amazecare\\.com|[A-Za-z0-9.-]+\\.(com|org|net|in|edu|co))$",
        message = "Please use a valid email address. Check spelling of the domain."
    )
    private String email;

    // Only required when ADDING a new doctor (login gets created then).
    // Not required on update - the doctor's password isn't touched by profile edits.
    @Size(min = 6, message = "Password must be at least 6 characters")
    private String password;

    private Integer userId;

    @NotBlank(message = "Specialty is required")
    private String specialty;

    @NotNull(message = "Experience is required")
    @Min(value = 0, message = "Experience cannot be negative")
    private Integer experience;

    @NotBlank(message = "Qualification is required")
    private String qualification;

    @NotBlank(message = "Designation is required")
    private String designation;
}
