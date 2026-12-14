package com.upgrad.springrest_json.restcontroller;

import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.CopyOnWriteArrayList;

import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.upgrad.springrest_json.entity.Employee;

@RestController
@RequestMapping("/api/employees")
public class EmployeeRestController {
	
	
				List<Employee>  empList = new  CopyOnWriteArrayList<>();
	
			
				@PostMapping(value="/add" , consumes = "application/json")
				public  Employee   addEmp(@RequestBody  Employee emp) {
					
							// service.addEmp(emp);
					
					
						empList.add(emp);
					
					
					return emp ;
					
				}
				
				@GetMapping(value="/getall" , produces="application/json")
				public   List<Employee>  getAll(){
					
					return empList;
					
				}
				
				
				@PutMapping(value="/update/{eid}")
				public   Employee    updateEmp(@RequestBody  Employee emp , @PathVariable int eid) {
					
						int index =0;
						
						for(Employee e1: empList) {
							
							
							
							if(e1.getEid() == eid) {
								
								empList.add(index, e1);
								
							}
							
							index++;
						}
					
					return emp;
					
				}
			
				
				@DeleteMapping("/delete/{eid}")
			public    String  deleteEmp(@PathVariable int eid) {
				
					int index =0;
					
					for(Employee e1: empList) {
						
						
						
						if(e1.getEid() == eid) {
							
							
							empList.remove(index);
							
						}
						
						index++;
					}
				
				return "Record Deleted for eid : "+eid;
					
				
			}	
				
				
				
				
				
				
				
			
				
				
	

}
