package com.amazecare.service;

import com.amazecare.dto.DoctorDTO;
import com.amazecare.entity.Doctor;
import java.util.List;

public interface IDoctorService {
    Doctor addDoctor(DoctorDTO dto);
    Doctor updateDoctor(DoctorDTO dto);
    DoctorDTO getByDoctorId(Integer id);
    void deleteByDoctorId(Integer id);
    List<Doctor> getAllDoctors();
    List<Doctor> getBySpecialty(String specialty);
    List<Doctor> getByExperienceGreaterThan(int experience);
    List<Doctor> getByDesignationSorted(String designation);
    DoctorDTO getByName(String name);
}
