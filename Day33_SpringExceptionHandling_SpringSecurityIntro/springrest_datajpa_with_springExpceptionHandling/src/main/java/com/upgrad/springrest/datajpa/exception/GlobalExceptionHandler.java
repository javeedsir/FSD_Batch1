package com.upgrad.springrest.datajpa.exception;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice
public class GlobalExceptionHandler {
	
	
			@ExceptionHandler(EmployeeNotFoundException.class)
			@ResponseStatus(reason="Employee Not Found ", code = HttpStatus.NOT_FOUND)
			public  void  handleExp() {
				
				
				
			}
		

}
