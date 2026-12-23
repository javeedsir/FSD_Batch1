package com.hexaware.simplyfly.dto.request;

import lombok.Data;

@Data
public class RegisterRequest {

    private String name;
    private String username;
    private String password;
    private String email;
    private String phoneNumber;
    private String address;
    private String dateOfBirth;
    private String role;
}
