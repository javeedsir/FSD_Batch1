package com.amazecare.dto;

import jakarta.validation.constraints.*;
import lombok.*;
import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class AppointmentDTO {

    private Integer appointmentId;

    @NotNull(message = "Appointment date/time is required")
    @Future(message = "Appointment must be in the future")
    private LocalDateTime appointmentDateTime;

    @NotBlank(message = "Symptoms are required")
    private String symptoms;

    @NotBlank(message = "Visit nature is required")
    private String visitNature;

    private String status;

    @NotNull(message = "Patient id is required")
    private Integer patientId;

    @NotNull(message = "Doctor id is required")
    private Integer doctorId;
}
