package com.upgrad.springrest.datajpa.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Sort;
import org.springframework.data.domain.Sort.Direction;
import org.springframework.stereotype.Service;

import com.upgrad.springrest.datajpa.entity.Employee;
import com.upgrad.springrest.datajpa.repository.EmployeeRepository;

import jakarta.transaction.Transactional;

@Transactional
@Service
public class EmployeeServiceImp implements IEmployeeService {

	@Autowired
	EmployeeRepository  repo;
	
	
	@Override
	public Employee insertEmployee(Employee emp) {
		
		return repo.save(emp);
	}

	@Override
	public List<Employee> getAllEmployees() {


		//return repo.findAll();
		
		
		return repo.findAll(Sort.by(Direction.DESC, "salary"));
	}

	@Override
	public Employee updateEmployee(Employee emp) {
		
		return repo.save(emp);
	}

	@Override
	public Employee getByEid(int eid) {


		return repo.findById(eid).orElse(null);
	}

	@Override
	public void deleteByEid(int eid) {
	
				repo.deleteById(eid);
				
			
		
	}

	@Override
	public Employee getByEname(String ename) {
		
		return  repo.findByEname(ename);
	}

	@Override
	public List<Employee> getBySalaryGT(double salary) {


		return repo.findBySalaryGreaterThan(salary);
	}

	@Override
	public List<Employee> getBySalRange(double min, double max) {
		
		return repo.getBySalRange(min, max);
	}

	@Override
	public List<String> getAllEnames(double sal) {


		
		return  repo.getAllEnames(sal);
	}

	@Override
	public int deleteByEname(String ename) {


		
		return repo.deleteByEname(ename);
	}

	@Override
	public List<Employee> getAllSalaryLT(double salary) {
		
		return repo.getAllSalaryLT(salary);
	}

}
