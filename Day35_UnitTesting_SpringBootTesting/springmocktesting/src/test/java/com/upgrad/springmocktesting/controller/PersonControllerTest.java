package com.upgrad.springmocktesting.controller;

import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.List;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.ResponseEntity;
import org.springframework.web.client.RestTemplate;

import com.upgrad.springmocktesting.entity.Person;

import lombok.extern.slf4j.Slf4j;

@SpringBootTest
@Slf4j
class PersonControllerTest {

	@Autowired
	RestTemplate restTemplate;

	@Test
	void testGetAllPersons() {

		/*
		 * List list = restTemplate.getForObject("http://localhost:8080/persons",
		 * List.class);
		 * 
		 * assertNotNull(list);
		 * 
		 * assertEquals(4, list.size());
		 */
		
		
		ResponseEntity<List>  response =  		restTemplate.getForEntity("http://localhost:8080/persons", List.class);

		
			log.info(response.getBody().toString());
			
			log.info(response.toString());
			
			log.info(response.getHeaders().toString());
			
			
			assertNotNull(response);
			
		
		
	}

	@Test
	void testInsertPerson() {

		Person newPerson = new Person(null, "King", "Noida");

		Person person = restTemplate.postForObject("http://localhost:8080/insert", newPerson, Person.class);

		assertTrue(person.getPersonId() > 0);

	}

}
