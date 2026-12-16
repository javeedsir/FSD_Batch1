package com.upgrad.springboot.validations.service;

import com.upgrad.springboot.validations.entity.Student;
import com.upgrad.springboot.validations.entity.StudentDTO;

public interface IStudentService {
	
	
	public Student  addStudent(StudentDTO dto);

}
