package com.amazecare.repository;

import com.amazecare.entity.Patient;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PatientRepository extends JpaRepository<Patient, Integer> {

    List<Patient> findByGender(String gender);

    Patient findByEmail(String email);

    @Query("SELECT p FROM Patient p ORDER BY p.fullName ASC")
    List<Patient> findAllSortedByName();

    @Modifying
    @Query("UPDATE Patient p SET p.contactNumber = :contact WHERE p.patientId = :id")
    void updateContact(@Param("id") Integer id, @Param("contact") String contact);
}
