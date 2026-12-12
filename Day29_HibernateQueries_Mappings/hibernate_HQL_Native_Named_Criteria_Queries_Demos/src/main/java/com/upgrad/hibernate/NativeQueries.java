package com.upgrad.hibernate;

import java.util.List;

import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.query.NativeQuery;

import com.upgrad.hibernate.entity.Employee;

public class NativeQueries {

	public static void main(String[] args) {

		SessionFactory factory = HibernateUtil.getSessionFactory();

		Session session = factory.openSession();

		// SQL query or Native query
		String selectQuery = "select * from  emp_table  where salary > ?1";

		NativeQuery<Employee> query = session.createNativeQuery(selectQuery, Employee.class);

		query.setParameter(1, 30000);

		List<Employee> list = query.getResultList();

		list.forEach(System.out::println);

	}

}
