package com.hexaware.simplyfly.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "role_requests")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class RoleRequest {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int requestId;

    private String username;

    private String requestedRole;

    private String reason;

    private String status;
}
