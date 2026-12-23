package com.hexaware.simplyfly.dto.request;

import lombok.Data;

@Data
public class UserProfileRequest {

    private String name;
    private String email;
    private String phoneNumber;
    private String address;
    private String dateOfBirth;
}