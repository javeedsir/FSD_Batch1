package com.upgrad.hibernate;

import java.util.List;

import org.hibernate.Query;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;

import com.upgrad.hibernate.entity.Employee;

public class CreateQuery {

	public static void main(String[] args) {

		SessionFactory sessionFactory = HibernateUtil.getSessionFactory();

		Session session = sessionFactory.openSession();

		// HQL

		String selectQuery = "select   e  from Employee e";

		Query<Employee> query = session.createQuery(selectQuery);

		List<Employee> empList = query.getResultList();

		empList.forEach((emp) -> {
			System.out.println(emp);
		});

		// HQL
		String selectOne = "select  e   from  Employee e  where e.eid = ?1  and e.ename = :name and e.salary = :sal";

		Query<Employee> query2 = session.createQuery(selectOne);

		query2.setParameter(1, 101);
		query2.setParameter("name", "Vedanth");
		query2.setParameter("sal", 35000.0);

		Employee emp = query2.getSingleResult();

		System.out.println(emp);

		Transaction tr = session.beginTransaction();

		String deleteQuery = "delete from Employee e where e.eid = ?1";

		Query query3 = session.createQuery(deleteQuery); // HQL

		query3.setParameter(1, 123);

		int count = query3.executeUpdate();

		tr.commit();

		System.out.println(count + "  record deleted");

	}

}
