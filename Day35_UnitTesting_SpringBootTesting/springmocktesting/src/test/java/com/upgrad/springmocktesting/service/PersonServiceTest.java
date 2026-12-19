package com.upgrad.springmocktesting.service;


import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.Mockito.verify;

import java.util.List;

//USing BDD Mockito 
import static org.mockito.BDDMockito.verify;
import static org.mockito.BDDMockito.given;
import static org.assertj.core.api.Assertions.assertThat;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import com.upgrad.springmocktesting.entity.Person;
import com.upgrad.springmocktesting.repository.PersonRepo;

@ExtendWith(MockitoExtension.class)
class PersonServiceTest {
    @Mock
  private PersonRepo personRepo;
  //When using Mockito Use @InjectMocks to inject Mocked beans to following class
    @InjectMocks
  private PersonService personService;
@Test
void getAllPerson() {
    Person person1 = new Person(1, "Rahul Sharma", "Delhi");
    Person person2 = new Person(2, "Anita Singh", "Mumbai");
    given(personRepo.findAll()).willReturn(List.of(person1, person2));
    List<Person> personList = personService.getAllPerson();
    assertThat(personList).isNotNull();
    assertThat(personList.size()).isEqualTo(2);
    verify(personRepo).findAll(); // Optional but recommended
}
}