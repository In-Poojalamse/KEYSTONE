
package com.pooja.keystone.controller;

import com.pooja.keystone.dto.AdminDashboardResponse;
import com.pooja.keystone.dto.RegisterRequest;
import com.pooja.keystone.dto.RegisterResponse;
import com.pooja.keystone.dto.ServiceRequestResponse;
import com.pooja.keystone.dto.UserResponse;
import com.pooja.keystone.service.AdminService;
import com.pooja.keystone.service.AuthService;
import com.pooja.keystone.service.ServiceRequestService;
import jakarta.validation.Valid;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {

    private final ServiceRequestService serviceRequestService;
    private final AdminService adminService;
    private final AuthService authService;

    public AdminController(
            ServiceRequestService serviceRequestService,
            AdminService adminService,
            AuthService authService) {
        this.serviceRequestService = serviceRequestService;
        this.adminService = adminService;
        this.authService = authService;
    }

    @GetMapping("/check")
    public String checkAuthentication(Authentication authentication) {
        return "Authenticated User: " + authentication.getName()
                + " | Authorities: " + authentication.getAuthorities();
    }

    @GetMapping("/dashboard")
    public String adminDashboard() {
        return "Welcome to KEYSTONE Admin Dashboard!";
    }

    @GetMapping("/requests")
    public List<ServiceRequestResponse> getAllRequests() {
        return serviceRequestService.getAllRequests();
    }

    @GetMapping("/statistics")
    public AdminDashboardResponse getDashboardStatistics() {
        return serviceRequestService.getDashboardStatistics();
    }

    @GetMapping("/users")
    public List<UserResponse> getAllUsers() {
        return adminService.getAllUsers();
    }

    @PatchMapping("/users/{userId}/active")
    public UserResponse updateUserActiveStatus(
            @PathVariable Long userId,
            @RequestParam boolean active) {
        return adminService.updateUserActiveStatus(userId, active);
    }

    @PostMapping("/technicians")
    public RegisterResponse createTechnician(
            @Valid @RequestBody RegisterRequest request) {
        return authService.createTechnician(request);
    }

    // ADMIN creates a Manager account
    @PostMapping("/managers")
    public RegisterResponse createManager(
            @Valid @RequestBody RegisterRequest request) {
        return authService.createManager(request);
    }
}
