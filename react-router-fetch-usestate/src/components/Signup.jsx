// Import Link from "react-router" so users can switch to Login or return Home without reloading the page
import { Link } from "react-router";

// Dummy Signup page rendered inside Layout's <Outlet />.
// Because "/signup" is nested under <Route element={<Layout />}> in App.jsx,
// Sidebar, Header, and Footer are provided automatically without importing them here.
const Signup = () => {
  // Prevent the browser's default form submission so clicking "Sign Up" does not reload the page
  const handleDummySubmit = (event) => {
    event.preventDefault();
  };

  return (
    // Center the signup card inside the Layout's <Outlet /> area
    <div className="container py-5 d-flex align-items-center justify-content-center">
        <div
          className="card shadow-sm p-4"
          style={{ width: "100%", maxWidth: "400px" }}
        >
          <h2 className="mb-3 text-center">Sign Up</h2>
          <p className="text-muted text-center small mb-4">
            Dummy signup page (top-level route: <code>/signup</code>)
          </p>

          {/* Dummy form with full name, email, and password fields — no registration logic */}
          <form onSubmit={handleDummySubmit}>
            <div className="mb-3">
              <label htmlFor="signupName" className="form-label">
                Full Name
              </label>
              <input
                type="text"
                className="form-control"
                id="signupName"
                placeholder="Jane Doe"
              />
            </div>

            <div className="mb-3">
              <label htmlFor="signupEmail" className="form-label">
                Email address
              </label>
              <input
                type="email"
                className="form-control"
                id="signupEmail"
                placeholder="name@example.com"
              />
            </div>

            <div className="mb-3">
              <label htmlFor="signupPassword" className="form-label">
                Password
              </label>
              <input
                type="password"
                className="form-control"
                id="signupPassword"
                placeholder="Create a password"
              />
            </div>

            <button type="submit" className="btn btn-warning w-100 mb-3">
              Sign Up
            </button>
          </form>

          {/* Client-side links to switch to Login or go back to the main app layout */}
          <div className="text-center small">
            <p className="mb-1">
              Already have an account? <Link to="/login">Login</Link>
            </p>
            <Link to="/" className="text-secondary">
              Back to Home
            </Link>
          </div>
        </div>
      </div>
  );
};

// Export as default so App.jsx can attach this component to the "/signup" route
export default Signup;
