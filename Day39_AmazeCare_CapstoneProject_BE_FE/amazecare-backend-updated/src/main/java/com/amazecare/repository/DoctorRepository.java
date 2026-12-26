package com.amazecare.repository;

import com.amazecare.entity.Doctor;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface DoctorRepository extends JpaRepository<Doctor, Integer> {

    List<Doctor> findBySpecialty(String specialty);

    List<Doctor> findByExperienceGreaterThan(int experience);

    Optional<Doctor> findByName(String name);

    @Query("SELECT d FROM Doctor d WHERE d.designation = :designation ORDER BY d.experience DESC")
    List<Doctor> findByDesignationSorted(@Param("designation") String designation);

    @Modifying
    @Query("UPDATE Doctor d SET d.designation = :designation WHERE d.doctorId = :id")
    void updateDesignation(@Param("id") Integer id, @Param("designation") String designation);
}
