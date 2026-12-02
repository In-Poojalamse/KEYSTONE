
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

interface ServiceRequest {
    id: number;
    title: string;
    description: string;
    location: string;
    status: string;
    createdAt: string;
    technicianName: string | null;
}

const statuses = [
    "PENDING",
    "ASSIGNED",
    "IN_PROGRESS",
    "COMPLETED",
];

function ManagerRequests() {
    const navigate = useNavigate();

    const [requests, setRequests] = useState<ServiceRequest[]>([]);
    const [selectedStatuses, setSelectedStatuses] = useState<
        Record<number, string>
    >({});
    const [loading, setLoading] = useState(true);
    const [updatingId, setUpdatingId] = useState<number | null>(null);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    const storedUser = localStorage.getItem("user");
    const user = storedUser ? JSON.parse(storedUser) : {};
    const managerName = user.fullName || "Manager";

    const fetchRequests = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await api.get("/requests/manager/all");
            const data: ServiceRequest[] = response.data;

            setRequests(data);

            const statusSelections: Record<number, string> = {};

            data.forEach((request) => {
                statusSelections[request.id] = request.status;
            });

            setSelectedStatuses(statusSelections);
        } catch (err) {
            console.error("Manager requests loading error:", err);
            setError(
                "Unable to load requests. Please check your manager access."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRequests();
    }, []);

    const updateStatus = async (requestId: number) => {
        const status = selectedStatuses[requestId];

        if (!status) {
            setError("Please select a status.");
            return;
        }

        try {
            setUpdatingId(requestId);
            setError("");
            setMessage("");

            await api.patch(`/requests/${requestId}/status`, {
                status,
            });

            setMessage(
                `Request #${requestId} status updated successfully!`
            );

            await fetchRequests();
        } catch (err) {
            console.error("Manager status update error:", err);
            setError(
                "Unable to update request status. Please try again."
            );
        } finally {
            setUpdatingId(null);
        }
    };

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
    };

    const getStatusClass = (status: string) => {
        switch (status?.toUpperCase()) {
            case "COMPLETED":
                return "status-completed";
            case "ASSIGNED":
                return "status-assigned";
            case "IN_PROGRESS":
                return "status-progress";
            default:
                return "status-pending";
        }
    };

    const pendingCount = requests.filter(
        (request) => request.status === "PENDING"
    ).length;

    const completedCount = requests.filter(
        (request) => request.status === "COMPLETED"
    ).length;

    const inProgressCount = requests.filter(
        (request) => request.status === "IN_PROGRESS"
    ).length;

    return (
        <div className="keystone-dashboard">
            <aside className="sidebar">
                <div className="brand">
                    <div className="brand-icon">K</div>
                    <div>
                        <h2>KEYSTONE</h2>
                        <span>FIELD SERVICES</span>
                    </div>
                </div>

                <div className="sidebar-section">
                    MANAGER WORKSPACE
                </div>

                <button
                    className="sidebar-link"
                    onClick={() => navigate("/dashboard")}
                >
                    Dashboard
                </button>

                <button className="sidebar-link active">
                    Manage Requests
                </button>

                <button
                    className="sidebar-link"
                    onClick={() => navigate("/create-request")}
                >
                    New Request
                </button>

                <div className="sidebar-bottom">
                    <div className="sidebar-profile">
                        <div className="profile-avatar">
                            {managerName.charAt(0).toUpperCase()}
                        </div>

                        <div>
                            <strong>{managerName}</strong>
                            <span>MANAGER</span>
                        </div>
                    </div>

                    <button
                        className="sidebar-logout"
                        onClick={logout}
                    >
                        Logout
                    </button>
                </div>
            </aside>

            <main className="dashboard-main">
                <header className="topbar">
                    <div>
            <span className="breadcrumb">
              Workspace / Manage Requests
            </span>
                        <h2>Request Management</h2>
                    </div>

                    <div className="topbar-right">
                        <div className="online-indicator">
                            <span></span> Manager Panel
                        </div>

                        <div className="topbar-avatar">
                            {managerName.charAt(0).toUpperCase()}
                        </div>
                    </div>
                </header>

                <section className="dashboard-body">
                    <div className="welcome-section">
                        <div>
              <span className="welcome-label">
                MANAGER PANEL
              </span>

                            <h1>Manage Service Requests</h1>

                            <p>
                                Monitor service requests and track their progress.
                            </p>
                        </div>

                        <button
                            className="primary-action"
                            onClick={fetchRequests}
                            disabled={loading}
                        >
                            Refresh Requests
                        </button>
                    </div>

                    <div className="stats-grid">
                        <div className="stat-card">
                            <div className="stat-top">
                                <span>Total Requests</span>
                                <div className="stat-icon icon-blue">▤</div>
                            </div>

                            <h2>{requests.length}</h2>
                            <p>All service requests</p>
                        </div>

                        <div className="stat-card">
                            <div className="stat-top">
                                <span>Pending</span>
                                <div className="stat-icon icon-orange">◷</div>
                            </div>

                            <h2>{pendingCount}</h2>
                            <p>Awaiting assignment</p>
                        </div>

                        <div className="stat-card">
                            <div className="stat-top">
                                <span>In Progress</span>
                                <div className="stat-icon icon-purple">↻</div>
                            </div>

                            <h2>{inProgressCount}</h2>
                            <p>Currently being serviced</p>
                        </div>

                        <div className="stat-card">
                            <div className="stat-top">
                                <span>Completed</span>
                                <div className="stat-icon icon-green">✓</div>
                            </div>

                            <h2>{completedCount}</h2>
                            <p>Successfully completed</p>
                        </div>
                    </div>

                    {error && (
                        <div className="dashboard-error">
                            {error}
                        </div>
                    )}

                    {message && (
                        <div className="admin-success">
                            {message}
                        </div>
                    )}

                    <section className="requests-panel">
                        <div className="panel-header">
                            <div>
                                <h2>All Service Requests</h2>
                                <p>
                                    View requests and update their status
                                </p>
                            </div>

                            <span className="analytics-label">
                {requests.length} REQUESTS
              </span>
                        </div>

                        {loading ? (
                            <div className="empty-state">
                                Loading service requests...
                            </div>
                        ) : error && requests.length === 0 ? (
                            <div className="empty-state">
                                Unable to display requests.
                            </div>
                        ) : requests.length === 0 ? (
                            <div className="empty-state">
                                <h3>No requests found</h3>
                                <p>
                                    Service requests will appear here.
                                </p>
                            </div>
                        ) : (
                            <div className="admin-request-list">
                                {requests.map((request) => (
                                    <article
                                        className="admin-request-card"
                                        key={request.id}
                                    >
                                        <div className="admin-request-heading">
                                            <div>
                        <span className="request-number">
                          REQUEST #{request.id}
                        </span>

                                                <h3>{request.title}</h3>
                                            </div>

                                            <span
                                                className={`status-badge ${getStatusClass(
                                                    request.status
                                                )}`}
                                            >
                        {request.status.replace("_", " ")}
                      </span>
                                        </div>

                                        <p className="admin-request-description">
                                            {request.description}
                                        </p>

                                        <div className="admin-request-info">
                      <span>
                        Location: {request.location}
                      </span>

                                            <span>
                        Created:{" "}
                                                {request.createdAt
                                                    ? new Date(
                                                        request.createdAt
                                                    ).toLocaleDateString()
                                                    : "—"}
                      </span>
                                        </div>

                                        <div className="assigned-technician">
                                            <strong>
                                                Assigned Technician:
                                            </strong>{" "}
                                            {request.technicianName ||
                                                "Not assigned"}
                                        </div>

                                        <div className="admin-controls">
                                            <div className="admin-control-group">
                                                <label>Update Status</label>

                                                <select
                                                    value={
                                                        selectedStatuses[request.id] ||
                                                        request.status
                                                    }
                                                    onChange={(event) =>
                                                        setSelectedStatuses((previous) => ({
                                                            ...previous,
                                                            [request.id]: event.target.value,
                                                        }))
                                                    }
                                                >
                                                    {statuses.map((status) => (
                                                        <option
                                                            key={status}
                                                            value={status}
                                                        >
                                                            {status.replace("_", " ")}
                                                        </option>
                                                    ))}
                                                </select>

                                                <button
                                                    className="admin-action-button status-action"
                                                    disabled={
                                                        updatingId === request.id ||
                                                        selectedStatuses[request.id] ===
                                                        request.status
                                                    }
                                                    onClick={() =>
                                                        updateStatus(request.id)
                                                    }
                                                >
                                                    {updatingId === request.id
                                                        ? "Please wait..."
                                                        : "Update"}
                                                </button>
                                            </div>
                                        </div>
                                    </article>
                                ))}
                            </div>
                        )}
                    </section>

                    <footer className="dashboard-footer">
            <span>
              © 2026 KEYSTONE Field Service Management
            </span>

                        <span>
              Manager Request Management
            </span>
                    </footer>
                </section>
            </main>
        </div>
    );
}

export default ManagerRequests;
