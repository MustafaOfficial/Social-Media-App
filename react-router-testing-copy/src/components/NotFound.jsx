import { Link } from "react-router";

// Fallback page rendered by <Route path="*" /> whenever the user visits a URL
// that does not match any defined route in App.jsx.
function NotFound() {
  return (
    <div className="text-center py-5">
      <h1 className="display-4">404</h1>
      <p className="lead">The page you are looking for does not exist.</p>

      {/* Use React Router's <Link> instead of <a> so returning Home does a
          client-side navigation without reloading the browser */}
      <Link to="/" className="btn btn-primary mt-2">
        Back to Home
      </Link>
    </div>
  );
}

export default NotFound;
