package com.upgrad.springrest.restcontroller;

import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
public class RestControllerDemo {

	@GetMapping("/get")
	public String getResource() {

		return "This is get()  response";

	}

	@PostMapping("/post")
	public String postResource() {

		return "This is post() response";

	}

	@PutMapping("/put")
	public String putResource() {

		return "This is put() response";

	}

	@DeleteMapping("/delete")
	public String deleteResource() {

		return "This is delete() response";
	}

}
