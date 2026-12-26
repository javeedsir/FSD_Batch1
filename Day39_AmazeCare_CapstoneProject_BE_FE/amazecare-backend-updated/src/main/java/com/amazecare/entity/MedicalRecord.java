package com.amazecare.entity;

import jakarta.persistence.*;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import lombok.*;

@Entity
@Table(name = "medical_records")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor
@JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
public class MedicalRecord {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer recordId;

    @Column(length = 1000) private String currentSymptoms;
    @Column(length = 1000) private String physicalExamination;
    @Column(length = 1000) private String treatmentPlan;
    @Column(length = 1000) private String recommendedTests;
    @Column(length = 1000) private String prescription;

    @OneToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "appointment_id")
    @JsonIgnoreProperties({"patient", "doctor", "medicalRecord",
                           "hibernateLazyInitializer", "handler"})
    private Appointment appointment;
}
