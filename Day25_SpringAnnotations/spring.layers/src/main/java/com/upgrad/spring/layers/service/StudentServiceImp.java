package com.upgrad.spring.layers.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.upgrad.spring.layers.repository.IStudentRepo;
import com.upgrad.spring.layers.repository.StudentRepositoryImp;

@Service
public class StudentServiceImp implements IStudentService {

	@Autowired
	IStudentRepo repo;
	
	
	@Override
	public void getStudentDetails() {

		System.out.println("Student Service is executed..");

		repo.getStudentDetails();

	}

}
