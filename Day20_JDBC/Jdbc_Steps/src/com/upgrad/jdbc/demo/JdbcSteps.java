package com.upgrad.jdbc.demo;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;

public class JdbcSteps {

	public static void main(String[] args) {

		Connection conn = null;

		try {

			// step1
			DriverManager.registerDriver(new com.mysql.cj.jdbc.Driver());

			// step2
			conn = DriverManager.getConnection("jdbc:mysql://localhost:3306/mydb", "root", "admin");

			System.out.println(conn);

			// step3

			Statement stmt = conn.createStatement();

			String selectQuery = "select * from emp_table";

			//step4
			ResultSet rs = stmt.executeQuery(selectQuery);
			
			
				while(rs.next()) {
					
						
				int eid =	rs.getInt("eid");
				String empname =  rs.getString("empname");
				double salary =  rs.getDouble("salary");
				
				System.out.println(eid +" "+empname +" "+ salary);
					
				}
			
			
			

		} catch (SQLException e) {

			e.printStackTrace();
		}
		
		
		finally {
			
			
			try {
				conn.close();
			} catch (SQLException e) {
				// TODO Auto-generated catch block
				e.printStackTrace();
			}
			
		}
		

	}

}
