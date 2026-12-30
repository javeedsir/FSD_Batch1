package com.hexaware.lms.controller;

import java.util.List;
import org.springframework.http.ResponseEntity;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.HttpStatus;
import com.hexaware.lms.entity.BorrowRecord;
import com.hexaware.lms.service.ILibraryService;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/borrowRecords")
public class BorrowRecordController {

    @Autowired
    private ILibraryService libraryService;

    @PostMapping("/borrow")
    public ResponseEntity<BorrowRecord> borrowBook(
            @Valid @RequestBody BorrowRecord borrowRecord) {

        BorrowRecord savedRecord = libraryService.borrowBook(borrowRecord);

        return ResponseEntity.status(HttpStatus.CREATED)
                             .body(savedRecord);
    }
    
    @PutMapping("/return/{id}")
    public ResponseEntity<BorrowRecord> returnBook(@PathVariable int id) {
        return ResponseEntity.ok(libraryService.returnBook(id));
    }
    
    @GetMapping("/user/{userId}")
    public ResponseEntity<List<BorrowRecord>> getBorrowHistory(
            @PathVariable int userId) {

        return ResponseEntity.ok(
                libraryService.getBorrowHistory(userId)
        );

    }
    
    @GetMapping
    public ResponseEntity<List<BorrowRecord>> viewAllBorrowRecords() {

        return ResponseEntity.ok(
                libraryService.viewAllBorrowRecords()
        );

    }

}