package com.hexaware.simplyfly.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.hexaware.simplyfly.dto.request.UserProfileRequest;
import com.hexaware.simplyfly.exception.ResourceNotFoundException;
import com.hexaware.simplyfly.model.User;
import com.hexaware.simplyfly.repository.UserRepository;

import java.util.List;

@Service
public class UserService {

    @Autowired
    private UserRepository repo;

    @Autowired
    private PasswordEncoder passwordEncoder; 
    
    public List<User> getAll() {
        return repo.findAll();
    }

    public User getById(int id) {
        return repo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
    }

    public User add(User user) {
        user.setPassword(passwordEncoder.encode(user.getPassword())); //Hash before saving
        return repo.save(user);
    }

    public User update(User user) {
        if (!repo.existsById(user.getUserId()))
            throw new ResourceNotFoundException("User not found");
        user.setPassword(passwordEncoder.encode(user.getPassword())); // Hash on update too
        return repo.save(user);
    }

    public String delete(int id) {
        repo.deleteById(id);
        return "User Deleted Successfully";
    }
    

    public User getByUsername(String username) {
        return repo.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with username: " + username));
    }

    // ✅ ADD THIS METHOD - Update profile
    public User updateProfile(String username, UserProfileRequest request) {
        User user = getByUsername(username);

        if (request.getName() != null)
            user.setName(request.getName());

        if (request.getEmail() != null)
            user.setEmail(request.getEmail());

        if (request.getPhoneNumber() != null)
            user.setPhoneNumber(request.getPhoneNumber());

        if (request.getAddress() != null)
            user.setAddress(request.getAddress());

        if (request.getDateOfBirth() != null)
            user.setDateOfBirth(request.getDateOfBirth());

        return repo.save(user);
    }
}
