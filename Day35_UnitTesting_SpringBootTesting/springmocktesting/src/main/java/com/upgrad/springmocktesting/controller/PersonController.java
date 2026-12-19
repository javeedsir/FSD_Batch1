package com.upgrad.springmocktesting.controller;


import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.upgrad.springmocktesting.entity.Person;
import com.upgrad.springmocktesting.service.PersonService;

@RestController
public class PersonController {
    //Constructor Based Injection No need of using @Autowired
    private final PersonService personService;
    public PersonController(PersonService personService){
        this.personService=personService;
    }

    @GetMapping("/persons")
    public ResponseEntity<List<Person>> getAllPersons() {
        return ResponseEntity.ok(personService.getAllPerson());

    }
    
    
    @PostMapping("/insert")
    public  Person   insertPerson(@RequestBody Person person) {
    	
    	
    		return personService.insertPerson(person);
    	
    	
    }
    
    
    
    
    
    
    
    
    
    
}