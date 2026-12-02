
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
    technicianId: number | null;
    technicianName: string | null;
}

interface Technician {
    id: number;
    fullName: string;
    email: string;
    role: string;
    active: boolean;
}

const statuses = [
    "PENDING",
    "ASSIGNED",
    "IN_PROGRESS",
    "COMPLETED",
];

function AdminRequests() {
    const navigate = useNavigate();

    const [requests, setRequests] = useState<ServiceRequest[]>([]);
    const [technicians, setTechnicians] = useState<Technician[]>([]);
    const [selectedTechnicians, setSelectedTechnicians] = useState<
        Record<number, string>
    >({});
    const [selectedStatuses, setSelectedStatuses] = useState<
        Record<number, string>
    >({});
    const [loading, setLoading] = useState(true);
    const [updatingId, setUpdatingId] = useState<number | null>(null);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    const fetchData = async () => {
        try {
            setLoading(true);
            setError("");

            const [requestResponse, userResponse] = await Promise.all([
                api.get("/admin/requests"),
                api.get("/admin/users"),
            ]);

            const requestData: ServiceRequest[] = requestResponse.data;
            const userData: Technician[] = userResponse.data;

            setRequests(requestData);
            setTechnicians(
                userData.filter(
                    (user) => user.role === "TECHNICIAN" && user.active
                )
            );

            const technicianSelections: Record<number, string> = {};
            const statusSelections: Record<number, string> = {};

            requestData.forEach((request) => {
                technicianSelections[request.id] =
                    request.technicianId?.toString() || "";

                statusSelections[request.id] = request.status;
            });

            setSelectedTechnicians(technicianSelections);
            setSelectedStatuses(statusSelections);
        } catch (err) {
            console.error("Admin request loading error:", err);
            setError("Unable to load requests. Please check your admin access.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const assignTechnician = async (requestId: number) => {
        const technicianId = selectedTechnicians[requestId];

        if (!technicianId) {
            setError("Please select a technician first.");
            return;
        }

        try {
            setUpdatingId(requestId);
            setError("");
            setMessage("");

            await api.post(`/requests/${requestId}/assign`, {
                technicianId: Number(technicianId),
            });

            setMessage("Technician assigned successfully!");
            await fetchData();
        } catch (err) {
            console.error("Technician assignment error:", err);
            setError("Unable to assign technician. Please try again.");
        } finally {
            setUpdatingId(null);
        }
    };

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

            setMessage("Request status updated successfully!");
            await fetchData();
        } catch (err) {
            console.error("Status update error:", err);
            setError("Unable to update request status. Please try again.");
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

    const assignedCount = requests.filter(
        (request) => request.status === "ASSIGNED"
    ).length;

    const completedCount = requests.filter(
        (request) => request.status === "COMPLETED"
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

    <div className="sidebar-section">ADMIN WORKSPACE</div>

    <button
    className="sidebar-link"
    onClick={() => navigate("/dashboard")}
>
    <span>▦</span> Dashboard
    </button>

    <button className="sidebar-link active">
        <span>▤</span> Manage Requests
    </button>

    <button
    className="sidebar-link"
    onClick={() => navigate("/create-request")}
>
    <span>＋</span> New Request
    </button>

    <div className="sidebar-bottom">
    <div className="sidebar-profile">
    <div className="profile-avatar">A</div>
        <div>
        <strong>Administrator</strong>
        <span>ADMIN</span>
        </div>
        </div>

        <button className="sidebar-logout" onClick={logout}>
            ↪ Logout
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
        <span></span> Admin Panel
        </div>
        <div className="topbar-avatar">A</div>
        </div>
        </header>

        <section className="dashboard-body">
    <div className="welcome-section">
    <div>
        <span className="welcome-label">
        ADMINISTRATOR PANEL
    </span>
    <h1>Manage Service Requests</h1>
    <p>
    Assign technicians and monitor service request progress.
    </p>
    </div>

    <button
    className="primary-action"
    onClick={fetchData}
    disabled={loading}
        >
              ↻ Refresh Requests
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
        <span>Assigned</span>
        <div className="stat-icon icon-purple">♙</div>
    </div>
    <h2>{assignedCount}</h2>
    <p>Technician assigned</p>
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
        <div className="dashboard-error">{error}</div>
    )}

    {message && (
        <div className="admin-success">{message}</div>
    )}

    <section className="requests-panel">
    <div className="panel-header">
        <div>
            <h2>All Service Requests</h2>
    <p>Assign technicians and update request statuses</p>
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
        <div className="empty-icon">▤</div>
    <h3>No requests found</h3>
    <p>Service requests will appear here.</p>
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
        <span>📍 {request.location}</span>
    <span>
                        📅{" "}
        {request.createdAt
            ? new Date(request.createdAt).toLocaleDateString()
            : "—"}
        </span>
        </div>

        <div className="assigned-technician">
        <strong>Assigned Technician:</strong>{" "}
        {request.technicianName || "Not assigned"}
        </div>

        <div className="admin-controls">
    <div className="admin-control-group">
        <label>Assign Technician</label>
    <select
        value={
            selectedTechnicians[request.id] || ""
        }
        onChange={(event) =>
        setSelectedTechnicians((previous) => ({
            ...previous,
            [request.id]: event.target.value,
        }))
    }
    >
        <option value="">Select technician</option>
        {technicians.map((technician) => (
            <option
                key={technician.id}
            value={technician.id}
                >
                {technician.fullName}
                </option>
        ))}
        </select>

        <button
        className="admin-action-button"
        disabled={updatingId === request.id}
        onClick={() => assignTechnician(request.id)}
    >
        {updatingId === request.id
            ? "Please wait..."
            : "Assign"}
        </button>
        </div>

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
            <option key={status} value={status}>
            {status.replace("_", " ")}
            </option>
        ))}
        </select>

        <button
        className="admin-action-button status-action"
        disabled={updatingId === request.id}
        onClick={() => updateStatus(request.id)}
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
        <span>© 2026 KEYSTONE Field Service Management</span>
    <span>Admin Request Management</span>
    </footer>
    </section>
    </main>
    </div>
);
}

export default AdminRequests;
