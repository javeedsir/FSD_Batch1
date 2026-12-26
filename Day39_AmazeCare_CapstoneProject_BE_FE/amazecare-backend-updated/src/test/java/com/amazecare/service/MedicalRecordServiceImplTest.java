package com.amazecare.service;

import com.amazecare.dto.MedicalRecordDTO;
import com.amazecare.entity.Appointment;
import com.amazecare.entity.MedicalRecord;
import com.amazecare.exception.ResourceNotFoundException;
import com.amazecare.repository.AppointmentRepository;
import com.amazecare.repository.MedicalRecordRepository;
import com.amazecare.serviceimpl.MedicalRecordServiceImpl;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class MedicalRecordServiceImplTest {

    @Mock MedicalRecordRepository repo;
    @Mock AppointmentRepository appointmentRepo;

    @InjectMocks
    MedicalRecordServiceImpl service;

    private MedicalRecordDTO sampleDto() {
        MedicalRecordDTO dto = new MedicalRecordDTO();
        dto.setAppointmentId(5);
        dto.setCurrentSymptoms("Fever, headache");
        dto.setPhysicalExamination("BP 120/80, pulse 78");
        dto.setTreatmentPlan("Rest and hydration");
        dto.setRecommendedTests("CBC");
        dto.setPrescription("Paracetamol 500mg 1-0-1 AF");
        return dto;
    }

    @Test
    void addMedicalRecord_savesAndReturnsEntity() {
        Appointment appt = new Appointment();
        appt.setAppointmentId(5);
        when(appointmentRepo.findById(5)).thenReturn(Optional.of(appt));

        MedicalRecord saved = new MedicalRecord();
        saved.setRecordId(1);
        saved.setPrescription("Paracetamol 500mg 1-0-1 AF");
        when(repo.save(any(MedicalRecord.class))).thenReturn(saved);

        MedicalRecord result = service.addMedicalRecord(sampleDto());

        assertNotNull(result);
        assertEquals("Paracetamol 500mg 1-0-1 AF", result.getPrescription());
        verify(repo).save(any(MedicalRecord.class));
    }

    @Test
    void addMedicalRecord_appointmentNotFound_throws() {
        when(appointmentRepo.findById(99)).thenReturn(Optional.empty());
        MedicalRecordDTO dto = sampleDto();
        dto.setAppointmentId(99);
        assertThrows(ResourceNotFoundException.class,
                () -> service.addMedicalRecord(dto));
    }

    @Test
    void getByRecordId_notFound_throws() {
        when(repo.findById(99)).thenReturn(Optional.empty());
        assertThrows(ResourceNotFoundException.class, () -> service.getByRecordId(99));
    }

    @Test
    void getAllMedicalRecords_returnsList() {
        when(repo.findAll()).thenReturn(List.of(new MedicalRecord(), new MedicalRecord()));
        List<MedicalRecord> result = service.getAllMedicalRecords();
        assertEquals(2, result.size());
    }

    @Test
    void deleteByRecordId_notFound_throws() {
        when(repo.existsById(99)).thenReturn(false);
        assertThrows(ResourceNotFoundException.class,
                () -> service.deleteByRecordId(99));
    }
}
