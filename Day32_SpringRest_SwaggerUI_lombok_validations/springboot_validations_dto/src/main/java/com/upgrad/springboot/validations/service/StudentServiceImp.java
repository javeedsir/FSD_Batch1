package com.upgrad.springboot.validations.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.upgrad.springboot.validations.entity.Student;
import com.upgrad.springboot.validations.entity.StudentDTO;
import com.upgrad.springboot.validations.repository.StudentRepository;

@Service
public class StudentServiceImp implements IStudentService {

	
		@Autowired
		StudentRepository repo;
	
	@Override
	public Student addStudent(StudentDTO dto) {
		
		
		Student student = new Student();
		
				student.setSid(dto.getSid());
				student.setSname(dto.getSname());
				student.setPassword(dto.getPassword());
				student.setFee(dto.getFee());
				student.setDob(dto.getDob());
				student.setAge(dto.getAge());
				student.setEmail(dto.getEmail());
				student.setLocation(dto.getLocation());
				student.setExamDate(dto.getExamDate());
		return repo.save(student);
	}

}
