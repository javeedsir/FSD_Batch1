package com.upgrad.springmocktesting.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.upgrad.springmocktesting.entity.Person;
import com.upgrad.springmocktesting.repository.PersonRepo;
@Service
public class PersonService {
    //No need to use @Autowired when using Constructor Injection Dependencies are final

    private final PersonRepo repo;
    public PersonService(PersonRepo repo)
    {
        // this keyword refers to current instance
        this.repo = repo;
    }

    public List<Person> getAllPerson()
    {
        return repo.findAll();
    }
    
    
    public Person  insertPerson(Person person) {
    	
    	
    	return repo.save(person);
    	
    }
    
}