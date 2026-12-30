package com.hexaware.lms.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.HttpStatus;
import jakarta.validation.Valid;
import com.hexaware.lms.entity.Category;
import com.hexaware.lms.service.ILibraryService;
import org.springframework.http.ResponseEntity;

@RestController
@RequestMapping("/categories")
public class CategoryController {

    @Autowired
    private ILibraryService libraryService;

    @PostMapping
    public ResponseEntity<Category> addCategory(@Valid @RequestBody Category category) {
        Category savedCategory = libraryService.addCategory(category);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedCategory);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Category> viewCategoryById(@PathVariable int id) {
        return ResponseEntity.ok(libraryService.viewCategoryById(id));
    }

    @GetMapping
    public ResponseEntity<List<Category>> viewAllCategories() {
        return ResponseEntity.ok(libraryService.viewAllCategories());
    }

    @PutMapping("/{id}")
    public ResponseEntity<Category> updateCategory(
            @PathVariable int id,
            @Valid @RequestBody Category category) {

        category.setCategoryId(id);
        return ResponseEntity.ok(libraryService.updateCategory(category));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteCategory(@PathVariable int id) {
        libraryService.deleteCategory(id);
        return ResponseEntity.ok("Category deleted successfully");
    }

}