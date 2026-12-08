package com.upgrad.spring.layers;

import org.springframework.context.ApplicationContext;
import org.springframework.context.annotation.AnnotationConfigApplicationContext;

import com.upgrad.spring.layers.beans.Course;
import com.upgrad.spring.layers.beans.Student;
import com.upgrad.spring.layers.service.IStudentService;
import com.upgrad.spring.layers.service.StudentServiceImp;




public class App 
{
    public static void main( String[] args )
    {
    	
    	
    	
    	
    	ApplicationContext context =  new AnnotationConfigApplicationContext(SpringConfig.class);
    	
    		Student  s1 = 	context.getBean(Student.class);
    		
    		System.out.println(s1);
    		
    		s1.setSid(111);  s1.setSname("Tom"); s1.setFee(4000);
    		
    		
    			System.out.println(s1.getCourse());
    			
    			System.out.println(s1.getSid() + " "+s1.getSname()+" "+s1.getFee());
    			
    			
    			
    	Course  course =		context.getBean(Course.class);
    	
    	System.out.println(course);
    			
    	
    	
    	
    			IStudentService service=	context.getBean(StudentServiceImp.class);
    	
    				service.getStudentDetails();
    	
    	
    	
    	
    			
    	
    	
    }
}
