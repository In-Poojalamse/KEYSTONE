
package com.pooja.keystone.dto;

public class AdminDashboardResponse {

    private long totalRequests;
    private long pendingRequests;
    private long assignedRequests;
    private long inProgressRequests;
    private long completedRequests;
    private long totalTechnicians;

    public AdminDashboardResponse(
            long totalRequests,
            long pendingRequests,
            long assignedRequests,
            long inProgressRequests,
            long completedRequests,
            long totalTechnicians) {

        this.totalRequests = totalRequests;
        this.pendingRequests = pendingRequests;
        this.assignedRequests = assignedRequests;
        this.inProgressRequests = inProgressRequests;
        this.completedRequests = completedRequests;
        this.totalTechnicians = totalTechnicians;
    }

    public long getTotalRequests() {
        return totalRequests;
    }

    public long getPendingRequests() {
        return pendingRequests;
    }

    public long getAssignedRequests() {
        return assignedRequests;
    }

    public long getInProgressRequests() {
        return inProgressRequests;
    }

    public long getCompletedRequests() {
        return completedRequests;
    }

    public long getTotalTechnicians() {
        return totalTechnicians;
    }
}
