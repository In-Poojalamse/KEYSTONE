
package com.pooja.keystone.controller;

import com.pooja.keystone.dto.AssignTechnicianRequest;
import com.pooja.keystone.dto.CreateServiceRequest;
import com.pooja.keystone.dto.ServiceRequestResponse;
import com.pooja.keystone.dto.UpdateRequestStatus;
import com.pooja.keystone.entity.ServiceRequest;
import com.pooja.keystone.service.ServiceRequestService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/requests")
public class ServiceRequestController {

    private final ServiceRequestService serviceRequestService;

    public ServiceRequestController(
            ServiceRequestService serviceRequestService) {
        this.serviceRequestService = serviceRequestService;
    }

    // USER creates a service request
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ServiceRequestResponse createRequest(
            @Valid @RequestBody CreateServiceRequest request,
            Authentication authentication) {

        ServiceRequest savedRequest =
                serviceRequestService.createRequest(
                        request,
                        authentication.getName());

        return new ServiceRequestResponse(savedRequest);
    }

    // USER views their own requests
    @GetMapping
    public List<ServiceRequestResponse> getMyRequests(
            Authentication authentication) {

        return serviceRequestService.getMyRequests(
                authentication.getName());
    }

    // MANAGER views all service requests
    @GetMapping("/manager/all")
    @PreAuthorize("hasRole('MANAGER')")
    public List<ServiceRequestResponse> getAllRequestsForManager() {
        return serviceRequestService.getAllRequests();
    }

    // TECHNICIAN views assigned requests
    @GetMapping("/assigned-to-me")
    @PreAuthorize("hasRole('TECHNICIAN')")
    public List<ServiceRequestResponse> getAssignedRequests(
            Authentication authentication) {

        return serviceRequestService.getAssignedRequests(
                authentication.getName());
    }

    // TECHNICIAN updates their assigned request status
    @PatchMapping("/{requestId}/technician-status")
    @PreAuthorize("hasRole('TECHNICIAN')")
    public ServiceRequestResponse updateAssignedRequestStatus(
            @PathVariable Long requestId,
            @Valid @RequestBody UpdateRequestStatus request,
            Authentication authentication) {

        return serviceRequestService.updateAssignedRequestStatus(
                requestId,
                request,
                authentication.getName());
    }

    // ADMIN and MANAGER update request status
    @PatchMapping("/{requestId}/status")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    public ServiceRequestResponse updateRequestStatus(
            @PathVariable Long requestId,
            @Valid @RequestBody UpdateRequestStatus request) {

        return serviceRequestService.updateRequestStatus(
                requestId,
                request);
    }

    // ADMIN assigns technician
    @PostMapping("/{requestId}/assign")
    @PreAuthorize("hasRole('ADMIN')")
    public ServiceRequestResponse assignTechnician(
            @PathVariable Long requestId,
            @Valid @RequestBody AssignTechnicianRequest request) {

        return serviceRequestService.assignTechnician(
                requestId,
                request.getTechnicianId());
    }
}
