package com.upgrad.hibernate;

import java.util.List;

import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Projection;
import org.hibernate.criterion.Projections;
import org.hibernate.criterion.Restrictions;

import com.upgrad.hibernate.entity.Employee;

public class CriteriaQueries {

	public static void main(String[] args) {


		SessionFactory sessionFactory = HibernateUtil.getSessionFactory();

		Session session = sessionFactory.openSession();
		
		
			Criteria  cr =	session.createCriteria(Employee.class);
			
				List<Employee> list =	cr.list();
				
				list.forEach(System.out::println);
		
				cr.add(Restrictions.between("salary", 50000.0, 99000.0));
				
				cr.list().forEach(System.out::println);
				
				
				cr.add(Restrictions.gt("salary", 45000.0));
				cr.addOrder(Order.asc("ename"));
				
				cr.list().forEach(System.out::println);
				
				
				Criteria cr2 = session.createCriteria(Employee.class);
				
				
				cr2.setProjection(Projections.rowCount());
				
				System.out.println(cr2.list());
				
				
				cr2.setProjection(Projections.min("salary"));
				
				System.out.println(cr2.list());
				
				
				

				cr2.setProjection(Projections.max("salary"));
				
				System.out.println(cr2.list());
				
				

				cr2.setProjection(Projections.avg("salary"));
				
				System.out.println(cr2.list());
				
				
				
		
	}

}
