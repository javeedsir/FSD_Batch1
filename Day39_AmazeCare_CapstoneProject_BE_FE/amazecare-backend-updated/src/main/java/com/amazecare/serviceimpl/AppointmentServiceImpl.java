package com.amazecare.serviceimpl;

import com.amazecare.dto.AppointmentDTO;
import com.amazecare.entity.Appointment;
import com.amazecare.entity.Doctor;
import com.amazecare.entity.Patient;
import com.amazecare.exception.ResourceNotFoundException;
import com.amazecare.repository.AppointmentRepository;
import com.amazecare.repository.DoctorRepository;
import com.amazecare.repository.PatientRepository;
import com.amazecare.service.IAppointmentService;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@Transactional
public class AppointmentServiceImpl implements IAppointmentService {

    @Autowired
    AppointmentRepository repo;
    @Autowired
    PatientRepository patientRepo;
    @Autowired
    DoctorRepository doctorRepo;

    @Override
    public Appointment addAppointment(AppointmentDTO dto) {
        Patient p = patientRepo.findById(dto.getPatientId())
                .orElseThrow(() -> new ResourceNotFoundException("Patient not found with id " + dto.getPatientId()));
        Doctor d = doctorRepo.findById(dto.getDoctorId())
                .orElseThrow(() -> new ResourceNotFoundException("Doctor not found with id " + dto.getDoctorId()));

        Appointment a = new Appointment();
        a.setAppointmentDateTime(dto.getAppointmentDateTime());
        a.setSymptoms(dto.getSymptoms());
        a.setVisitNature(dto.getVisitNature());
        a.setStatus(dto.getStatus() == null ? "SCHEDULED" : dto.getStatus());
        a.setPatient(p);
        a.setDoctor(d);
        return repo.save(a);
    }

    @Override
    public Appointment updateAppointment(AppointmentDTO dto) {
        Appointment a = repo.findById(dto.getAppointmentId())
                .orElseThrow(() -> new ResourceNotFoundException("Appointment not found with id " + dto.getAppointmentId()));
        Patient p = patientRepo.findById(dto.getPatientId())
                .orElseThrow(() -> new ResourceNotFoundException("Patient not found with id " + dto.getPatientId()));
        Doctor d = doctorRepo.findById(dto.getDoctorId())
                .orElseThrow(() -> new ResourceNotFoundException("Doctor not found with id " + dto.getDoctorId()));

        a.setAppointmentDateTime(dto.getAppointmentDateTime());
        a.setSymptoms(dto.getSymptoms());
        a.setVisitNature(dto.getVisitNature());
        a.setStatus(dto.getStatus());
        a.setPatient(p);
        a.setDoctor(d);
        return repo.save(a);
    }

    @Override
    public AppointmentDTO getByAppointmentId(Integer id) {
        Appointment a = repo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Appointment not found with id " + id));
        AppointmentDTO dto = new AppointmentDTO();
        dto.setAppointmentId(a.getAppointmentId());
        dto.setAppointmentDateTime(a.getAppointmentDateTime());
        dto.setSymptoms(a.getSymptoms());
        dto.setVisitNature(a.getVisitNature());
        dto.setStatus(a.getStatus());
        dto.setPatientId(a.getPatient().getPatientId());
        dto.setDoctorId(a.getDoctor().getDoctorId());
        return dto;
    }

    @Override
    public void deleteByAppointmentId(Integer id) {
        if (!repo.existsById(id))
            throw new ResourceNotFoundException("Appointment not found with id " + id);
        repo.deleteById(id);
    }

    @Override
    public List<Appointment> getAllAppointments()
    {

        return repo.findAll();
    }

    @Override
    public List<Appointment> getByStatus(String status) {
        return repo.findByStatus(status);
    }

    @Override
    public List<Appointment> getByDoctorId(Integer doctorId) {
        return repo.findByDoctorId(doctorId);
    }

    @Override
    public List<Appointment> getByPatientId(Integer patientId) {
        return repo.findByPatientId(patientId);
    }

    @Override
    public void updateStatus(Integer id, String status, String cancelledBy) {
        Appointment appt = repo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Appointment not found with id " + id));
        appt.setStatus(status);
        // Only record cancelledBy when cancelling — clear it otherwise so re-scheduling doesn't keep stale data
        if ("CANCELLED".equalsIgnoreCase(status)) {
            appt.setCancelledBy(cancelledBy);  // "PATIENT" or "DOCTOR"
        } else {
            appt.setCancelledBy(null);
        }
        repo.save(appt);
    }
}
