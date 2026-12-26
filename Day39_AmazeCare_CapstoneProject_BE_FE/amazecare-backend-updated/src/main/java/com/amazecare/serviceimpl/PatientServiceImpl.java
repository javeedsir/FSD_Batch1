package com.amazecare.serviceimpl;

import com.amazecare.dto.PatientDTO;
import com.amazecare.entity.Patient;
import com.amazecare.exception.ResourceNotFoundException;
import com.amazecare.repository.PatientRepository;
import com.amazecare.service.IPatientService;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@Transactional
public class PatientServiceImpl implements IPatientService {

    @Autowired
    PatientRepository repo;

    @Override
    public Patient addPatient(PatientDTO dto) {
        Patient p = new Patient();
        p.setFullName(dto.getFullName());
        p.setDateOfBirth(dto.getDateOfBirth());
        p.setGender(dto.getGender());
        p.setContactNumber(dto.getContactNumber());
        p.setEmail(dto.getEmail());
        return repo.save(p);
    }

    @Override
    public Patient updatePatient(PatientDTO dto) {
        Patient p = repo.findById(dto.getPatientId())
                .orElseThrow(() -> new ResourceNotFoundException("Patient not found with id " + dto.getPatientId()));
        p.setFullName(dto.getFullName());
        p.setDateOfBirth(dto.getDateOfBirth());
        p.setGender(dto.getGender());
        p.setContactNumber(dto.getContactNumber());
        p.setEmail(dto.getEmail());
        return repo.save(p);
    }

    @Override
    public PatientDTO getByPatientId(Integer id) {
        Patient p = repo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Patient not found with id " + id));
        PatientDTO dto = new PatientDTO();
        dto.setPatientId(p.getPatientId());
        dto.setFullName(p.getFullName());
        dto.setDateOfBirth(p.getDateOfBirth());
        dto.setGender(p.getGender());
        dto.setContactNumber(p.getContactNumber());
        dto.setEmail(p.getEmail());
        return dto;
    }

    @Override
    public void deleteByPatientId(Integer id) {
        if (!repo.existsById(id))
            throw new ResourceNotFoundException("Patient not found with id " + id);
        repo.deleteById(id);
    }

    @Override
    public List<Patient> getAllPatients() {
        return repo.findAll();
    }

    @Override
    public List<Patient> getByGender(String gender) {
        return repo.findByGender(gender);
    }

    @Override
    public List<Patient> getAllSortedByName() {
        return repo.findAllSortedByName();
    }

    @Override
    public PatientDTO getByEmail(String email) {
        Patient p = repo.findByEmail(email);
        if (p == null) throw new com.amazecare.exception.ResourceNotFoundException(
                "Patient not found with email " + email);
        PatientDTO dto = new PatientDTO();
        dto.setPatientId(p.getPatientId());
        dto.setFullName(p.getFullName());
        dto.setDateOfBirth(p.getDateOfBirth());
        dto.setGender(p.getGender());
        dto.setContactNumber(p.getContactNumber());
        dto.setEmail(p.getEmail());
        return dto;
    }
}
