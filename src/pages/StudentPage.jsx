import { useNavigate } from "react-router-dom";

export default function StudentPage() {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/");
  };

  return (
    <div className="page-container student-page">
      <div className="info-card">
        <h2>Student Dashboard</h2>
        <p>Here students can view their performance reports and track progress.</p>
        <button onClick={handleLogout} className="btn btn-red" style={{ marginTop: "20px" }}>
          Logout
        </button>
      </div>
    </div>
  );
}
