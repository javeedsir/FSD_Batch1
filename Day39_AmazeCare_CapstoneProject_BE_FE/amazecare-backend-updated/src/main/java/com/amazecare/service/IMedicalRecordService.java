package com.amazecare.service;

import com.amazecare.dto.MedicalRecordDTO;
import com.amazecare.entity.MedicalRecord;
import java.util.List;

public interface IMedicalRecordService {
    MedicalRecord addMedicalRecord(MedicalRecordDTO dto);
    MedicalRecord updateMedicalRecord(MedicalRecordDTO dto);
    MedicalRecordDTO getByRecordId(Integer id);
    void deleteByRecordId(Integer id);
    List<MedicalRecord> getAllMedicalRecords();
    MedicalRecordDTO getByAppointmentId(Integer appointmentId);
}
