package com.amazecare.service;

import com.amazecare.entity.UserInfo;
import com.amazecare.repository.UserInfoRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.test.util.ReflectionTestUtils;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class UserServiceTest {

    @Mock UserInfoRepository repository;
    @Mock PasswordEncoder passwordEncoder;
    @Mock EmailService emailService;

    @InjectMocks
    UserService service;

    private UserInfo sampleUser() {
        UserInfo user = new UserInfo();
        user.setId(1);
        user.setName("Abbas S");
        user.setEmail("abbas@gmail.com");
        user.setPassword("$2a$10$hashedPassword");
        user.setRoles("ROLE_PATIENT");
        user.setPasswordChangeRequired(false);
        return user;
    }

    @Test
    void addUser_savesNewPatient() {
        UserInfo newUser = new UserInfo();
        newUser.setName("Abbas S");
        newUser.setEmail("abbas@gmail.com");
        newUser.setPassword("plainPassword");
        newUser.setRoles("ROLE_PATIENT");

        when(repository.findByName("Abbas S")).thenReturn(Optional.empty());
        when(passwordEncoder.encode("plainPassword")).thenReturn("$2a$10$hashedPassword");
        when(repository.save(any(UserInfo.class))).thenReturn(newUser);

        String result = service.addUser(newUser);

        assertNotNull(result);
        verify(passwordEncoder).encode("plainPassword");
        verify(repository).save(any(UserInfo.class));
    }

    @Test
    void changePassword_correctOldPassword_updates() {
        UserInfo user = sampleUser();
        user.setPasswordChangeRequired(true);
        when(repository.findByName("Abbas S")).thenReturn(Optional.of(user));
        when(passwordEncoder.matches("oldPass", user.getPassword())).thenReturn(true);
        when(passwordEncoder.encode("newPass123")).thenReturn("$2a$10$newHashed");

        String result = service.changePassword("Abbas S", "oldPass", "newPass123");

        assertTrue(result.contains("successfully"));
        assertFalse(user.isPasswordChangeRequired());
        verify(repository).save(user);
    }

    @Test
    void changePassword_wrongOldPassword_returnsError() {
        UserInfo user = sampleUser();
        when(repository.findByName("Abbas S")).thenReturn(Optional.of(user));
        when(passwordEncoder.matches("wrongPass", user.getPassword())).thenReturn(false);

        String result = service.changePassword("Abbas S", "wrongPass", "newPass123");

        assertTrue(result.contains("incorrect"));
        verify(repository, never()).save(any());
    }

    @Test
    void changePassword_userNotFound_throws() {
        when(repository.findByName("Unknown")).thenReturn(Optional.empty());
        assertThrows(RuntimeException.class,
                () -> service.changePassword("Unknown", "old", "new"));
    }

    @Test
    void forgotPassword_existingUser_sendsEmail() {
        ReflectionTestUtils.setField(service, "frontendUrl", "http://localhost:5173");
        UserInfo user = sampleUser();
        when(repository.findByEmail("abbas@gmail.com")).thenReturn(List.of(user));

        String result = service.forgotPassword("abbas@gmail.com");

        assertNotNull(result);
        verify(repository).save(user);
        verify(emailService).sendPasswordResetEmail(eq("abbas@gmail.com"), anyString());
    }

    @Test
    void forgotPassword_unknownEmail_silentlyIgnored() {
        when(repository.findByEmail("unknown@gmail.com")).thenReturn(List.of());

        String result = service.forgotPassword("unknown@gmail.com");

        // Same response is returned for security (don't reveal which emails exist)
        assertNotNull(result);
        verify(emailService, never()).sendPasswordResetEmail(anyString(), anyString());
    }
}
