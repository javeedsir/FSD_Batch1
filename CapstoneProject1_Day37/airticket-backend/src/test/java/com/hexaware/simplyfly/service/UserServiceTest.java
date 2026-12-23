package com.hexaware.simplyfly.service;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.*;


import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.mockito.Mockito.when;
import static org.mockito.ArgumentMatchers.*;



import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.crypto.password.PasswordEncoder;

import com.hexaware.simplyfly.model.User;
import com.hexaware.simplyfly.repository.UserRepository;
import com.hexaware.simplyfly.service.UserService;

@ExtendWith(MockitoExtension.class)
class UserServiceTest {

    @InjectMocks
    private UserService service;

    @Mock
    private UserRepository repo;

    @Mock
    private PasswordEncoder encoder;

    @Test
    void testAddUser() {
        User user = new User();
        user.setPassword("123");

        when(encoder.encode("123"))
                .thenReturn("encoded123");

        when(repo.save(any()))
                .thenReturn(user);

        User result = service.add(user);

        assertNotNull(result);
    }
}
