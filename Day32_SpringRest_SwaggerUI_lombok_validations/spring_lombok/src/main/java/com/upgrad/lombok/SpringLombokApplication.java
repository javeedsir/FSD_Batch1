package com.upgrad.lombok;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

import com.upgrad.lombok.entity.Employee;

@SpringBootApplication
public class SpringLombokApplication {

	public static void main(String[] args) {
		SpringApplication.run(SpringLombokApplication.class, args);
		
			
			Employee emp = new Employee();
			
				emp.setEid(101);
				emp.setEname("javeed");
				emp.setSalary(50000);
			
				System.out.println(emp.toString());
				
				System.out.println(emp.getEid() );
				System.out.println(emp.getEname());
				System.out.println(emp.getSalary());
				
				
			
			Employee emp2 = new Employee(111, "King", 77000.0);
			
			System.out.println(emp2);
		
		
	}

}
