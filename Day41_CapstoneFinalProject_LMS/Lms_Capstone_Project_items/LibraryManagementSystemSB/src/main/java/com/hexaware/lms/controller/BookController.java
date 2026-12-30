package com.hexaware.lms.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.HttpStatus;
import com.hexaware.lms.entity.Book;
import jakarta.validation.Valid;
import com.hexaware.lms.service.ILibraryService;
import org.springframework.http.ResponseEntity;

@RestController
@RequestMapping("/books")
public class BookController {

    @Autowired
    private ILibraryService libraryService;

    @PostMapping
    public ResponseEntity<Book> addBook(@Valid @RequestBody Book book) {
        Book savedBook = libraryService.addBook(book);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedBook);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Book> viewBookById(@PathVariable int id) {
        return ResponseEntity.ok(libraryService.viewBookById(id));
    }

    @GetMapping
    public ResponseEntity<List<Book>> viewAllBooks() {
        return ResponseEntity.ok(libraryService.viewAllBooks());
    }

    @PutMapping("/{id}")
    public ResponseEntity<Book> updateBook(@PathVariable int id,
                                           @Valid @RequestBody Book book) {
        book.setBookId(id);
        return ResponseEntity.ok(libraryService.updateBook(book));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteBook(@PathVariable int id) {
        libraryService.deleteBook(id);
        return ResponseEntity.ok("Book deleted successfully");
    }

}