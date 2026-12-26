package com.amazecare.config;

import com.amazecare.entity.UserInfo;
import com.amazecare.repository.UserInfoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class AdminSeeder implements CommandLineRunner {

    private static final String DEFAULT_ADMIN_NAME = "admin";
    private static final String DEFAULT_ADMIN_EMAIL = "admin@amazecare.com";
    private static final String DEFAULT_ADMIN_PASSWORD = "admin123";

    @Autowired
    private UserInfoRepository userInfoRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        if (userInfoRepository.findByName(DEFAULT_ADMIN_NAME).isEmpty()) {
            UserInfo admin = new UserInfo();
            admin.setName(DEFAULT_ADMIN_NAME);
            admin.setEmail(DEFAULT_ADMIN_EMAIL);
            admin.setPassword(passwordEncoder.encode(DEFAULT_ADMIN_PASSWORD));
            admin.setRoles("ROLE_ADMIN");
            admin.setPasswordChangeRequired(true);
            userInfoRepository.save(admin);

            System.out.println("=======================================================");
            System.out.println(" Default admin account created:");
            System.out.println("   username: " + DEFAULT_ADMIN_NAME);
            System.out.println("   password: " + DEFAULT_ADMIN_PASSWORD);
            System.out.println(" Please log in and change this password immediately.");
            System.out.println("=======================================================");
        }
    }
}
