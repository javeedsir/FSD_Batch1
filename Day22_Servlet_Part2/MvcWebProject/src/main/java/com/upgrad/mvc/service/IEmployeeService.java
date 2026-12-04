package com.upgrad.mvc.service;

import java.util.List;

import com.upgrad.mvc.pojo.Employee;

public interface IEmployeeService {
	
	
	
		public  int  addEmployee(Employee emp);
		
		public List<Employee>  getAllEmployees();

}
