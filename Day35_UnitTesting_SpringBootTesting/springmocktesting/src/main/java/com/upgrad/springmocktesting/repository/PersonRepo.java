package com.upgrad.springmocktesting.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.upgrad.springmocktesting.entity.Person;

//Interface Extends JpaRepository
public interface PersonRepo extends JpaRepository<Person, Integer> {
 //Spring data jpa  will automatically provide implementation for it when using existsBy{fieldName}
 boolean existsById(Integer id);
}