package com.amazecare.dto;

import jakarta.validation.constraints.*;
import lombok.*;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class MedicalRecordDTO {

    private Integer recordId;

    @NotBlank(message = "Current symptoms are required")
    private String currentSymptoms;

    @NotBlank(message = "Physical examination is required")
    private String physicalExamination;

    @NotBlank(message = "Treatment plan is required")
    private String treatmentPlan;

    private String recommendedTests;

    @NotBlank(message = "Prescription is required")
    private String prescription;

    @NotNull(message = "Appointment id is required")
    private Integer appointmentId;
}
