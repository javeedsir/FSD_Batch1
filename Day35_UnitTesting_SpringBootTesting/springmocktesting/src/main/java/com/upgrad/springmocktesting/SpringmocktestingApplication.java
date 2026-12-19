package com.upgrad.springmocktesting;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.web.client.RestTemplate;

@SpringBootApplication
public class SpringmocktestingApplication {

	public static void main(String[] args) {
		SpringApplication.run(SpringmocktestingApplication.class, args);
	}

	
		@Bean
		public RestTemplate  getRestTemplate() {
			
			
			
			return  new RestTemplate();
			
		}
	
	
	
}
