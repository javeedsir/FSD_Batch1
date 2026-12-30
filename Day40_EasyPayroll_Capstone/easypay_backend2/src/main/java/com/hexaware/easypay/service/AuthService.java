package com.hexaware.easypay.service;

import com.hexaware.easypay.dto.LoginRequest;
import com.hexaware.easypay.dto.LoginResponse;

public interface AuthService {

    LoginResponse login(LoginRequest request);

}