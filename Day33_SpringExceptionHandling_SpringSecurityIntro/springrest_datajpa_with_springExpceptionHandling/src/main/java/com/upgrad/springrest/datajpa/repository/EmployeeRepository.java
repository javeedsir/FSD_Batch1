package com.upgrad.springrest.datajpa.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.NativeQuery;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.upgrad.springrest.datajpa.entity.Employee;

@Repository
public interface EmployeeRepository   extends JpaRepository<Employee, Integer> {

	
			public   Employee  findByEname(String ename); // select * from Employee where ename =?;
	
			public  List<Employee>  findBySalaryGreaterThan(double salary); // select * from Employee where  salary > ?;
			
			
			@Query("select e from Employee e where  e.salary Between ?1 and ?2")// JPQL QUERY			
			List<Employee>  getBySalRange(double min, double max);
			
			
			
			//@Query(value="select ename from Employee where salary > :sal" , nativeQuery = true)
			
			@NativeQuery("select ename from Employee where salary > :sal")
			List<String>  getAllEnames(@Param("sal")  Double sal);
			
			
			
			@Modifying
			@Query("delete from Employee e where e.ename =?1")
			int  deleteByEname(String ename);

			
			
			public List<Employee>  getAllSalaryLT(double salary);//Named Query
			
			
			
}
