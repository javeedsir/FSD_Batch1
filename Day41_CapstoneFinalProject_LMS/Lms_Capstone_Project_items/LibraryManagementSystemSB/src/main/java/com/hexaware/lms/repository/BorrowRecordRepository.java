package com.hexaware.lms.repository;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import com.hexaware.lms.entity.BorrowRecord;
import com.hexaware.lms.entity.BorrowStatus;

public interface BorrowRecordRepository extends JpaRepository<BorrowRecord, Integer>{

    List<BorrowRecord> findByUserUserId(int userId);
    
    boolean existsByUserUserIdAndBookBookIdAndStatus(
            int userId,
            int bookId,
            BorrowStatus status
    );

}