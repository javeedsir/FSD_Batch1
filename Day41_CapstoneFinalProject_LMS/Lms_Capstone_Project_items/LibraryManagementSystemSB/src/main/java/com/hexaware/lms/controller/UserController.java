package com.hexaware.lms.controller;

import org.springframework.beans.factory.annotation.Autowired;
import java.util.List;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import com.hexaware.lms.entity.User;
import com.hexaware.lms.service.ILibraryService;

@RestController
@RequestMapping("/users")
public class UserController {

    @Autowired
    private ILibraryService libraryService;

    @PostMapping
    public ResponseEntity<User> addUser(@Valid @RequestBody User user) {
        User savedUser = libraryService.addUser(user);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedUser);
    }

    @GetMapping("/{id}")
    public ResponseEntity<User> viewUserById(@PathVariable int id) {
        return ResponseEntity.ok(libraryService.viewUserById(id));
    }
    
    @GetMapping
    public ResponseEntity<List<User>> viewAllUsers() {
        return ResponseEntity.ok(libraryService.viewAllUsers());
    }
    
    @GetMapping("/test")
    public String test() {
        return "Users controller works";
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<User> updateUser(
            @PathVariable int id,
            @RequestBody User user) {

        user.setUserId(id);

        return ResponseEntity.ok(libraryService.updateUser(user));
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteUser(@PathVariable int id) {

        libraryService.deleteUser(id);

        return ResponseEntity.ok("User deleted successfully");
    }
}