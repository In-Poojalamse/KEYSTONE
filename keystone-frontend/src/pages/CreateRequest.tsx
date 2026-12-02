
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function CreateRequest() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await api.post("/requests", {
        title,
        description,
        location,
      });

      navigate("/dashboard");
    } catch {
      setError("Unable to create request. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>KEYSTONE</h1>
        <h2>Create Service Request</h2>

        <form onSubmit={handleSubmit}>
          <label>Service Title</label>
          <input
            type="text"
            placeholder="Example: AC Repair"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            maxLength={150}
            required
          />

          <label>Description</label>
          <textarea
            placeholder="Describe your problem"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            maxLength={1000}
            required
          />

          <label>Location</label>
          <input
            type="text"
            placeholder="Enter your location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            required
          />

          {error && <p className="error-message">{error}</p>}

          <button type="submit" disabled={loading}>
            {loading ? "Submitting..." : "Submit Request"}
          </button>
        </form>

        <button type="button" onClick={() => navigate("/dashboard")}>
          Back to Dashboard
        </button>
      </div>
    </div>
  );
}

export default CreateRequest;
