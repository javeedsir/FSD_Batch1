package com.upgrad.springboot1.repository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;

@Repository
public class RepositoryImp {
	
	
	
	
	private Thread t;
	
	
		@Autowired
		public RepositoryImp(Thread t) {
			
			this.t= t;
			
			System.out.println("Repo object created and Thread obj autowired");
			System.out.println(t);
		}

}
