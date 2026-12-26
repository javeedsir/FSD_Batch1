package com.amazecare.service;

import com.amazecare.dto.AppointmentDTO;
import com.amazecare.entity.Appointment;
import com.amazecare.entity.Doctor;
import com.amazecare.entity.Patient;
import com.amazecare.exception.ResourceNotFoundException;
import com.amazecare.repository.AppointmentRepository;
import com.amazecare.repository.DoctorRepository;
import com.amazecare.repository.PatientRepository;
import com.amazecare.serviceimpl.AppointmentServiceImpl;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class AppointmentServiceImplTest {

    @Mock AppointmentRepository repo;
    @Mock PatientRepository patientRepo;
    @Mock DoctorRepository doctorRepo;

    @InjectMocks
    AppointmentServiceImpl service;

    private AppointmentDTO sampleDto() {
        AppointmentDTO dto = new AppointmentDTO();
        dto.setPatientId(1);
        dto.setDoctorId(2);
        dto.setAppointmentDateTime(LocalDateTime.of(2026, 12, 15, 10, 30));
        dto.setSymptoms("Fever and headache");
        dto.setVisitNature("First visit");
        dto.setStatus("SCHEDULED");
        return dto;
    }

    private Patient samplePatient() {
        Patient p = new Patient();
        p.setPatientId(1);
        p.setFullName("Abbas S");
        return p;
    }

    private Doctor sampleDoctor() {
        Doctor d = new Doctor();
        d.setDoctorId(2);
        d.setName("Poornima C");
        return d;
    }

    @Test
    void addAppointment_savesAndReturnsEntity() {
        when(patientRepo.findById(1)).thenReturn(Optional.of(samplePatient()));
        when(doctorRepo.findById(2)).thenReturn(Optional.of(sampleDoctor()));

        Appointment saved = new Appointment();
        saved.setAppointmentId(10);
        saved.setStatus("SCHEDULED");
        when(repo.save(any(Appointment.class))).thenReturn(saved);

        Appointment result = service.addAppointment(sampleDto());

        assertNotNull(result);
        assertEquals("SCHEDULED", result.getStatus());
        verify(repo).save(any(Appointment.class));
    }

    @Test
    void getByAppointmentId_notFound_throws() {
        when(repo.findById(99)).thenReturn(Optional.empty());
        assertThrows(ResourceNotFoundException.class, () -> service.getByAppointmentId(99));
    }

    @Test
    void getAllAppointments_returnsList() {
        when(repo.findAll()).thenReturn(List.of(new Appointment(), new Appointment()));
        List<Appointment> result = service.getAllAppointments();
        assertEquals(2, result.size());
    }

    @Test
    void getByStatus_returnsFiltered() {
        when(repo.findByStatus("SCHEDULED")).thenReturn(List.of(new Appointment()));
        List<Appointment> result = service.getByStatus("SCHEDULED");
        assertEquals(1, result.size());
    }

    @Test
    void updateStatus_toCancelled_setsCancelledBy() {
        Appointment existing = new Appointment();
        existing.setAppointmentId(5);
        existing.setStatus("SCHEDULED");
        when(repo.findById(5)).thenReturn(Optional.of(existing));

        service.updateStatus(5, "CANCELLED", "PATIENT");

        assertEquals("CANCELLED", existing.getStatus());
        assertEquals("PATIENT", existing.getCancelledBy());
        verify(repo).save(existing);
    }

    @Test
    void updateStatus_notFound_throws() {
        when(repo.findById(50)).thenReturn(Optional.empty());
        assertThrows(ResourceNotFoundException.class,
                () -> service.updateStatus(50, "COMPLETED", null));
    }

    @Test
    void deleteByAppointmentId_notFound_throws() {
        when(repo.existsById(99)).thenReturn(false);
        assertThrows(ResourceNotFoundException.class,
                () -> service.deleteByAppointmentId(99));
    }
}
