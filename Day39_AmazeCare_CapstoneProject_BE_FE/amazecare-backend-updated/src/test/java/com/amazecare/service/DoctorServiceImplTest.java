package com.amazecare.service;

import com.amazecare.dto.DoctorDTO;
import com.amazecare.entity.Doctor;
import com.amazecare.entity.UserInfo;
import com.amazecare.exception.ResourceNotFoundException;
import com.amazecare.repository.DoctorRepository;
import com.amazecare.repository.UserInfoRepository;
import com.amazecare.serviceimpl.DoctorServiceImpl;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class DoctorServiceImplTest {

    @Mock DoctorRepository repo;
    @Mock UserService userService;
    @Mock UserInfoRepository userInfoRepository;

    @InjectMocks
    DoctorServiceImpl service;

    private DoctorDTO sampleDto() {
        DoctorDTO dto = new DoctorDTO();
        dto.setName("Poornima C");
        dto.setEmail("poornima@amazecare.com");
        dto.setPassword("doctor123");
        dto.setSpecialty("Obstetrics and Gynecology");
        dto.setExperience(18);
        dto.setQualification("MS (OG)");
        dto.setDesignation("Associate Professor");
        return dto;
    }

    private Doctor sampleDoctor() {
        Doctor d = new Doctor();
        d.setDoctorId(1);
        d.setName("Poornima C");
        d.setSpecialty("Obstetrics and Gynecology");
        d.setUserId(2);
        return d;
    }

    private UserInfo mockUserInfo() {
        UserInfo user = new UserInfo();
        user.setId(2);
        user.setName("Poornima C");
        user.setEmail("poornima@amazecare.com");
        user.setRoles("ROLE_DOCTOR");
        return user;
    }

    @Test
    void addDoctor_savesLoginAndProfile() {
        when(userService.createLoginForRole(anyString(), anyString(), anyString(), anyString()))
                .thenReturn(mockUserInfo());
        when(repo.save(any(Doctor.class))).thenReturn(sampleDoctor());

        Doctor result = service.addDoctor(sampleDto());

        assertEquals("Poornima C", result.getName());
        verify(userService).createLoginForRole(anyString(), anyString(), anyString(), anyString());
        verify(repo).save(any(Doctor.class));
    }

    @Test
    void getByDoctorId_found_returnsDoctor() {
        Doctor d = sampleDoctor();
        when(repo.findById(1)).thenReturn(Optional.of(d));
        // Doctor has userId=2, so service also fetches email from user_info
        when(userInfoRepository.findById(2)).thenReturn(Optional.of(mockUserInfo()));

        DoctorDTO result = service.getByDoctorId(1);

        assertNotNull(result);
        assertEquals("Poornima C", result.getName());
    }

    @Test
    void getByDoctorId_notFound_throws() {
        when(repo.findById(50)).thenReturn(Optional.empty());
        assertThrows(ResourceNotFoundException.class, () -> service.getByDoctorId(50));
    }

    @Test
    void getAllDoctors_returnsList() {
        when(repo.findAll()).thenReturn(List.of(sampleDoctor(), sampleDoctor()));
        List<Doctor> result = service.getAllDoctors();
        assertEquals(2, result.size());
    }

    @Test
    void getBySpecialty_returnsMatching() {
        when(repo.findBySpecialty("Cardiology")).thenReturn(List.of(sampleDoctor()));
        List<Doctor> result = service.getBySpecialty("Cardiology");
        assertEquals(1, result.size());
    }

    @Test
    void deleteByDoctorId_notFound_throws() {
        when(repo.findById(99)).thenReturn(Optional.empty());
        assertThrows(ResourceNotFoundException.class,
                () -> service.deleteByDoctorId(99));
    }
}
