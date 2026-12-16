package com.upgrad.springboot.validations;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.upgrad.springboot.validations.entity.Student;
import com.upgrad.springboot.validations.entity.StudentDTO;
import com.upgrad.springboot.validations.service.IStudentService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/students")
public class StudentRestController {
	
	
	@Autowired
	IStudentService service;
	
		@PostMapping("/add")
		public  Student   addStudent(@RequestBody @Valid StudentDTO dto) {
			
			
			return service.addStudent(dto);
			
			
		}
	
	

}
