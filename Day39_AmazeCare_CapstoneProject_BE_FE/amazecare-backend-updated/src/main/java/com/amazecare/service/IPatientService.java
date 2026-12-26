package com.amazecare.service;

import com.amazecare.dto.PatientDTO;
import com.amazecare.entity.Patient;
import java.util.List;

public interface IPatientService {
    Patient addPatient(PatientDTO dto);
    Patient updatePatient(PatientDTO dto);
    PatientDTO getByPatientId(Integer id);
    void deleteByPatientId(Integer id);
    List<Patient> getAllPatients();
    List<Patient> getByGender(String gender);
    List<Patient> getAllSortedByName();
    PatientDTO getByEmail(String email);
}
