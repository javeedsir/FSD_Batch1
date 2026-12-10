package com.upgrad.springmvc.repository;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;

import com.upgrad.springmvc.entity.Employee;

@Repository
public class EmployeeRepoImp implements IEmployeeRepo {

	Connection conn = DBUtil.getDBConnection();

	@Override
	public int addEmp(Employee emp) {

		System.out.println(conn);

		int count = 0;

		String insertQuery = "insert into emp_table values(?,?,?)";

		try {
			PreparedStatement pstmt = conn.prepareStatement(insertQuery);

			pstmt.setInt(1, emp.getEid());
			pstmt.setString(2, emp.getEname());
			pstmt.setDouble(3, emp.getSalary());

			count = pstmt.executeUpdate();

		} catch (SQLException e) {
			// TODO Auto-generated catch block
			e.printStackTrace();
		}

		return count;
	}

	@Override
	public List<Employee> getAllEmployees() {

		List<Employee> list = new ArrayList<Employee>();

		String selectAll = "select * from Emp_table";

		try {

			PreparedStatement pstmt = conn.prepareStatement(selectAll);

			ResultSet rs = pstmt.executeQuery();

			while (rs.next()) {

				int eid = rs.getInt("eid");
				String ename = rs.getString("empname");
				double salary = rs.getDouble("salary");

				Employee emp = new Employee(eid, ename, salary);

				list.add(emp);

			}

		} catch (SQLException e) {
			// TODO Auto-generated catch block
			e.printStackTrace();
		}

		return list;
	}

}
