
package com.pooja.keystone.repository;

import com.pooja.keystone.entity.ServiceRequest;
import com.pooja.keystone.entity.RequestStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ServiceRequestRepository
        extends JpaRepository<ServiceRequest, Long> {

    List<ServiceRequest> findByUser_Id(Long userId);

    Optional<ServiceRequest> findByIdAndUser_Id(
            Long requestId,
            Long userId);

    List<ServiceRequest> findByTechnician_Id(Long technicianId);

    long countByStatus(RequestStatus status);
}
