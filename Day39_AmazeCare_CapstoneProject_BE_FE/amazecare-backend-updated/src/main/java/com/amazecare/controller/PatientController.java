package com.amazecare.controller;

import com.amazecare.dto.PatientDTO;
import com.amazecare.entity.Patient;
import com.amazecare.service.IPatientService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/patients")
public class PatientController {

    @Autowired
    IPatientService service;

    @PostMapping("/add")
    public ResponseEntity<Patient> add(@Valid @RequestBody PatientDTO dto) {
        return ResponseEntity.ok(service.addPatient(dto));
    }

    @PutMapping("/update")
    public ResponseEntity<Patient> update(@Valid @RequestBody PatientDTO dto) {
        return ResponseEntity.ok(service.updatePatient(dto));
    }

    @GetMapping("/get-by-id/{id}")
    public ResponseEntity<PatientDTO> getById(@PathVariable Integer id) {
        return ResponseEntity.ok(service.getByPatientId(id));
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<String> delete(@PathVariable Integer id) {
        service.deleteByPatientId(id);
        return ResponseEntity.ok("Patient deleted with id " + id);
    }

    @GetMapping("/get-all")
    public ResponseEntity<List<Patient>> getAll() {
        return ResponseEntity.ok(service.getAllPatients());
    }

    @GetMapping("/gender/{gender}")
    public ResponseEntity<List<Patient>> getByGender(@PathVariable String gender) {
        return ResponseEntity.ok(service.getByGender(gender));
    }

    @GetMapping("/sorted")
    public ResponseEntity<List<Patient>> getAllSorted() {
        return ResponseEntity.ok(service.getAllSortedByName());
    }

    @GetMapping("/by-email/{email}")
    public ResponseEntity<PatientDTO> getByEmail(@PathVariable String email) {
        return ResponseEntity.ok(service.getByEmail(email));
    }
}
