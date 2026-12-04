package com.upgrad.mvc.dao;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.SQLException;
import java.util.List;

import com.upgrad.mvc.pojo.Employee;

public class EmployeeDaoImp implements IEmployeeDAO {

	@Override
	public int addEmployee(Employee emp) {
		// insert operation

		int count = 0;
		
		try {
		Connection conn =	DBUtil.getDBConnection();
		
		  String insertQuery = "insert into emp_table values(?,?,?)"; // ? positional parameter
		  
		  PreparedStatement pstmt = conn.prepareStatement(insertQuery);
		  
		  pstmt.setInt(1, emp.getEid()); 
		  pstmt.setString(2, emp.getEname());
		  pstmt.setDouble(3, emp.getSalary());
		  
		  count = pstmt.executeUpdate();
		  
		}
		catch (SQLException e) {

			e.printStackTrace();
		
		}
		
		return count;
		
	}

	@Override
	public List<Employee> getAllEmployees() {
		// TODO Auto-generated method stub
		return null;
	}

}
