package com.upgrad.hibernate;

import java.io.Serializable;

import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;

import com.upgrad.hibernate.entity.Employee;

/**
 * Hello world!
 *
 */
public class App {
	public static void main(String[] args) {
		System.out.println("Hello World!");

		SessionFactory sessionFactory = HibernateUtil.getSessionFactory();

		Session session = sessionFactory.openSession();

		System.out.println(session);

		// Employee emp = new Employee(101, "King", 80000);

		Employee emp = session.get(Employee.class, 101);

		System.out.println(emp);

		/*// update
		 * emp.setEname("King Khan"); emp.setSalary(990000);
		 */

		Transaction tr = session.beginTransaction(); // DML operations transaction is mandatory

		//Serializable ser = session.save(emp);  // insert or update
		
		//System.out.println(ser + " record effected..");

		session.delete(emp);
		
			System.out.println("record deleted...");

		
		tr.commit();

	}
}
