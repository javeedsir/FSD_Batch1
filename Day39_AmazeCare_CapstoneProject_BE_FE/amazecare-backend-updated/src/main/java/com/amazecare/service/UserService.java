package com.amazecare.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.amazecare.exception.DuplicateResourceException;
import com.amazecare.entity.UserInfo;
import com.amazecare.repository.UserInfoRepository;

import lombok.extern.slf4j.Slf4j;

import java.time.LocalDateTime;
import java.util.UUID;

@Slf4j
@Service
public class UserService {

    @Autowired
    private UserInfoRepository repository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private EmailService emailService;

    @Value("${app.frontend.url}")
    private String frontendUrl;

    // Public registration - always creates a PATIENT (secure: no one can self-register as admin/doctor)
    public String addUser(UserInfo userInfo) {
        log.info("Registration attempt for username '{}'", userInfo.getName());
        if (repository.findByName(userInfo.getName()).isPresent()) {
            log.warn("Registration failed - username '{}' already exists", userInfo.getName());
            return "Username already exists. Please choose a different name.";
        }
        userInfo.setPassword(passwordEncoder.encode(userInfo.getPassword()));
        userInfo.setRoles("ROLE_PATIENT");
        repository.save(userInfo);
        log.info("Patient account created for username '{}'", userInfo.getName());
        return "user added to system";
    }

    // Admin-only creation - keeps the role that was sent (used to create DOCTOR/ADMIN accounts)
    public String addUserByAdmin(UserInfo userInfo) {
        log.info("Admin creating account for username '{}' with role '{}'", userInfo.getName(), userInfo.getRoles());
        if (repository.findByName(userInfo.getName()).isPresent()) {
            log.warn("Admin account creation failed - username '{}' already exists", userInfo.getName());
            return "Username already exists. Please choose a different name.";
        }
        userInfo.setPassword(passwordEncoder.encode(userInfo.getPassword()));
        // Admin picked this password on the user's behalf, so force them to change it on first login.
        userInfo.setPasswordChangeRequired(true);
        repository.save(userInfo);
        log.info("Account created by admin for username '{}' with role '{}'", userInfo.getName(), userInfo.getRoles());
        return "User added by admin with role " + userInfo.getRoles();
    }

    // Used internally by other services (e.g. DoctorServiceImpl) that need to create
    // a login identity as part of a bigger "add doctor" operation.
    // Returns the saved UserInfo (with its generated id) instead of a plain message.
    public UserInfo createLoginForRole(String name, String email, String rawPassword, String role) {
        log.info("Creating login for '{}' with role '{}'", name, role);
        if (repository.findByName(name).isPresent()) {
            log.warn("Login creation failed - username '{}' already exists", name);
            throw new DuplicateResourceException("A user with this name already exists");
        }
        UserInfo userInfo = new UserInfo();
        userInfo.setName(name);
        userInfo.setEmail(email);
        userInfo.setPassword(passwordEncoder.encode(rawPassword));
        userInfo.setRoles(role);
        userInfo.setPasswordChangeRequired(true);
        UserInfo saved = repository.save(userInfo);
        log.info("Login created for '{}' (id={}) with role '{}'", name, saved.getId(), role);
        return saved;
    }

    // Change password - verifies the old password, then sets the new one
    public String changePassword(String username, String oldPassword, String newPassword) {
        log.info("Password change requested for username '{}'", username);
        UserInfo user = repository.findByName(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
        if (!passwordEncoder.matches(oldPassword, user.getPassword())) {
            log.warn("Password change failed for username '{}' - old password incorrect", username);
            return "Old password is incorrect";
        }
        user.setPassword(passwordEncoder.encode(newPassword));
        user.setPasswordChangeRequired(false);
        repository.save(user);
        log.info("Password changed successfully for username '{}'", username);
        return "Password changed successfully";
    }

    // Step 1 of "Forgot Password": generate a short-lived token and email a reset link.
    // Always returns the same generic message whether or not the email exists -
    // this stops someone from using this endpoint to check which emails are registered.
    public String forgotPassword(String email) {
        log.info("Forgot-password request for email '{}'", email);
        java.util.List<UserInfo> matches = repository.findByEmail(email);
        if (!matches.isEmpty()) {
            UserInfo user = matches.get(0);
            String token = UUID.randomUUID().toString();
            user.setResetToken(token);
            user.setResetTokenExpiry(LocalDateTime.now().plusMinutes(15));
            repository.save(user);
            String resetLink = frontendUrl + "/reset-password?token=" + token;
            emailService.sendPasswordResetEmail(email, resetLink);
            log.info("Reset link generated and emailed for '{}'", email);
        } else {
            log.warn("Forgot-password requested for unknown email '{}' - ignoring silently", email);
        }
        return "If that email is registered, a password reset link has been sent.";
    }

    // Step 2 of "Forgot Password": the user clicks the emailed link and submits a new password.
    public String resetPassword(String token, String newPassword) {
        log.info("Password reset attempt with token '{}'", token);
        UserInfo user = repository.findByResetToken(token)
                .orElseThrow(() -> new RuntimeException("Invalid or expired reset link"));

        if (user.getResetTokenExpiry() == null || user.getResetTokenExpiry().isBefore(LocalDateTime.now())) {
            log.warn("Reset token expired for username '{}'", user.getName());
            throw new RuntimeException("This reset link has expired. Please request a new one.");
        }

        user.setPassword(passwordEncoder.encode(newPassword));
        user.setPasswordChangeRequired(false);
        // One-time use - clear the token so this same link can't be replayed.
        user.setResetToken(null);
        user.setResetTokenExpiry(null);
        repository.save(user);

        log.info("Password reset successfully for username '{}'", user.getName());
        return "Password reset successfully. You can now log in with your new password.";
    }
}
