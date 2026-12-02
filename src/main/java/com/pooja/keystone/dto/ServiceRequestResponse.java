
package com.pooja.keystone.dto;

import com.pooja.keystone.entity.RequestStatus;
import com.pooja.keystone.entity.ServiceRequest;

import java.time.LocalDateTime;

public class ServiceRequestResponse {

    private Long id;
    private String title;
    private String description;
    private String location;
    private RequestStatus status;
    private LocalDateTime createdAt;

    private Long technicianId;
    private String technicianName;

    public ServiceRequestResponse(ServiceRequest request) {
        this.id = request.getId();
        this.title = request.getTitle();
        this.description = request.getDescription();
        this.location = request.getLocation();
        this.status = request.getStatus();
        this.createdAt = request.getCreatedAt();

        if (request.getTechnician() != null) {
            this.technicianId = request.getTechnician().getId();
            this.technicianName = request.getTechnician().getFullName();
        }
    }

    public Long getId() {
        return id;
    }

    public String getTitle() {
        return title;
    }

    public String getDescription() {
        return description;
    }

    public String getLocation() {
        return location;
    }

    public RequestStatus getStatus() {
        return status;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public Long getTechnicianId() {
        return technicianId;
    }

    public String getTechnicianName() {
        return technicianName;
    }
}
