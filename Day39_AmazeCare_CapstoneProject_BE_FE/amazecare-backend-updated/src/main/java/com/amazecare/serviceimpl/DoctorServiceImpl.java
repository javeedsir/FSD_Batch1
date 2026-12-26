package com.amazecare.serviceimpl;

import com.amazecare.dto.DoctorDTO;
import com.amazecare.entity.Doctor;
import com.amazecare.exception.ResourceNotFoundException;
import com.amazecare.repository.DoctorRepository;
import com.amazecare.service.IDoctorService;
import com.amazecare.entity.UserInfo;
import com.amazecare.repository.UserInfoRepository;
import com.amazecare.service.UserService;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@Transactional
public class DoctorServiceImpl implements IDoctorService {

    @Autowired
    DoctorRepository repo;

    @Autowired
    UserService userService;

    @Autowired
    UserInfoRepository userInfoRepository;

    @Override
    public Doctor addDoctor(DoctorDTO dto) {
        // 1. Create the login identity (user_info row) with ROLE_DOCTOR.
        //    This is what lets the doctor actually log in - without it there's no account at all.
        UserInfo savedUser = userService.createLoginForRole(
                dto.getName(), dto.getEmail(), dto.getPassword(), "ROLE_DOCTOR");

        // 2. Create the professional profile (doctors row), linked to that login by userId.
        Doctor d = new Doctor();
        d.setName(dto.getName());
        d.setSpecialty(dto.getSpecialty());
        d.setExperience(dto.getExperience());
        d.setQualification(dto.getQualification());
        d.setDesignation(dto.getDesignation());
        d.setUserId(savedUser.getId());
        return repo.save(d);
    }

    @Override
    public Doctor updateDoctor(DoctorDTO dto) {
        Doctor d = repo.findById(dto.getDoctorId())
                .orElseThrow(() -> new ResourceNotFoundException("Doctor not found with id " + dto.getDoctorId()));
        d.setName(dto.getName());
        d.setSpecialty(dto.getSpecialty());
        d.setExperience(dto.getExperience());
        d.setQualification(dto.getQualification());
        d.setDesignation(dto.getDesignation());
        Doctor saved = repo.save(d);

        // Keep the linked login's email in sync (name/password/role are NOT touched here -
        // changing a doctor's password is a separate, dedicated flow).
        if (d.getUserId() != null && dto.getEmail() != null) {
            userInfoRepository.findById(d.getUserId()).ifPresent(userInfo -> {
                userInfo.setEmail(dto.getEmail());
                userInfoRepository.save(userInfo);
            });
        }
        return saved;
    }

    @Override
    public DoctorDTO getByDoctorId(Integer id) {
        Doctor d = repo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Doctor not found with id " + id));
        DoctorDTO dto = new DoctorDTO();
        dto.setDoctorId(d.getDoctorId());
        dto.setName(d.getName());
        dto.setSpecialty(d.getSpecialty());
        dto.setExperience(d.getExperience());
        dto.setQualification(d.getQualification());
        dto.setDesignation(d.getDesignation());
        dto.setUserId(d.getUserId());

        // Email lives in user_info, not on the Doctor entity itself - pull it in so
        // edit forms can display/re-submit it.
        if (d.getUserId() != null) {
            userInfoRepository.findById(d.getUserId())
                    .ifPresent(userInfo -> dto.setEmail(userInfo.getEmail()));
        }
        return dto;
    }

    @Override
    public void deleteByDoctorId(Integer id) {
        Doctor d = repo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Doctor not found with id " + id));

        // Remove their login too, so a deleted doctor can no longer authenticate.
        if (d.getUserId() != null) {
            userInfoRepository.deleteById(d.getUserId());
        }
        repo.deleteById(id);
    }

    @Override
    public List<Doctor> getAllDoctors() {

        return repo.findAll();
    }

    @Override
    public List<Doctor> getBySpecialty(String specialty) {
        return repo.findBySpecialty(specialty);
    }

    @Override
    public List<Doctor> getByExperienceGreaterThan(int experience) {
        return repo.findByExperienceGreaterThan(experience);
    }

    @Override
    public List<Doctor> getByDesignationSorted(String designation) {
        return repo.findByDesignationSorted(designation);
    }

    @Override
    public DoctorDTO getByName(String name) {
        Doctor d = repo.findByName(name)
                .orElseThrow(() -> new ResourceNotFoundException("Doctor not found with name " + name));
        DoctorDTO dto = new DoctorDTO();
        dto.setDoctorId(d.getDoctorId());
        dto.setName(d.getName());
        dto.setSpecialty(d.getSpecialty());
        dto.setExperience(d.getExperience());
        dto.setQualification(d.getQualification());
        dto.setDesignation(d.getDesignation());
        return dto;
    }
}
