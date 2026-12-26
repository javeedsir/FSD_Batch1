package com.amazecare.controller;

import com.amazecare.dto.MedicalRecordDTO;
import com.amazecare.entity.MedicalRecord;
import com.amazecare.service.IMedicalRecordService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/medical-records")
public class MedicalRecordController {

    @Autowired
    IMedicalRecordService service;

    @PostMapping("/add")
    public ResponseEntity<MedicalRecord> add(@Valid @RequestBody MedicalRecordDTO dto) {
        return ResponseEntity.ok(service.addMedicalRecord(dto));
    }

    @PutMapping("/update")
    public ResponseEntity<MedicalRecord> update(@Valid @RequestBody MedicalRecordDTO dto) {
        return ResponseEntity.ok(service.updateMedicalRecord(dto));
    }

    @GetMapping("/get-by-id/{id}")
    public ResponseEntity<MedicalRecordDTO> getById(@PathVariable Integer id) {
        return ResponseEntity.ok(service.getByRecordId(id));
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<String> delete(@PathVariable Integer id) {
        service.deleteByRecordId(id);
        return ResponseEntity.ok("Medical record deleted with id " + id);
    }

    @GetMapping("/get-all")
    public ResponseEntity<List<MedicalRecord>> getAll() {
        return ResponseEntity.ok(service.getAllMedicalRecords());
    }

    @GetMapping("/appointment/{appointmentId}")
    public ResponseEntity<MedicalRecordDTO> getByAppointment(@PathVariable Integer appointmentId) {
        return ResponseEntity.ok(service.getByAppointmentId(appointmentId));
    }
}
