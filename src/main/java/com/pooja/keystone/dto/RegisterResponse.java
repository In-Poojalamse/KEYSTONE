package com.pooja.keystone.dto;

import com.pooja.keystone.entity.UserRole;
import java.time.LocalDateTime;

public class RegisterResponse {

    private Long id;
    private String fullName;
    private String email;
    private UserRole role;
    private LocalDateTime createdAt;

    public RegisterResponse() {
    }

    public RegisterResponse(Long id, String fullName, String email,
                            UserRole role, LocalDateTime createdAt) {
        this.id = id;
        this.fullName = fullName;
        this.email = email;
        this.role = role;
        this.createdAt = createdAt;
    }

    public Long getId() {
        return id;
    }

    public String getFullName() {
        return fullName;
    }

    public String getEmail() {
        return email;
    }

    public UserRole getRole() {
        return role;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }
}