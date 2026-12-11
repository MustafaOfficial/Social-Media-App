// Import Link from "react-router" so users can switch to Signup or return Home without reloading the page
import { Link } from "react-router";
import Header from "./Header";

// Simple standalone dummy Login page.
// Because "/login" is registered as a top-level route in main.jsx (outside App's children),
// this page renders on its own without the Sidebar, Header, or Footer.
const Login = () => {
  // Prevent the browser's default form submission so clicking "Login" does not reload the page
  const handleDummySubmit = (event) => {
    event.preventDefault();
  };

  return (
    // Center the login card vertically and horizontally across the full viewport height
    <>
      <Header />
      <div className="container min-vh-100 d-flex align-items-center justify-content-center">
        <div
          className="card shadow-sm p-4"
          style={{ width: "100%", maxWidth: "400px" }}
        >
          <h2 className="mb-3 text-center">Login</h2>
          <p className="text-muted text-center small mb-4">
            Dummy login page (top-level route: <code>/login</code>)
          </p>

          {/* Dummy form with email and password fields — no authentication logic */}
          <form onSubmit={handleDummySubmit}>
            <div className="mb-3">
              <label htmlFor="loginEmail" className="form-label">
                Email address
              </label>
              <input
                type="email"
                className="form-control"
                id="loginEmail"
                placeholder="name@example.com"
              />
            </div>

            <div className="mb-3">
              <label htmlFor="loginPassword" className="form-label">
                Password
              </label>
              <input
                type="password"
                className="form-control"
                id="loginPassword"
                placeholder="Enter password"
              />
            </div>

            <button type="submit" className="btn btn-primary w-100 mb-3">
              Login
            </button>
          </form>

          {/* Client-side links to switch to Signup or go back to the main app layout */}
          <div className="text-center small">
            <p className="mb-1">
              Don&apos;t have an account? <Link to="/signup">Sign up</Link>
            </p>
            <Link to="/" className="text-secondary">
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

// Export as default so main.jsx can import and attach this component to the "/login" route
export default Login;
