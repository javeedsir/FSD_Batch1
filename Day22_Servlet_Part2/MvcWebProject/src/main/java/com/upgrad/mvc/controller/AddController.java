package com.upgrad.mvc.controller;

import java.io.IOException;
import java.io.PrintWriter;

import com.upgrad.mvc.pojo.Employee;
import com.upgrad.mvc.service.EmployeeServiceImp;
import com.upgrad.mvc.service.IEmployeeService;
import com.upgrad.mvc.service.IEmployeeService;

import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

/**
 * Servlet implementation class AddController
 */
@WebServlet("/AddController")
public class AddController extends HttpServlet {
	private static final long serialVersionUID = 1L;
       
   
		IEmployeeService  service = new EmployeeServiceImp();
	
	
    public AddController() {
        super();
        // TODO Auto-generated constructor stub
    }

	/**
	 * @see HttpServlet#doGet(HttpServletRequest request, HttpServletResponse response)
	 */
	protected void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
		
		PrintWriter  out  =response.getWriter();
		
			out.print("Welcome to AddController <br>");
		
			int eid = Integer.parseInt(request.getParameter("eid"));
			String ename =  request.getParameter("ename");
			double salary = Double.parseDouble(request.getParameter("salary"));
		
				Employee emp = new Employee(eid, ename, salary);
				
					int count =	service.addEmployee(emp);
					
					
					out.print(count+ "record inserted sucessfully");
					
		
		
	}

	/**
	 * @see HttpServlet#doPost(HttpServletRequest request, HttpServletResponse response)
	 */
	protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
		// TODO Auto-generated method stub
		doGet(request, response);
	}

}
