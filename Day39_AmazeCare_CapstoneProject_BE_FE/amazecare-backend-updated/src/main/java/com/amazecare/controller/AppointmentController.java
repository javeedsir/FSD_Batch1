package com.amazecare.controller;

import com.amazecare.dto.AppointmentDTO;
import com.amazecare.entity.Appointment;
import com.amazecare.service.IAppointmentService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/appointments")
public class AppointmentController {

    @Autowired
    IAppointmentService service;

    @PostMapping("/add")
    public ResponseEntity<Appointment> add(@Valid @RequestBody AppointmentDTO dto) {
        return ResponseEntity.ok(service.addAppointment(dto));
    }

    @PutMapping("/update")
    public ResponseEntity<Appointment> update(@Valid @RequestBody AppointmentDTO dto) {
        return ResponseEntity.ok(service.updateAppointment(dto));
    }

    @GetMapping("/get-by-id/{id}")
    public ResponseEntity<AppointmentDTO> getById(@PathVariable Integer id) {
        return ResponseEntity.ok(service.getByAppointmentId(id));
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<String> delete(@PathVariable Integer id) {
        service.deleteByAppointmentId(id);
        return ResponseEntity.ok("Appointment deleted with id " + id);
    }

    @GetMapping("/get-all")
    public ResponseEntity<List<Appointment>> getAll() {
        return ResponseEntity.ok(service.getAllAppointments());
    }

    @GetMapping("/status/{status}")
    public ResponseEntity<List<Appointment>> getByStatus(@PathVariable String status) {
        return ResponseEntity.ok(service.getByStatus(status));
    }

    @GetMapping("/doctor/{doctorId}")
    public ResponseEntity<List<Appointment>> getByDoctor(@PathVariable Integer doctorId) {
        return ResponseEntity.ok(service.getByDoctorId(doctorId));
    }

    @GetMapping("/patient/{patientId}")
    public ResponseEntity<List<Appointment>> getByPatient(@PathVariable Integer patientId) {
        return ResponseEntity.ok(service.getByPatientId(patientId));
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<String> updateStatus(@PathVariable Integer id,
                                                @RequestParam String status,
                                                @RequestParam(required = false) String cancelledBy) {
        service.updateStatus(id, status, cancelledBy);
        return ResponseEntity.ok("Appointment " + id + " status updated to " + status);
    }
}
