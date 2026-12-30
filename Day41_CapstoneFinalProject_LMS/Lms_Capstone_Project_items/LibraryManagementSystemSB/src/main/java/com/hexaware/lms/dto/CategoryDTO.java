package com.hexaware.lms.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CategoryDTO {

    private int categoryId;

    @NotBlank(message = "Category name cannot be empty")
    private String categoryName;

    private String description;
}