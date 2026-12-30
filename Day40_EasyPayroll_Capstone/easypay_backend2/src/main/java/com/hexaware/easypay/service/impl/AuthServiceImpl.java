package com.hexaware.easypay.service.impl;

import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

import com.hexaware.easypay.dto.LoginRequest;
import com.hexaware.easypay.dto.LoginResponse;
import com.hexaware.easypay.security.CustomUserDetails;
import com.hexaware.easypay.security.JwtService;
import com.hexaware.easypay.service.AuthService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class AuthServiceImpl implements AuthService {

    private final AuthenticationManager authenticationManager;

    private final JwtService jwtService;

    @Override
    public LoginResponse login(LoginRequest request) {

        Authentication authentication =
                authenticationManager.authenticate(

                        new UsernamePasswordAuthenticationToken(

                                request.getUsername(),

                                request.getPassword()));

        CustomUserDetails user =
                (CustomUserDetails) authentication.getPrincipal();

        String token =
                jwtService.generateToken(
                        user.getUsername());

        return new LoginResponse(
                token,
                user.getUsername(),
                user.getAuthorities()
                        .iterator()
                        .next()
                        .getAuthority(),
                user.getUser().getEmployee().getEmployeeId()
        );
    }
}