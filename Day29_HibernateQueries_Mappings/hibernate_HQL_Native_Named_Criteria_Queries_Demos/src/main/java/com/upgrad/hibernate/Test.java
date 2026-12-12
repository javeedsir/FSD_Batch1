package com.upgrad.hibernate;

import java.util.List;

import com.upgrad.hibernate.entity.Employee;

public class Test {

	public static void main(String[] args) {


		EmployeeDao dao = new EmployeeDao();
		
		List<Employee>  list =dao.getAllEmployees();
		
		
				list.forEach(System.out::println);
				
				
				int count =	dao.updateEmployee();

				System.out.println(count +" record updated...");
				
				
	}

}
