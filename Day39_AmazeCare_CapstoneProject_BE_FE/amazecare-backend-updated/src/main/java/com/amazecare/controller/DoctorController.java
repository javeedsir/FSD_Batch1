package com.amazecare.controller;

import com.amazecare.dto.DoctorDTO;
import com.amazecare.entity.Doctor;
import com.amazecare.service.IDoctorService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/doctors")
public class DoctorController {

    @Autowired
    IDoctorService service;

    @PostMapping("/add")
    public ResponseEntity<Doctor> add(@Valid @RequestBody DoctorDTO dto) {
        return ResponseEntity.ok(service.addDoctor(dto));
    }

    @PutMapping("/update")
    public ResponseEntity<Doctor> update(@Valid @RequestBody DoctorDTO dto) {
        return ResponseEntity.ok(service.updateDoctor(dto));
    }

    @GetMapping("/get-by-id/{id}")
    public ResponseEntity<DoctorDTO> getById(@PathVariable Integer id) {
        return ResponseEntity.ok(service.getByDoctorId(id));
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<String> delete(@PathVariable Integer id) {
        service.deleteByDoctorId(id);
        return ResponseEntity.ok("Doctor deleted with id " + id);
    }

    @GetMapping("/get-all")
    public ResponseEntity<List<Doctor>> getAll() {
        return ResponseEntity.ok(service.getAllDoctors());
    }

    @GetMapping("/by-name/{name}")
    public ResponseEntity<DoctorDTO> getByName(@PathVariable String name) {
        return ResponseEntity.ok(service.getByName(name));
    }

    @GetMapping("/specialty/{specialty}")
    public ResponseEntity<List<Doctor>> getBySpecialty(@PathVariable String specialty) {
        return ResponseEntity.ok(service.getBySpecialty(specialty));
    }

    @GetMapping("/experience/{years}")
    public ResponseEntity<List<Doctor>> getByExperience(@PathVariable int years) {
        return ResponseEntity.ok(service.getByExperienceGreaterThan(years));
    }

    @GetMapping("/designation/{designation}")
    public ResponseEntity<List<Doctor>> getByDesignation(@PathVariable String designation) {
        return ResponseEntity.ok(service.getByDesignationSorted(designation));
    }
}
