package com.upgrad.springmvc.service;

import java.util.List;

import com.upgrad.springmvc.entity.Employee;

public interface IEmployeeService {
	
	
		public int  addEmp(Employee emp);
		
		public  List<Employee>  getAllEmployees();

}
