package com.upgrad.springannotations;

import org.springframework.context.ApplicationContext;
import org.springframework.context.annotation.AnnotationConfigApplicationContext;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.ComponentScan;
import org.springframework.context.annotation.Configuration;

import com.upgrad.springannotations.beans.Address;
import com.upgrad.springannotations.beans.Employee;

/**
 * Hello world!
 *
 */
@Configuration
@ComponentScan(basePackages = { "com.upgrad.springannotations.*" })
public class App {
	public static void main(String[] args) {
		System.out.println("Hello World!");

		ApplicationContext context = new AnnotationConfigApplicationContext(App.class);

		Employee emp = (Employee) context.getBean("emp");  // byName

		emp.setEid(101);
		emp.setEname("Tharun");
		emp.setSalary(45000);

		System.out.println(emp);

		System.out.println(emp.getEid() + " " + emp.getEname() + " " + emp.getSalary());

		Employee emp2 = context.getBean("emp", Employee.class); // byType

		System.out.println(emp2);
		
		System.out.println(emp2.getT1());

		System.out.println(emp.getAddress());

		Address a1 = context.getBean("a1", Address.class);

		System.out.println(a1);

	}
	
	
	
	@Bean
	public   Thread  getThreadObj() {
		
		return new Thread();
	}
	
	
	
	
	
	
	
	
	
	
	
	
	
}
