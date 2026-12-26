package com.amazecare.service;

import com.amazecare.dto.PatientDTO;
import com.amazecare.entity.Patient;
import com.amazecare.exception.ResourceNotFoundException;
import com.amazecare.repository.PatientRepository;
import com.amazecare.serviceimpl.PatientServiceImpl;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class PatientServiceImplTest {

    @Mock PatientRepository repo;

    @InjectMocks
    PatientServiceImpl service;

    private PatientDTO sampleDto() {
        PatientDTO dto = new PatientDTO();
        dto.setFullName("Ramesh Kumar");
        dto.setDateOfBirth(LocalDate.of(1990, 5, 12));
        dto.setGender("Male");
        dto.setContactNumber("9876543210");
        dto.setEmail("ramesh@gmail.com");
        return dto;
    }

    private Patient samplePatient() {
        Patient p = new Patient();
        p.setPatientId(1);
        p.setFullName("Ramesh Kumar");
        p.setEmail("ramesh@gmail.com");
        return p;
    }

    @Test
    void addPatient_savesAndReturnsEntity() {
        Patient saved = samplePatient();
        when(repo.save(any(Patient.class))).thenReturn(saved);

        Patient result = service.addPatient(sampleDto());

        assertEquals("Ramesh Kumar", result.getFullName());
        verify(repo).save(any(Patient.class));
    }

    @Test
    void updatePatient_existing_updates() {
        PatientDTO dto = sampleDto();
        dto.setPatientId(1);
        // updatePatient uses findById to fetch the existing entity
        when(repo.findById(1)).thenReturn(Optional.of(samplePatient()));
        when(repo.save(any(Patient.class))).thenReturn(samplePatient());

        Patient result = service.updatePatient(dto);
        assertNotNull(result);
        assertEquals("Ramesh Kumar", result.getFullName());
    }

    @Test
    void getByPatientId_found_returnsDto() {
        when(repo.findById(1)).thenReturn(Optional.of(samplePatient()));
        PatientDTO result = service.getByPatientId(1);
        assertEquals("Ramesh Kumar", result.getFullName());
    }

    @Test
    void getByPatientId_notFound_throws() {
        when(repo.findById(50)).thenReturn(Optional.empty());
        assertThrows(ResourceNotFoundException.class, () -> service.getByPatientId(50));
    }

    @Test
    void getByEmail_found_returnsDto() {
        when(repo.findByEmail("ramesh@gmail.com")).thenReturn(samplePatient());
        PatientDTO result = service.getByEmail("ramesh@gmail.com");
        assertEquals("Ramesh Kumar", result.getFullName());
    }

    @Test
    void getByEmail_notFound_throws() {
        when(repo.findByEmail("unknown@gmail.com")).thenReturn(null);
        assertThrows(ResourceNotFoundException.class,
                () -> service.getByEmail("unknown@gmail.com"));
    }

    @Test
    void getAllPatients_returnsList() {
        when(repo.findAll()).thenReturn(List.of(samplePatient(), samplePatient()));
        List<Patient> result = service.getAllPatients();
        assertEquals(2, result.size());
    }

    @Test
    void deleteByPatientId_notFound_throws() {
        when(repo.existsById(99)).thenReturn(false);
        assertThrows(ResourceNotFoundException.class,
                () -> service.deleteByPatientId(99));
    }
}
