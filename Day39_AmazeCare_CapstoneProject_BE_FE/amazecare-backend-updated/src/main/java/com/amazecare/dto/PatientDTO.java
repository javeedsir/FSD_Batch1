package com.amazecare.dto;

import jakarta.validation.constraints.*;
import lombok.*;
import java.time.LocalDate;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class PatientDTO {

    private Integer patientId;

    @NotBlank(message = "Full name is required")
    @Size(min = 2, max = 60, message = "Name must be 2-60 characters")
    private String fullName;

    @NotNull(message = "Date of birth is required")
    @Past(message = "Date of birth must be in the past")
    private LocalDate dateOfBirth;

    @NotBlank(message = "Gender is required")
    @Pattern(regexp = "Male|Female|Other", message = "Gender must be Male, Female or Other")
    private String gender;

    @NotBlank(message = "Contact number is required")
    @Pattern(regexp = "\\d{10}", message = "Contact number must be 10 digits")
    private String contactNumber;

    @NotBlank(message = "Email is required")
    @Email(message = "Invalid email format")
    @Pattern(
        regexp = "^[A-Za-z0-9._%+-]+@(gmail\\.com|yahoo\\.com|outlook\\.com|hotmail\\.com|amazecare\\.com|[A-Za-z0-9.-]+\\.(com|org|net|in|edu|co))$",
        message = "Please use a valid email (gmail.com, yahoo.com, outlook.com, etc.). Check spelling."
    )
    private String email;
}
