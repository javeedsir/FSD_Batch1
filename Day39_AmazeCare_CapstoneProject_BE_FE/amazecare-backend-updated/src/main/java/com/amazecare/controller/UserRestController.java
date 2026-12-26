package com.amazecare.controller;

import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.web.bind.annotation.*;

import com.amazecare.entity.UserInfo;
import jakarta.validation.Valid;
import com.amazecare.repository.UserInfoRepository;
import com.amazecare.service.JwtService;
import com.amazecare.service.UserService;

import lombok.extern.slf4j.Slf4j;

@Slf4j
@RestController
@RequestMapping("/users")
public class UserRestController {

    @Autowired
    private UserService service;

    @Autowired
    private JwtService jwtService;

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private UserInfoRepository userInfoRepository;

    // Public registration - always creates a PATIENT
    @PostMapping("/registration/new")
    public String addNewUser(@Valid @RequestBody RegisterRequest request) {
        log.info("Incoming public registration request for username '{}'", request.getName());
        UserInfo userInfo = new UserInfo();
        userInfo.setName(request.getName().trim());
        userInfo.setEmail(request.getEmail().trim().toLowerCase());
        userInfo.setPassword(request.getPassword());
        userInfo.setRoles("ROLE_PATIENT");  // force patient role regardless of what's sent
        return service.addUser(userInfo);
    }

    // Admin-only - creates a user with any role (DOCTOR / ADMIN). Protected in SecurityConfig.
    @PostMapping("/admin/add-user")
    public String addUserByAdmin(@Valid @RequestBody RegisterRequest request) {
        log.info("Incoming admin-created account request for username '{}'", request.getName());
        UserInfo userInfo = new UserInfo();
        userInfo.setName(request.getName().trim());
        userInfo.setEmail(request.getEmail().trim().toLowerCase());
        userInfo.setPassword(request.getPassword());
        userInfo.setRoles(request.getRoles() != null ? request.getRoles() : "ROLE_PATIENT");
        return service.addUserByAdmin(userInfo);
    }

    // Change password - any authenticated user changes their own password
    @PutMapping("/change-password")
    public ResponseEntity<String> changePassword(@RequestBody ChangePasswordRequest request) {
        log.info("Incoming change-password request for username '{}'", request.getUsername());
        String result = service.changePassword(
                request.getUsername(), request.getOldPassword(), request.getNewPassword());
        if (result.equals("Old password is incorrect")) {
            return ResponseEntity.badRequest().body(result);
        }
        return ResponseEntity.ok(result);
    }

    // Step 1 of "Forgot Password" - public, no login needed. Always returns a generic
    // success message (see UserService.forgotPassword for why) so this can't be used
    // to check which emails are registered.
    @PostMapping("/forgot-password")
    public ResponseEntity<String> forgotPassword(@RequestBody ForgotPasswordRequest request) {
        log.info("Incoming forgot-password request for email '{}'", request.getEmail());
        return ResponseEntity.ok(service.forgotPassword(request.getEmail()));
    }

    // Step 2 - the user clicks the emailed link (containing the token) and submits a new password.
    @PostMapping("/reset-password")
    public ResponseEntity<String> resetPassword(@RequestBody ResetPasswordRequest request) {
        log.info("Incoming reset-password request");
        try {
            return ResponseEntity.ok(service.resetPassword(request.getToken(), request.getNewPassword()));
        } catch (RuntimeException ex) {
            return ResponseEntity.badRequest().body(ex.getMessage());
        }
    }

    @PostMapping("/login/authenticate")
    public ResponseEntity<?> authenticateAndGetToken(@RequestBody AuthRequest authRequest) {
        log.info("Login attempt for username '{}'", authRequest.getUsername());

        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(authRequest.getUsername(), authRequest.getPassword()));

        if (authentication.isAuthenticated()) {
            String token = jwtService.generateToken(authRequest.getUsername());

            UserInfo user = userInfoRepository.findByName(authRequest.getUsername())
                    .orElseThrow(() -> new UsernameNotFoundException("User not found"));

            log.info("Login successful for username '{}' with role '{}'", authRequest.getUsername(), user.getRoles());

            return ResponseEntity.ok(Map.of(
                    "token", token,
                    "role", user.getRoles(),
                    "email", user.getEmail(),
                    "passwordChangeRequired", user.isPasswordChangeRequired()
            ));
        } else {
            log.warn("Login failed for username '{}'", authRequest.getUsername());
            throw new UsernameNotFoundException("Invalid user request!");
        }
    }
}
