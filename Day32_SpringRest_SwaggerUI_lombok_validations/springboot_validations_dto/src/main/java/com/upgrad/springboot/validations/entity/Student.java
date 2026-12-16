package com.upgrad.springboot.validations.entity;

import java.time.LocalDate;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;


@NoArgsConstructor
@AllArgsConstructor
@Data

@Entity
@Table(name="student_table")
public class Student {   // Entity class connected to the student_table in DB
	
	
	@Id
	@GeneratedValue(strategy = GenerationType.AUTO)
	private int sid;
	private String  sname;
	private  double fee;
	private String password;
	private int age;
	private String  email;
	private String location;
	private LocalDate  dob;
	private  LocalDate  examDate;
	
}
