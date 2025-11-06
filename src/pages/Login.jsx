import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    if (!username || !password) {
      alert("Enter username and password.");
      return;
    }

    const user = JSON.parse(localStorage.getItem(username));
    if (!user) {
      alert("User not found. Please signup.");
      return;
    }
    if (user.password !== password) {
      alert("Incorrect password.");
      return;
    }
    if (user.role === "teacher") navigate("/teacher");
    else navigate("/student");
  };

  return (
    <div className="page-container login-page">
      <div className="form-card">
        <h2>Login</h2>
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
        <button onClick={handleLogin} className="btn btn-blue">Login</button>
        <p style={{ marginTop: "15px" }}>
          Don't have an account?{" "}
          <Link to="/signup" className="link-text">Signup</Link>
        </p>
      </div>
    </div>
  );
}
