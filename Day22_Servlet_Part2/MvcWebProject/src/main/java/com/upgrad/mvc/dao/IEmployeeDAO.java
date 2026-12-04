package com.upgrad.mvc.dao;

import java.util.List;

import com.upgrad.mvc.pojo.Employee;

public interface IEmployeeDAO {

	public int addEmployee(Employee emp);

	public List<Employee> getAllEmployees();

}
