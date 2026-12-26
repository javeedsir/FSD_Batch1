package com.amazecare.repository;

import com.amazecare.entity.MedicalRecord;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

@Repository
public interface MedicalRecordRepository extends JpaRepository<MedicalRecord, Integer> {

    @Query("SELECT m FROM MedicalRecord m WHERE m.appointment.appointmentId = :appointmentId")
    MedicalRecord findByAppointmentId(@Param("appointmentId") Integer appointmentId);
}
