package com.upgrad.spring.layers;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.ComponentScan;
import org.springframework.context.annotation.Configuration;

import com.upgrad.spring.layers.beans.Course;

@Configuration
@ComponentScan(basePackages = {"com.upgrad.spring.layers.*"})
public class SpringConfig {
	
	
			@Bean("c1")
			public Course getCourseObj() {
				
				
				return new Course();
				
			}
		
	
	

}
