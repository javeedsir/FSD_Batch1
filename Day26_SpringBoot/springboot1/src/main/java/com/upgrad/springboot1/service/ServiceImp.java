package com.upgrad.springboot1.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.upgrad.springboot1.repository.RepositoryImp;

@Service
public class ServiceImp {
	
		
			@Autowired
			 RepositoryImp repo;
			
			
			public    RepositoryImp  getRepo() {
				
				
					return repo;
				
			}

}
