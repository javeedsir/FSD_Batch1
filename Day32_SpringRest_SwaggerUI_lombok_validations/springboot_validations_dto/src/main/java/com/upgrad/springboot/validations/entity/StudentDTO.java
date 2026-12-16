package com.upgrad.springboot.validations.entity;

import java.time.LocalDate;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.FutureOrPresent;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Null;
import jakarta.validation.constraints.Past;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor

public class StudentDTO { // it is just a pojo/dto class not connected to any table

	
	private int sid;

	@NotNull
	@NotEmpty(message = "sname is required")
	private String sname;

	@Min(500)
	@Max(10000)
	private double fee;

	@Pattern(regexp = "[A-Z][a-z0-9]{4}")
	private String password;

	@Positive(message = "age should be greater than zero")
	@Max(99)
	private int age;

	@Email
	private String email;

	
	@Size(min = 3, max = 20)
	private String location;

	@Past
	private LocalDate dob;

	@FutureOrPresent
	private LocalDate examDate;

}
