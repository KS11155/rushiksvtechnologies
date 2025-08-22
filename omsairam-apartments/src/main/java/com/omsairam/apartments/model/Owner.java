package com.omsairam.apartments.model;

import jakarta.persistence.*;

@Entity
public class Owner {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String flatNumber;
    private String contact;

    // Getters and setters
}

