package com.upgrad.springrest.datajpa.service;

import java.util.List;

import org.springframework.data.repository.query.Param;

import com.upgrad.springrest.datajpa.entity.Employee;

public interface IEmployeeService {
	
	
			public  Employee     insertEmployee(Employee emp);
			public  Employee     updateEmployee(Employee emp);
			
			public List<Employee>   getAllEmployees();
			public  Employee   getByEid(int eid);
			
			public  void deleteByEid(int eid);
			
			public Employee  getByEname(String ename);
			
			public  List<Employee>  getBySalaryGT(double salary); 
	

			List<Employee>  getBySalRange(double min, double max);
			
			
			List<String>  getAllEnames(double sal);
			
			
			
			int  deleteByEname(String ename);
			
			
			
			public List<Employee>  getAllSalaryLT(double salary);

			
			
			
			
			
			
			
}
