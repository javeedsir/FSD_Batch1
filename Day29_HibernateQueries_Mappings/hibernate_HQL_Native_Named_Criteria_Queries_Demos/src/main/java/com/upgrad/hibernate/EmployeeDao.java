package com.upgrad.hibernate;

import java.util.List;

import org.hibernate.Query;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;

import com.upgrad.hibernate.entity.Employee;

public class EmployeeDao {
	
	
	public List<Employee>  getAllEmployees(){
		
			
		SessionFactory sessionFactory = HibernateUtil.getSessionFactory();

		Session session = sessionFactory.openSession();
		
		
			Query<Employee> query =			session.createNamedQuery("getAllEmployees");
			
						query.setParameter(1, 35000.0);
						
				List<Employee>  list =		query.getResultList();
				
				return list;
		
		
	}
	
	
	public  int   updateEmployee() {
		
		

		SessionFactory sessionFactory = HibernateUtil.getSessionFactory();

		Session session = sessionFactory.openSession();
		
		
		Transaction tr =				session.beginTransaction();
		
		Query<Employee>  query =			session.createNamedQuery("updateEmployee");
		
		
					query.setParameter(1, 78000.0);
					query.setParameter(2, 101);
					
					
			int count =		query.executeUpdate();
		
			
				tr.commit();
			
			return count;
			
			
		
	}
	

}
