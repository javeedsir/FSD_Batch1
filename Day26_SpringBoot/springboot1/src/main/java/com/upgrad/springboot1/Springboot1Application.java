package com.upgrad.springboot1;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.ApplicationContext;
import org.springframework.context.annotation.Bean;

import com.upgrad.springboot1.beans.Employee;
import com.upgrad.springboot1.service.ServiceImp;

@SpringBootApplication
public class Springboot1Application {

	public static void main(String[] args) {
	ApplicationContext  context =	SpringApplication.run(Springboot1Application.class, args);
	
			System.out.println(context);
	
	Employee emp =		context.getBean(Employee.class);
	
	
			System.out.println(emp);
			
			
			ServiceImp service =			context.getBean(ServiceImp.class);
			
				System.out.println(service);
				
				
				System.out.println(service.getRepo());
				
				
					
				
	
	}
	
			
			@Bean
			public  Thread  getThread() {
				
				
				return new Thread();
			}
	
	

}
