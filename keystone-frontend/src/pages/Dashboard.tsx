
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

function Dashboard() {
  const navigate = useNavigate();

  const [requests, setRequests] = useState<ServiceRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const storedUser = localStorage.getItem("user");
  const currentUser = storedUser ? JSON.parse(storedUser) : {};
  const userName = currentUser.fullName || "Administrator";
  const userRole = currentUser.role || "ADMIN";

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const response = await api.get("/requests");
        setRequests(Array.isArray(response.data) ? response.data : []);
      } catch {
        setError("Unable to load service requests.");
      } finally {
        setLoading(false);
      }
    };

    fetchRequests();
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const pending = requests.filter(
      (r) => r.status?.toUpperCase() === "PENDING"
  ).length;

  const assigned = requests.filter(
      (r) => r.status?.toUpperCase() === "ASSIGNED"
  ).length;

  const completed = requests.filter(
      (r) => r.status?.toUpperCase() === "COMPLETED"
  ).length;

  const inProgress = requests.filter(
      (r) => r.status?.toUpperCase() === "IN_PROGRESS"
  ).length;

  const getPercent = (count: number) =>
      requests.length === 0
          ? 0
          : Math.round((count / requests.length) * 100);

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

          <button className="sidebar-link active">
            <span>▦</span> Dashboard
          </button>

          {userRole === "ADMIN" && (
              <button
                  className="sidebar-link"
                  onClick={() => navigate("/admin/requests")}
              >
                <span>▤</span> Manage Requests
              </button>
          )}

          <button
              className="sidebar-link"
              onClick={() => navigate("/create-request")}
          >
            <span>＋</span> New Request
          </button>

          <div className="sidebar-bottom">
            <div className="sidebar-profile">
              <div className="profile-avatar">
                {userName.charAt(0).toUpperCase()}
              </div>
              <div>
                <strong>{userName}</strong>
                <span>{userRole}</span>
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
              <span className="breadcrumb">Workspace / Dashboard</span>
              <h2>Overview</h2>
            </div>

            <div className="topbar-right">
              <div className="online-indicator">
                <span></span> System Dashboard
              </div>
              <div className="topbar-avatar">
                {userName.charAt(0).toUpperCase()}
              </div>
            </div>
          </header>

          <section className="dashboard-body">
            <div className="welcome-section">
              <div>
              <span className="welcome-label">
                {userRole} PANEL
              </span>
                <h1>Welcome back, {userName.split(" ")[0]}! 👋</h1>
                <p>
                  Here's what's happening with your service operations today.
                </p>
              </div>

              <button
                  className="primary-action"
                  onClick={() => navigate("/create-request")}
              >
                ＋ Create Request
              </button>
            </div>

            {error && <div className="dashboard-error">{error}</div>}

            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-top">
                  <span>Total Requests</span>
                  <div className="stat-icon icon-blue">▤</div>
                </div>
                <h2>{loading ? "..." : requests.length}</h2>
                <p>All service requests</p>
              </div>

              <div className="stat-card">
                <div className="stat-top">
                  <span>Pending Requests</span>
                  <div className="stat-icon icon-orange">◷</div>
                </div>
                <h2>{loading ? "..." : pending}</h2>
                <p>Awaiting assignment</p>
              </div>

              <div className="stat-card">
                <div className="stat-top">
                  <span>Assigned Requests</span>
                  <div className="stat-icon icon-purple">♙</div>
                </div>
                <h2>{loading ? "..." : assigned}</h2>
                <p>Currently assigned</p>
              </div>

              <div className="stat-card">
                <div className="stat-top">
                  <span>Completed Requests</span>
                  <div className="stat-icon icon-green">✓</div>
                </div>
                <h2>{loading ? "..." : completed}</h2>
                <p>Successfully completed</p>
              </div>
            </div>

            <section className="analytics-panel">
              <div className="panel-header">
                <div>
                  <h2>Service Analytics</h2>
                  <p>Current distribution of service requests by status</p>
                </div>
                <span className="analytics-label">LIVE DATA</span>
              </div>

              {loading ? (
                  <div className="empty-state">Loading analytics...</div>
              ) : (
                  <div className="analytics-content">
                    <div className="analytics-summary">
                      <h3>{requests.length}</h3>
                      <p>Total service requests</p>
                    </div>

                    <div className="analytics-bars">
                      <div className="analytics-item">
                        <div className="analytics-item-heading">
                          <span>Pending</span>
                          <strong>{pending} ({getPercent(pending)}%)</strong>
                        </div>
                        <div className="analytics-track">
                          <div
                              className="analytics-fill fill-pending"
                              style={{ width: `${getPercent(pending)}%` }}
                          />
                        </div>
                      </div>

                      <div className="analytics-item">
                        <div className="analytics-item-heading">
                          <span>Assigned</span>
                          <strong>{assigned} ({getPercent(assigned)}%)</strong>
                        </div>
                        <div className="analytics-track">
                          <div
                              className="analytics-fill fill-assigned"
                              style={{ width: `${getPercent(assigned)}%` }}
                          />
                        </div>
                      </div>

                      <div className="analytics-item">
                        <div className="analytics-item-heading">
                          <span>In Progress</span>
                          <strong>{inProgress} ({getPercent(inProgress)}%)</strong>
                        </div>
                        <div className="analytics-track">
                          <div
                              className="analytics-fill fill-progress"
                              style={{ width: `${getPercent(inProgress)}%` }}
                          />
                        </div>
                      </div>

                      <div className="analytics-item">
                        <div className="analytics-item-heading">
                          <span>Completed</span>
                          <strong>{completed} ({getPercent(completed)}%)</strong>
                        </div>
                        <div className="analytics-track">
                          <div
                              className="analytics-fill fill-completed"
                              style={{ width: `${getPercent(completed)}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
              )}
            </section>

            <section className="requests-panel">
              <div className="panel-header">
                <div>
                  <h2>Recent Service Requests</h2>
                  <p>Overview of your latest service activities</p>
                </div>

                <button
                    className="outline-action"
                    onClick={() => navigate("/create-request")}
                >
                  + New Request
                </button>
              </div>

              {loading ? (
                  <div className="empty-state">Loading service requests...</div>
              ) : error ? (
                  <div className="empty-state">
                    Requests could not be loaded.
                  </div>
              ) : requests.length === 0 ? (
                  <div className="empty-state">
                    <div className="empty-icon">▤</div>
                    <h3>No service requests yet</h3>
                    <p>Create your first request to get started.</p>
                    <button
                        className="primary-action"
                        onClick={() => navigate("/create-request")}
                    >
                      Create First Request
                    </button>
                  </div>
              ) : (
                  <div className="table-wrapper">
                    <table className="requests-table">
                      <thead>
                      <tr>
                        <th>REQUEST</th>
                        <th>LOCATION</th>
                        <th>CREATED</th>
                        <th>STATUS</th>
                      </tr>
                      </thead>

                      <tbody>
                      {requests.slice(0, 8).map((request) => (
                          <tr key={request.id}>
                            <td>
                              <div className="request-title">
                                <strong>{request.title}</strong>
                                <span>Request #{request.id}</span>
                              </div>
                            </td>

                            <td>{request.location}</td>

                            <td>
                              {request.createdAt
                                  ? new Date(request.createdAt).toLocaleDateString()
                                  : "—"}
                            </td>

                            <td>
                          <span
                              className={`status-badge ${getStatusClass(
                                  request.status
                              )}`}
                          >
                            {request.status?.replace("_", " ") || "UNKNOWN"}
                          </span>
                            </td>
                          </tr>
                      ))}
                      </tbody>
                    </table>
                  </div>
              )}
            </section>

            <footer className="dashboard-footer">
              <span>© 2026 KEYSTONE Field Service Management</span>
              <span>Built for smarter service operations.</span>
            </footer>
          </section>
        </main>
      </div>
  );
}

export default Dashboard;
