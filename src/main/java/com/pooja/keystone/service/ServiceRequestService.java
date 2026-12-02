package com.pooja.keystone.service;

import com.pooja.keystone.dto.AdminDashboardResponse;

import com.pooja.keystone.dto.CreateServiceRequest;
import com.pooja.keystone.dto.ServiceRequestResponse;
import com.pooja.keystone.dto.UpdateRequestStatus;
import com.pooja.keystone.entity.RequestStatus;
import com.pooja.keystone.entity.ServiceRequest;
import com.pooja.keystone.entity.User;
import com.pooja.keystone.entity.UserRole;
import com.pooja.keystone.repository.ServiceRequestRepository;
import com.pooja.keystone.repository.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
@Transactional
public class ServiceRequestService {

    private final ServiceRequestRepository serviceRequestRepository;
    private final UserRepository userRepository;

    public ServiceRequestService(
            ServiceRequestRepository serviceRequestRepository,
            UserRepository userRepository) {
        this.serviceRequestRepository = serviceRequestRepository;
        this.userRepository = userRepository;
    }

    public ServiceRequest createRequest(
            CreateServiceRequest request,
            String userEmail) {

        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        ServiceRequest serviceRequest = new ServiceRequest();

        serviceRequest.setTitle(request.getTitle());
        serviceRequest.setDescription(request.getDescription());
        serviceRequest.setLocation(request.getLocation());
        serviceRequest.setUser(user);

        return serviceRequestRepository.save(serviceRequest);
    }

    public List<ServiceRequestResponse> getMyRequests(
            String userEmail) {

        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        List<ServiceRequest> requests =
                serviceRequestRepository.findByUser_Id(user.getId());

        return requests.stream()
                .map(ServiceRequestResponse::new)
                .toList();
    }

    public List<ServiceRequestResponse> getAssignedRequests(
            String technicianEmail) {

        User technician = userRepository.findByEmail(technicianEmail)
                .orElseThrow(() ->
                        new ResponseStatusException(
                                HttpStatus.NOT_FOUND,
                                "Technician not found"));

        if (technician.getRole() != UserRole.TECHNICIAN
                || !technician.isActive()) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "Only active technicians can access assigned requests");
        }

        List<ServiceRequest> requests =
                serviceRequestRepository.findByTechnician_Id(
                        technician.getId());

        return requests.stream()
                .map(ServiceRequestResponse::new)
                .toList();
    }

    // Technician updates status of their own assigned request
    public ServiceRequestResponse updateAssignedRequestStatus(
            Long requestId,
            UpdateRequestStatus request,
            String technicianEmail) {

        User technician = userRepository.findByEmail(technicianEmail)
                .orElseThrow(() ->
                        new ResponseStatusException(
                                HttpStatus.NOT_FOUND,
                                "Technician not found"));

        if (technician.getRole() != UserRole.TECHNICIAN
                || !technician.isActive()) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "Only active technicians can update requests");
        }

        ServiceRequest serviceRequest =
                serviceRequestRepository.findById(requestId)
                        .orElseThrow(() ->
                                new ResponseStatusException(
                                        HttpStatus.NOT_FOUND,
                                        "Service request not found"));

        if (serviceRequest.getTechnician() == null
                || !serviceRequest.getTechnician().getId()
                .equals(technician.getId())) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "This request is not assigned to you");
        }

        RequestStatus currentStatus = serviceRequest.getStatus();
        RequestStatus newStatus = request.getStatus();

        boolean validTransition =
                (currentStatus == RequestStatus.ASSIGNED
                        && newStatus == RequestStatus.IN_PROGRESS)
                        || (currentStatus == RequestStatus.IN_PROGRESS
                        && newStatus == RequestStatus.COMPLETED);

        if (!validTransition) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Invalid status update. Allowed: ASSIGNED to IN_PROGRESS, "
                            + "IN_PROGRESS to COMPLETED");
        }

        serviceRequest.setStatus(newStatus);

        ServiceRequest updatedRequest =
                serviceRequestRepository.save(serviceRequest);

        return new ServiceRequestResponse(updatedRequest);
    }

    public ServiceRequestResponse updateRequestStatus(
            Long requestId,
            UpdateRequestStatus request) {

        ServiceRequest serviceRequest =
                serviceRequestRepository.findById(requestId)
                        .orElseThrow(() ->
                                new ResponseStatusException(
                                        HttpStatus.NOT_FOUND,
                                        "Service request not found"));

        serviceRequest.setStatus(request.getStatus());

        ServiceRequest updatedRequest =
                serviceRequestRepository.save(serviceRequest);

        return new ServiceRequestResponse(updatedRequest);
    }

    public ServiceRequestResponse assignTechnician(
            Long requestId,
            Long technicianId) {

        ServiceRequest serviceRequest =
                serviceRequestRepository.findById(requestId)
                        .orElseThrow(() ->
                                new ResponseStatusException(
                                        HttpStatus.NOT_FOUND,
                                        "Service request not found"));

        User technician =
                userRepository.findById(technicianId)
                        .orElseThrow(() ->
                                new ResponseStatusException(
                                        HttpStatus.NOT_FOUND,
                                        "Technician not found"));

        if (technician.getRole() != UserRole.TECHNICIAN
                || !technician.isActive()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Selected user is not an active technician");
        }

        serviceRequest.setTechnician(technician);
        serviceRequest.setStatus(RequestStatus.ASSIGNED);

        ServiceRequest updatedRequest =
                serviceRequestRepository.save(serviceRequest);

        return new ServiceRequestResponse(updatedRequest);
    }
    public List<ServiceRequestResponse> getAllRequests() {

        List<ServiceRequest> requests =
                serviceRequestRepository.findAll();

        return requests.stream()
                .map(ServiceRequestResponse::new)
                .toList();
    }
    public AdminDashboardResponse getDashboardStatistics() {

        long totalRequests = serviceRequestRepository.count();

        long pendingRequests =
                serviceRequestRepository.countByStatus(RequestStatus.PENDING);

        long assignedRequests =
                serviceRequestRepository.countByStatus(RequestStatus.ASSIGNED);

        long inProgressRequests =
                serviceRequestRepository.countByStatus(RequestStatus.IN_PROGRESS);

        long completedRequests =
                serviceRequestRepository.countByStatus(RequestStatus.COMPLETED);

        long totalTechnicians =
                userRepository.findByRole(UserRole.TECHNICIAN).size();

        return new AdminDashboardResponse(
                totalRequests,
                pendingRequests,
                assignedRequests,
                inProgressRequests,
                completedRequests,
                totalTechnicians
        );
    }
}
