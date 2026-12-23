package com.hexaware.simplyfly.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.AuthenticationProvider;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import com.hexaware.simplyfly.service.UserDataService;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
@EnableWebSecurity
@EnableMethodSecurity
public class SecurityConfig {

    @Autowired
    private JwtAuthFilter authFilter;

    @Autowired
    private UserDataService userDetailsService;

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {

        return http
        		.cors(cors -> cors.configurationSource(corsConfigurationSource()))
                .csrf(csrf -> csrf.disable())
                .authorizeHttpRequests(auth -> auth
                		.requestMatchers(HttpMethod.OPTIONS, "/**").permitAll()
                        // Swagger
                        .requestMatchers(
                                "/v3/api-docs/**",
                                "/swagger-ui/**",
                                "/swagger-ui.html"
                        ).permitAll()

                        // Auth APIs
                        .requestMatchers("/auth/**").permitAll()

                        // FLIGHTS
                        .requestMatchers(HttpMethod.GET, "/flights/**")
                                .hasAnyRole("USER", "FLIGHT_OWNER", "ADMIN")

                        .requestMatchers(HttpMethod.POST, "/flights/**")
                                .hasAnyRole("FLIGHT_OWNER", "ADMIN")

                        .requestMatchers(HttpMethod.PUT, "/flights/**")
                                .hasAnyRole("FLIGHT_OWNER", "ADMIN")

                        .requestMatchers(HttpMethod.DELETE, "/flights/**")
                                .hasAnyRole("FLIGHT_OWNER", "ADMIN")

                        //ROUTES
                        .requestMatchers(HttpMethod.GET, "/routes/**")
                                .hasAnyRole("USER", "FLIGHT_OWNER", "ADMIN")

                        .requestMatchers(HttpMethod.POST, "/routes/**")
                                .hasAnyRole("FLIGHT_OWNER", "ADMIN")

                        .requestMatchers(HttpMethod.PUT, "/routes/**")
                                .hasAnyRole("FLIGHT_OWNER", "ADMIN")

                        .requestMatchers(HttpMethod.DELETE, "/routes/**")
                                .hasAnyRole("FLIGHT_OWNER", "ADMIN")

                         // BOOKINGS

                         .requestMatchers(HttpMethod.POST, "/bookings")
                                 .hasAnyRole("USER", "ADMIN")

                          .requestMatchers(HttpMethod.GET, "/bookings/my")
                                 .hasAnyRole("USER", "ADMIN")

                          // ADMIN only
                           .requestMatchers(HttpMethod.GET, "/bookings")
                                 .hasRole("ADMIN")

                           .requestMatchers("/bookings/admin/**")
                                 .hasRole("ADMIN")

                          // USERS

                                 .requestMatchers(HttpMethod.GET, "/users/profile").hasAnyRole("USER", "ADMIN", "FLIGHT_OWNER")
                                 .requestMatchers(HttpMethod.PUT, "/users/profile").hasAnyRole("USER", "ADMIN", "FLIGHT_OWNER")
                                 .requestMatchers("/users/**").hasRole("ADMIN")  // This must come AFTER profile rule
                                 .requestMatchers(HttpMethod.PUT, "/users/change-password")
                                 .hasAnyRole("USER", "ADMIN", "FLIGHT_OWNER")
                         
                         
                           
                              // PAYMENTS
                                 .requestMatchers(HttpMethod.POST, "/payments/**")
                                         .hasAnyRole("USER", "ADMIN")

                                 .requestMatchers(HttpMethod.PUT, "/payments/**")
                                         .hasAnyRole("USER", "ADMIN")

                                 .requestMatchers(HttpMethod.GET, "/payments/**")
                                         .hasAnyRole("ADMIN", "FLIGHT_OWNER")  // ← Only ONE rule for GET
                               
                
                        // SEATS
                           .requestMatchers(HttpMethod.GET, "/seats/**")
                                  .hasAnyRole("USER", "FLIGHT_OWNER", "ADMIN")

                           .requestMatchers(HttpMethod.POST, "/seats/**")
                                  .hasAnyRole("FLIGHT_OWNER", "ADMIN")

                           .requestMatchers(HttpMethod.PUT, "/seats/**")
                                  .hasAnyRole("FLIGHT_OWNER", "ADMIN")

                           .requestMatchers(HttpMethod.DELETE, "/seats/**")
                                  .hasAnyRole("FLIGHT_OWNER", "ADMIN")
                                  
                               // ADMIN DASHBOARD
                                  .requestMatchers("/admin/**")
                                          .hasRole("ADMIN")
                               // ROLE REQUESTS

                               // normal users can create request
                               .requestMatchers(HttpMethod.POST, "/role-request/**")
                                       .hasAnyRole("USER", "ADMIN")

                               // admin can view all requests
                               .requestMatchers(HttpMethod.GET, "/role-request/**")
                                       .hasRole("ADMIN")

                               // admin approve/reject
                               .requestMatchers(HttpMethod.PUT, "/role-request/**")
                                       .hasRole("ADMIN")
                        .anyRequest().authenticated()
                )
                .sessionManagement(sess -> sess.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                .authenticationProvider(authenticationProvider())
                .addFilterBefore(authFilter, UsernamePasswordAuthenticationFilter.class)
                .build();
    }
    @Bean
    public CorsConfigurationSource corsConfigurationSource() {

        CorsConfiguration config = new CorsConfiguration();

        config.setAllowedOrigins(List.of(
                "http://localhost:3000"
        ));

        config.setAllowedMethods(List.of(
                "GET",
                "POST",
                "PUT",
                "DELETE",
                "OPTIONS"
        ));

        config.setAllowedHeaders(List.of("*"));

        config.setAllowCredentials(true);

        UrlBasedCorsConfigurationSource source =
                new UrlBasedCorsConfigurationSource();

        source.registerCorsConfiguration("/**", config);

        return source;
    }
    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public AuthenticationProvider authenticationProvider() {
        DaoAuthenticationProvider provider = new DaoAuthenticationProvider();
        provider.setUserDetailsService(userDetailsService);
        provider.setPasswordEncoder(passwordEncoder());
        return provider;
    }
}