import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Signup() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole] = useState("student");

  const handleSignup = () => {
    if (!username || !password) {
      alert("Username and password are required.");
      return;
    }
    if (password !== confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    
    localStorage.setItem(
      username,
      JSON.stringify({ password, role })
    );

    alert("Signup successful! Please login.");
    navigate("/login");
  };

  return (
    <div className="page-container signup-page">
      <div className="form-card">
        <h2>Signup</h2>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <input
          type="password"
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />
        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="student">Student</option>
          <option value="teacher">Teacher</option>
        </select>
        <button className="btn btn-green" onClick={handleSignup}>Signup</button>
        <p>
          Already have an account?{" "}
          <Link to="/login" className="link-text">Login</Link>
        </p>
      </div>
    </div>
  );
}
