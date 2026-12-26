package com.amazecare.service;

import com.amazecare.dto.AppointmentDTO;
import com.amazecare.entity.Appointment;
import java.util.List;

public interface IAppointmentService {
    Appointment addAppointment(AppointmentDTO dto);
    Appointment updateAppointment(AppointmentDTO dto);
    AppointmentDTO getByAppointmentId(Integer id);
    void deleteByAppointmentId(Integer id);
    List<Appointment> getAllAppointments();
    List<Appointment> getByStatus(String status);
    List<Appointment> getByDoctorId(Integer doctorId);
    List<Appointment> getByPatientId(Integer patientId);
    void updateStatus(Integer id, String status, String cancelledBy);
}
