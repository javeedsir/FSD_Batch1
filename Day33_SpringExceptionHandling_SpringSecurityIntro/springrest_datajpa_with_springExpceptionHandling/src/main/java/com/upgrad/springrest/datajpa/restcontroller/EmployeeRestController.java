package com.upgrad.springrest.datajpa.restcontroller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.repository.query.Param;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.upgrad.springrest.datajpa.entity.Employee;
import com.upgrad.springrest.datajpa.exception.EmployeeNotFoundException;
import com.upgrad.springrest.datajpa.service.IEmployeeService;

@RestController
@RequestMapping("/api/employees")
public class EmployeeRestController {
	
	
	
		@Autowired
		IEmployeeService  service;
	
			
			@PostMapping("/insert")
			public   Employee   insertEmp(@RequestBody  Employee emp) {
				
				
				
						return service.insertEmployee(emp);
				
				
			}
	
		
			@GetMapping("/getall")
			public List<Employee>   getAllEmployees(){
				
				
				return service.getAllEmployees();
				
				
			}
			
			@PutMapping("/update")
			public Employee   updateEmp(@RequestBody  Employee emp) {
				
				return service.updateEmployee(emp);
				
			}
			
			@GetMapping("/getbyeid/{eid}")
			public Employee    getByEid(@PathVariable  int eid) throws EmployeeNotFoundException {
				
				Employee emp = service.getByEid(eid);
				
				if(emp == null) {
					
					throw new  EmployeeNotFoundException();
					
				}
				
				return emp;
			}
	
			
			@DeleteMapping("/deletebyeid/{eid}")
			public  String   deleteByEid(@PathVariable  int eid) {
				
				 service.deleteByEid(eid);
				 
				 return "Employee Deleted with eid "+eid;
				
			}
			
			@GetMapping("/getbyename/{ename}")
			public Employee   getByEname(@PathVariable  String ename) {
				
				return  service.getByEname(ename);
				
			}
			
			@GetMapping("/getbysalarygt/{sal}")
			public  List<Employee>   getBySalaryGT(@PathVariable  double sal){
				
				
				
				return service.getBySalaryGT(sal);
				
			}
			
			@GetMapping("/getbysalaryrange/{min}/{max}")
			public List<Employee>  getBySalRange(@PathVariable double min,  @PathVariable double max){
				
				
						return service.getBySalRange(min, max);
				
			}
			
			@GetMapping("/getallenames/{sal}")
			List<String>  getAllEnames(@PathVariable double sal){
				
				
				return  service.getAllEnames(sal);
				
				
			}
			
			@DeleteMapping("/deletebyename/{ename}")
			public String deleteByEname(@PathVariable String ename) {


				
				return service.deleteByEname(ename)+" record deleted";
			}
			
			
			
			@GetMapping("/getallsalarylt/{salary}")
			public List<Employee>  getAllSalaryLT(@PathVariable double salary){
				
				
				return service.getAllSalaryLT(salary);
				
				
			}

			
			
			
			
			
			
			
			
			

}
