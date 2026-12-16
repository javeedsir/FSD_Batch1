package com.upgrad.lombok.entity;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.ToString;

/*
@Setter
@Getter
@ToString*/

@NoArgsConstructor
@AllArgsConstructor
@Data
public class Employee {
	
		private  int eid;
		private String ename;
		private double salary;
	
	

}
