package com.upgrad.mvc.service;

import java.util.List;

import com.upgrad.mvc.dao.EmployeeDaoImp;
import com.upgrad.mvc.dao.IEmployeeDAO;
import com.upgrad.mvc.pojo.Employee;

public class EmployeeServiceImp implements IEmployeeService {

	
		IEmployeeDAO dao = new EmployeeDaoImp();
	
	@Override
	public int addEmployee(Employee emp) {
		
		return dao.addEmployee(emp);
	}

	@Override
	public List<Employee> getAllEmployees() {
		// TODO Auto-generated method stub
		return null;
	}

}
