package com.upgrad.jdbc.crud;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.SQLException;

/**
 * Hello world!
 *
 */
public class App {
	public static void main(String[] args) {

		Connection conn = null;

		try {
			DriverManager.registerDriver(new com.mysql.cj.jdbc.Driver());

			conn = DriverManager.getConnection("jdbc:mysql://localhost:3306/mydb", "root", "admin");

			System.out.println(conn);

			// insert operation

			
			  String insertQuery = "insert into emp_table values(?,?,?)"; // ? positional parameter
			  
			  PreparedStatement pstmt = conn.prepareStatement(insertQuery);
			  
			  pstmt.setInt(1, 115); pstmt.setString(2, "Tarun"); pstmt.setDouble(3,77000.0);
			  
			  int count = pstmt.executeUpdate();
			  
			  System.out.println(count +" record inserted");
			  
			 

			// update operation

			/*
			 * String updateQuery =
			 * "update  emp_table  set  empname=? , salary = ?  where eid = ?";
			 * 
			 * 
			 * PreparedStatement pstmt = conn.prepareStatement(updateQuery);
			 * 
			 * pstmt.setString(1, "Tarun Kapoor"); pstmt.setDouble(2, 85000.0);
			 * pstmt.setInt(3, 115);
			 *
			 * 
			 * int count = pstmt.executeUpdate();
			 * 
			 * 
			 * System.out.println(count +" record updated");
			 **/

			// Delete Operation

			/*
			 * String deleteQuery = "delete from emp_table  where eid = ?";
			 * 
			 * PreparedStatement pstmt = conn.prepareStatement(deleteQuery);
			 * 
			 * pstmt.setInt(1, 115);
			 * 
			 * int count = pstmt.executeUpdate();
			 * 
			 * System.out.println(count + " record deleted");
			 */
		} catch (SQLException e) {
			// TODO Auto-generated catch block
			e.printStackTrace();
		}

	}
}
