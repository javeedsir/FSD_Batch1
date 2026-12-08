package com.upgrad.springannotations.beans;

import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Controller;
import org.springframework.stereotype.Repository;
import org.springframework.stereotype.Service;


@Scope("singleton")
//@Component("a1")
@Service("a1")
public class Address { // pojo  or bean

	
	private	String city;
	
	
		public Address() {
			
			
		}


		public Address(String city) {
			super();
			this.city = city;
		}


		public String getCity() {
			return city;
		}


		public void setCity(String city) {
			this.city = city;
		}
		
		
		
		
		
	
	
}
