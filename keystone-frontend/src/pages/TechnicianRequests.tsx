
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
}

function TechnicianRequests() {
    const navigate = useNavigate();

    const [requests, setRequests] = useState<ServiceRequest[]>([]);
    const [statuses, setStatuses] = useState<Record<number, string>>({});
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const storedUser = localStorage.getItem("user");
    const user = storedUser ? JSON.parse(storedUser) : {};
    const userName = user.fullName || "Technician";

    const fetchRequests = async () => {
        setLoading(true);
        setError("");

        try {
            const response = await api.get("/requests/assigned-to-me");
            const data = Array.isArray(response.data) ? response.data : [];

            setRequests(data);

            const initialStatuses: Record<number, string> = {};
            data.forEach((request: ServiceRequest) => {
                initialStatuses[request.id] = request.status;
            });

            setStatuses(initialStatuses);
        } catch {
            setError("Unable to load assigned requests.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRequests();
    }, []);

    const updateStatus = async (requestId: number) => {
        setMessage("");
        setError("");

        try {
            await api.patch(
                `/requests/${requestId}/technician-status`,
                { status: statuses[requestId] }
            );

            setMessage(`Request #${requestId} status updated.`);
            await fetchRequests();
        } catch {
            setError("Could not update status. Please try again.");
        }
    };

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
    };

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

                <div className="sidebar-section">WORKSPACE</div>

                <button
                    className="sidebar-link"
                    onClick={() => navigate("/dashboard")}
                >
                    Dashboard
                </button>

                <button className="sidebar-link active">
                    Assigned Requests
                </button>

                <div className="sidebar-bottom">
                    <div className="sidebar-profile">
                        <div className="profile-avatar">
                            {userName.charAt(0).toUpperCase()}
                        </div>
                        <div>
                            <strong>{userName}</strong>
                            <span>TECHNICIAN</span>
                        </div>
                    </div>

                    <button className="sidebar-logout" onClick={logout}>
                        Logout
                    </button>
                </div>
            </aside>

            <main className="dashboard-main">
                <header className="topbar">
                    <div>
            <span className="breadcrumb">
              Workspace / Assigned Requests
            </span>
                        <h2>Technician Workspace</h2>
                    </div>

                    <button className="outline-action" onClick={fetchRequests}>
                        Refresh
                    </button>
                </header>

                <section className="dashboard-body">
                    <div className="welcome-section">
                        <div>
              <span className="welcome-label">
                TECHNICIAN PANEL
              </span>
                            <h1>My Assigned Requests</h1>
                            <p>View your tasks and update their progress.</p>
                        </div>
                    </div>

                    {message && (
                        <div className="admin-success">{message}</div>
                    )}

                    {error && (
                        <div className="dashboard-error">{error}</div>
                    )}

                    <section className="requests-panel">
                        <div className="panel-header">
                            <div>
                                <h2>Assigned Service Requests</h2>
                                <p>
                                    {requests.length} request(s) assigned to you
                                </p>
                            </div>
                        </div>

                        {loading ? (
                            <div className="empty-state">Loading requests...</div>
                        ) : requests.length === 0 ? (
                            <div className="empty-state">
                                <h3>No requests assigned</h3>
                                <p>Your assigned service requests will appear here.</p>
                            </div>
                        ) : (
                            <div className="admin-request-list">
                                {requests.map((request) => (
                                    <div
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

                                            <span className="status-badge status-assigned">
                        {request.status.replace("_", " ")}
                      </span>
                                        </div>

                                        <p className="admin-request-description">
                                            {request.description}
                                        </p>

                                        <div className="admin-request-info">
                                            <span>Location: {request.location}</span>
                                            <span>
                        Created:{" "}
                                                {request.createdAt
                                                    ? new Date(
                                                        request.createdAt
                                                    ).toLocaleDateString()
                                                    : "—"}
                      </span>
                                        </div>

                                        <div className="admin-controls">
                                            <div className="admin-control-group">
                                                <label>Update Status</label>
                                                <select
                                                    value={statuses[request.id] || request.status}
                                                    onChange={(e) =>
                                                        setStatuses((previous) => ({
                                                            ...previous,
                                                            [request.id]: e.target.value,
                                                        }))
                                                    }
                                                >
                                                    <option value="ASSIGNED">ASSIGNED</option>
                                                    <option value="IN_PROGRESS">IN PROGRESS</option>
                                                    <option value="COMPLETED">COMPLETED</option>
                                                </select>
                                            </div>

                                            <button
                                                className="admin-action-button status-action"
                                                disabled={
                                                    statuses[request.id] === request.status
                                                }
                                                onClick={() => updateStatus(request.id)}
                                            >
                                                Update
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </section>
                </section>
            </main>
        </div>
    );
}

export default TechnicianRequests;
