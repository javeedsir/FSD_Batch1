package com.hexaware.simplyfly.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import com.hexaware.simplyfly.config.JwtService;
import com.hexaware.simplyfly.dto.request.LoginRequest;
import com.hexaware.simplyfly.dto.request.RegisterRequest;
import com.hexaware.simplyfly.model.Role;
import com.hexaware.simplyfly.model.User;
import com.hexaware.simplyfly.repository.UserRepository;

import java.util.Map;

@RestController
@CrossOrigin(origins = "http://localhost:3000")
@RequestMapping("/auth")
public class AuthController {

   @Autowired
   private UserRepository repo;

   @Autowired
   private JwtService jwtService;

   @Autowired
   private PasswordEncoder passwordEncoder;

   @PostMapping("/register")
   public ResponseEntity<User> register(@RequestBody RegisterRequest request) {
	   if (repo.existsByUsername(request.getUsername())) {
		    return ResponseEntity
		            .status(HttpStatus.CONFLICT)
		            .build();
		}

       User user = new User();
       user.setName(request.getName());
       user.setUsername(request.getUsername());
       user.setEmail(request.getEmail());
       user.setPhoneNumber(request.getPhoneNumber());
       user.setAddress(request.getAddress());
       user.setDateOfBirth(request.getDateOfBirth());
       user.setPassword(passwordEncoder.encode(request.getPassword()));
       user.setRole(Role.USER);

       return new ResponseEntity<>(repo.save(user), HttpStatus.CREATED);
   }
   @PostMapping("/register/admin")
   public ResponseEntity<User> registerAdmin(@RequestBody RegisterRequest request) {
	   System.out.println("Received Username: " + request.getUsername());

	    if (repo.existsByUsername(request.getUsername())) {
	        System.out.println("Duplicate Username");
	        return ResponseEntity.status(HttpStatus.CONFLICT).build();
	    }

       
       User user = new User();
       user.setName(request.getName());
       user.setUsername(request.getUsername());
       user.setEmail(request.getEmail());
       user.setPhoneNumber(request.getPhoneNumber());
       user.setAddress(request.getAddress());
       user.setDateOfBirth(request.getDateOfBirth());
       user.setPassword(passwordEncoder.encode(request.getPassword()));
       user.setRole(Role.ADMIN);  // Force ADMIN role
       
       return new ResponseEntity<>(repo.save(user), HttpStatus.CREATED);
   }
   // LOGIN
   @PostMapping("/login")
   public ResponseEntity<?> login(@RequestBody LoginRequest request) {

       User dbUser = repo.findByUsername(request.getUsername())
               .orElseThrow(() -> new RuntimeException("Invalid Username"));

       if (!passwordEncoder.matches(request.getPassword(), dbUser.getPassword())) {
           throw new RuntimeException("Invalid Password");
       }

       String token = jwtService.generateToken(
    		    dbUser.getUsername(),
    		    dbUser.getRole().name()
    		);

       return ResponseEntity.ok(Map.of(
               "token", token,
               "username", dbUser.getUsername(),
               "role", dbUser.getRole()
       ));
   }
}
