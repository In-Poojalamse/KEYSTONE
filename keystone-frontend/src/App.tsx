
import {
    BrowserRouter,
    Routes,
    Route,
    Navigate,
} from "react-router-dom";

import AdminRequests from "./pages/AdminRequests";
import TechnicianRequests from "./pages/TechnicianRequests";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import CreateRequest from "./pages/CreateRequest";

import "./App.css";

function ProtectedRoute({
                            children,
                        }: {
    children: React.ReactNode;
}) {
    const token = localStorage.getItem("token");

    return token ? children : <Navigate to="/login" replace />;
}

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route
                    path="/"
                    element={<Navigate to="/login" replace />}
                />

                <Route path="/login" element={<Login />} />

                <Route path="/register" element={<Register />} />

                <Route
                    path="/dashboard"
                    element={
                        <ProtectedRoute>
                            <Dashboard />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/create-request"
                    element={
                        <ProtectedRoute>
                            <CreateRequest />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin/requests"
                    element={
                        <ProtectedRoute>
                            <AdminRequests />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/technician/requests"
                    element={
                        <ProtectedRoute>
                            <TechnicianRequests />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="*"
                    element={<Navigate to="/login" replace />}
                />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
