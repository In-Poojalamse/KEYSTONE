
package com.pooja.keystone.service;

import com.pooja.keystone.dto.RegisterRequest;
import com.pooja.keystone.dto.RegisterResponse;
import com.pooja.keystone.entity.User;
import com.pooja.keystone.entity.UserRole;
import com.pooja.keystone.repository.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public AuthService(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public RegisterResponse register(RegisterRequest request) {
        return createUser(request, UserRole.USER);
    }

    public RegisterResponse createTechnician(RegisterRequest request) {
        return createUser(request, UserRole.TECHNICIAN);
    }

    public RegisterResponse createManager(RegisterRequest request) {
        return createUser(request, UserRole.MANAGER);
    }

    private RegisterResponse createUser(
            RegisterRequest request,
            UserRole role) {

        String fullName = request.getFullName().trim();
        String email = request.getEmail().trim().toLowerCase();

        if (userRepository.existsByEmail(email)) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Email is already registered"
            );
        }

        User user = new User();
        user.setFullName(fullName);
        user.setEmail(email);
        user.setPassword(
                passwordEncoder.encode(request.getPassword())
        );
        user.setRole(role);

        User savedUser = userRepository.save(user);

        return new RegisterResponse(
                savedUser.getId(),
                savedUser.getFullName(),
                savedUser.getEmail(),
                savedUser.getRole(),
                savedUser.getCreatedAt()
        );
    }
}
