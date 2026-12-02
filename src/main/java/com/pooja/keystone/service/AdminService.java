
package com.pooja.keystone.service;

import com.pooja.keystone.dto.UserResponse;
import com.pooja.keystone.entity.User;
import com.pooja.keystone.repository.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
@Transactional(readOnly = true)
public class AdminService {

    private final UserRepository userRepository;

    public AdminService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    public List<UserResponse> getAllUsers() {
        return userRepository.findAll()
                .stream()
                .map(UserResponse::new)
                .toList();
    }

    @Transactional
    public UserResponse updateUserActiveStatus(
            Long userId,
            boolean active) {

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "User not found"));

        user.setActive(active);

        User updatedUser = userRepository.save(user);

        return new UserResponse(updatedUser);
    }
}
