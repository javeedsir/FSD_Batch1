package com.upgrad.springxml;

import org.springframework.context.ApplicationContext;
import org.springframework.context.support.ClassPathXmlApplicationContext;

import com.upgrad.springxml.beans.Address;
import com.upgrad.springxml.beans.Employee;

/**
 * Hello world!
 *
 */
public class App 
{
    public static void main( String[] args )
    {
        System.out.println( "Hello World!" );
        
        
        	ApplicationContext   context =	new  ClassPathXmlApplicationContext("applicationContext.xml");
        
     
        	Employee emp =		context.getBean("emp", Employee.class);
        	
        	System.out.println(emp);
        	
        	System.out.println(emp.getEid()  + " "+ emp.getEname() +" "+emp.getSalary());
        	
        	System.out.println(emp.getAddress());
        	
        	
        		Address a1 = (Address)		context.getBean("a1");
        		
        		
        		System.out.println(a1);
        		
        		System.out.println(a1.getCity());
        	
        	
    }
}
