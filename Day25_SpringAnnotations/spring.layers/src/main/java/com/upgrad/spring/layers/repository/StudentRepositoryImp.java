package com.upgrad.spring.layers.repository;

import org.springframework.stereotype.Repository;

@Repository
public class StudentRepositoryImp implements IStudentRepo {

	@Override
	public void getStudentDetails() {
		
		
		// jdbc code or hibernate code
		
		System.out.println("StudentRepo executed...");

	}

}
