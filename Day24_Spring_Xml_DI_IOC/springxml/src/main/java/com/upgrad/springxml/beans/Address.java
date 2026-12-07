package com.upgrad.springxml.beans;

public class Address {  // POJO or BEANs
	
	private  String city;
	
	public Address() {
		
		
	}

	public Address(String city) {
		super();
		this.city = city;
		
		System.out.println("Address class parameter constructor called..");
	}

	public String getCity() {
		return city;
	}

	public void setCity(String city) {
		this.city = city;
	}
	
	

}
