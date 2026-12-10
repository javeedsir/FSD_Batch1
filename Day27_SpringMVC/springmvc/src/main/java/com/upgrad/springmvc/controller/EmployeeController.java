package com.upgrad.springmvc.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;

import com.upgrad.springmvc.entity.Employee;
import com.upgrad.springmvc.service.IEmployeeService;

import jakarta.servlet.http.HttpSession;

@Controller
@RequestMapping("/mvc")
public class EmployeeController {
	
			@Autowired
			IEmployeeService service;
	
			@RequestMapping(value="/add" , method= RequestMethod.POST)
			@ResponseBody
			public String   addEmp(@ModelAttribute  Employee emp) {
				
					int count =	service.addEmp(emp);
					
					return  count + "Record inserted Successfully";
				
			}
			
			
			
			@RequestMapping("/getall")
			public String  getAllEmployees(HttpSession session) {
				
				
				List<Employee>  list =		service.getAllEmployees();
				
				
				session.setAttribute("emplist", list);
				
				
				return "success";  //    /views/success.jsp
				
			}
	
	

}
