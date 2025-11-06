import { Link } from "react-router-dom";

export default function Welcome() {
  return (
    <div className="page-container welcome-page">
      <h1>Welcome to Student Analytics</h1>
      <p>A smart way to track and improve student performance.</p>
      <div className="button-group">
        <Link to="/login" className="btn btn-blue">Login</Link>
        <Link to="/signup" className="btn btn-green">Signup</Link>
      </div>
    </div>
  );
}
