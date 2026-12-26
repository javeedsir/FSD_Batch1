package com.amazecare.security.oauth2;

import com.amazecare.entity.UserInfo;
import com.amazecare.repository.UserInfoRepository;
import com.amazecare.service.JwtService;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.security.web.authentication.SimpleUrlAuthenticationSuccessHandler;
import org.springframework.stereotype.Component;
import org.springframework.web.util.UriComponentsBuilder;

import java.io.IOException;
import java.util.List;
import java.util.UUID;

@Slf4j
@Component
public class OAuth2LoginSuccessHandler extends SimpleUrlAuthenticationSuccessHandler {

    @Autowired
    private UserInfoRepository userInfoRepository;

    @Autowired
    private JwtService jwtService;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Value("${app.frontend.url}")
    private String frontendUrl;

    @Override
    public void onAuthenticationSuccess(HttpServletRequest request, HttpServletResponse response,
                                         Authentication authentication) throws IOException, ServletException {

        OAuth2User oAuth2User = (OAuth2User) authentication.getPrincipal();
        String email = oAuth2User.getAttribute("email");

        log.info("Google OAuth2 login succeeded for email '{}'", email);

        // findByEmail returns List - take first match or create new account
        List<UserInfo> matches = userInfoRepository.findByEmail(email);
        UserInfo user;
        if (!matches.isEmpty()) {
            user = matches.get(0);
            log.info("Found existing account for '{}'", email);
        } else {
            log.info("No existing account for '{}', creating PATIENT via Google", email);
            UserInfo newUser = new UserInfo();
            newUser.setName(email);
            newUser.setEmail(email);
            newUser.setPassword(passwordEncoder.encode(UUID.randomUUID().toString()));
            newUser.setRoles("ROLE_PATIENT");
            newUser.setPasswordChangeRequired(false);
            user = userInfoRepository.save(newUser);
        }

        String token = jwtService.generateToken(user.getName());

        String redirectUrl = UriComponentsBuilder.fromUriString(frontendUrl + "/oauth2/redirect")
                .queryParam("token", token)
                .queryParam("role", user.getRoles())
                .build().toUriString();

        log.info("Redirecting Google user '{}' to frontend", email);
        getRedirectStrategy().sendRedirect(request, response, redirectUrl);
    }
}
