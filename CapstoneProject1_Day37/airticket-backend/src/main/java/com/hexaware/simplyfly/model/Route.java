package com.hexaware.simplyfly.model;

import jakarta.persistence.*;
import lombok.*;


@Entity
@Table(name = "routes")
@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
public class Route {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int routeId;
    private String origin;
    private String destination;


}