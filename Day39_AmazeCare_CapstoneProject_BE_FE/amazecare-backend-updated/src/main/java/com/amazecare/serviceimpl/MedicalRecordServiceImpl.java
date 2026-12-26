package com.amazecare.serviceimpl;

import com.amazecare.dto.MedicalRecordDTO;
import com.amazecare.entity.Appointment;
import com.amazecare.entity.MedicalRecord;
import com.amazecare.exception.ResourceNotFoundException;
import com.amazecare.repository.AppointmentRepository;
import com.amazecare.repository.MedicalRecordRepository;
import com.amazecare.service.IMedicalRecordService;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@Transactional
public class MedicalRecordServiceImpl implements IMedicalRecordService {

    @Autowired
    MedicalRecordRepository repo;
    @Autowired
    AppointmentRepository appointmentRepo;

    @Override
    public MedicalRecord addMedicalRecord(MedicalRecordDTO dto) {
        Appointment a = appointmentRepo.findById(dto.getAppointmentId())
                .orElseThrow(() -> new ResourceNotFoundException("Appointment not found with id " + dto.getAppointmentId()));
        MedicalRecord m = new MedicalRecord();
        m.setCurrentSymptoms(dto.getCurrentSymptoms());
        m.setPhysicalExamination(dto.getPhysicalExamination());
        m.setTreatmentPlan(dto.getTreatmentPlan());
        m.setRecommendedTests(dto.getRecommendedTests());
        m.setPrescription(dto.getPrescription());
        m.setAppointment(a);
        return repo.save(m);
    }

    @Override
    public MedicalRecord updateMedicalRecord(MedicalRecordDTO dto) {
        MedicalRecord m = repo.findById(dto.getRecordId())
                .orElseThrow(() -> new ResourceNotFoundException("Medical record not found with id " + dto.getRecordId()));
        Appointment a = appointmentRepo.findById(dto.getAppointmentId())
                .orElseThrow(() -> new ResourceNotFoundException("Appointment not found with id " + dto.getAppointmentId()));
        m.setCurrentSymptoms(dto.getCurrentSymptoms());
        m.setPhysicalExamination(dto.getPhysicalExamination());
        m.setTreatmentPlan(dto.getTreatmentPlan());
        m.setRecommendedTests(dto.getRecommendedTests());
        m.setPrescription(dto.getPrescription());
        m.setAppointment(a);
        return repo.save(m);
    }

    @Override
    public MedicalRecordDTO getByRecordId(Integer id) {
        MedicalRecord m = repo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Medical record not found with id " + id));
        return toDto(m);
    }

    @Override
    public void deleteByRecordId(Integer id) {
        if (!repo.existsById(id))
            throw new ResourceNotFoundException("Medical record not found with id " + id);
        repo.deleteById(id);
    }

    @Override
    public List<MedicalRecord> getAllMedicalRecords() {
        return repo.findAll();
    }

    @Override
    public MedicalRecordDTO getByAppointmentId(Integer appointmentId) {
        MedicalRecord m = repo.findByAppointmentId(appointmentId);
        if (m == null)
            throw new ResourceNotFoundException("No medical record for appointment id " + appointmentId);
        return toDto(m);
    }

    private MedicalRecordDTO toDto(MedicalRecord m) {
        MedicalRecordDTO dto = new MedicalRecordDTO();
        dto.setRecordId(m.getRecordId());
        dto.setCurrentSymptoms(m.getCurrentSymptoms());
        dto.setPhysicalExamination(m.getPhysicalExamination());
        dto.setTreatmentPlan(m.getTreatmentPlan());
        dto.setRecommendedTests(m.getRecommendedTests());
        dto.setPrescription(m.getPrescription());
        dto.setAppointmentId(m.getAppointment().getAppointmentId());
        return dto;
    }
}
