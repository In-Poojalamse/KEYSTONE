
package com.pooja.keystone.controller;

import com.pooja.keystone.dto.LoginRequest;
import com.pooja.keystone.dto.LoginResponse;
import com.pooja.keystone.dto.RegisterRequest;
import com.pooja.keystone.dto.RegisterResponse;
import com.pooja.keystone.entity.User;
import com.pooja.keystone.repository.UserRepository;
import com.pooja.keystone.service.AuthService;
import com.pooja.keystone.service.LoginService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;
    private final LoginService loginService;
    private final UserRepository userRepository;

    public AuthController(
            AuthService authService,
            LoginService loginService,
            UserRepository userRepository) {
        this.authService = authService;
        this.loginService = loginService;
        this.userRepository = userRepository;
    }

    @PostMapping("/register")
    public ResponseEntity<RegisterResponse> register(
            @Valid @RequestBody RegisterRequest request) {

        RegisterResponse response = authService.register(request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }

    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(
            @Valid @RequestBody LoginRequest request) {

        LoginResponse response = loginService.login(request);

        return ResponseEntity.ok(response);
    }

    @GetMapping("/me")
    public ResponseEntity<RegisterResponse> getCurrentUser(
            Authentication authentication) {

        User user = userRepository.findByEmail(
                authentication.getName()
        ).orElseThrow();

        RegisterResponse response = new RegisterResponse(
                user.getId(),
                user.getFullName(),
                user.getEmail(),
                user.getRole(),
                user.getCreatedAt()
        );

        return ResponseEntity.ok(response);
    }
}
