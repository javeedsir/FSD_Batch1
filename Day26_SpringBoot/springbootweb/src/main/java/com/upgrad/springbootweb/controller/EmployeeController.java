package com.upgrad.springbootweb.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.RequestMapping;

import com.upgrad.springbootweb.beans.Employee;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpSession;

@Controller
@RequestMapping("/employees")
public class EmployeeController {

	/*
	 * @Autowired Employee emp;
	 */

	/*
	 * @RequestMapping("/add")
	 * 
	 * @ResponseBody public String addEmp(HttpServletRequest request,
	 * HttpServletResponse response) {
	 * 
	 * int eid = Integer.parseInt(request.getParameter("eid"));
	 * 
	 * String ename = request.getParameter("ename");
	 * 
	 * double salary = Double.parseDouble(request.getParameter("salary"));
	 * 
	 * emp.setEid(eid); emp.setEname(ename); emp.setSalary(salary);
	 * 
	 * // service.add(emp); ---> dao.add(emp); --> jdbc code insert query
	 * 
	 * return emp.toString();
	 * 
	 * }
	 */
	
	
	
	
	@RequestMapping("/add")
	public  String    insertEmp( @ModelAttribute  Employee emp , HttpServletRequest request ,  HttpSession session) {
		
		
					session.setAttribute("emp", emp);
		
		
							return "success";
					
		
	}
	
	
	
	
	
	
	

}
