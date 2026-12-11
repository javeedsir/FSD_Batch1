package com.upgrad.springmvc.repository;

import java.util.List;

import com.upgrad.springmvc.entity.Employee;

public interface IEmployeeRepo {
	
		
	
	public int  addEmp(Employee emp);
	
	public  List<Employee>  getAllEmployees();
	

}
