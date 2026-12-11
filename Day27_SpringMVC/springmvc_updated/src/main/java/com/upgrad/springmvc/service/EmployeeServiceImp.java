package com.upgrad.springmvc.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.upgrad.springmvc.entity.Employee;
import com.upgrad.springmvc.repository.IEmployeeRepo;

@Service
public class EmployeeServiceImp implements IEmployeeService {
	
	
	@Autowired
	IEmployeeRepo  repo;

	@Override
	public int addEmp(Employee emp) {
		
		return repo.addEmp(emp);
	}

	@Override
	public List<Employee> getAllEmployees() {
		
		return repo.getAllEmployees();
	}

}
