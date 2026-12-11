import React from "react";
// Import Link from "react-router" so the Header Login and Sign-up buttons
// navigate to /login and /signup on the client side without reloading the page
import { Link } from "react-router";

const Header = () => {
  return (
    <div>
      <header className="p-3 text-bg-dark header">
        {" "}
        <div className="container">
          {" "}
          <div className="d-flex flex-wrap align-items-center justify-content-center justify-content-lg-start">
            {" "}
            <a
              href="/"
              className="d-flex align-items-center mb-2 mb-lg-0 text-white text-decoration-none"
            >
              {" "}
              <svg
                className="bi me-2"
                width="40"
                height="32"
                role="img"
                aria-label="Bootstrap"
              >
                <use xlinkHref="#bootstrap"></use>
              </svg>{" "}
            </a>{" "}
            <ul className="nav col-12 col-lg-auto me-lg-auto mb-2 justify-content-center mb-md-0">
              {" "}
              <li>
                <Link to="/" className="nav-link px-2 text-secondary">
                  Home
                </Link>
              </li>{" "}
              <li>
                <a href="#" className="nav-link px-2 text-white">
                  Features
                </a>
              </li>{" "}
              <li>
                <a href="#" className="nav-link px-2 text-white">
                  Pricing
                </a>
              </li>{" "}
              <li>
                <a href="#" className="nav-link px-2 text-white">
                  FAQs
                </a>
              </li>{" "}
              <li>
                <a href="#" className="nav-link px-2 text-white">
                  About
                </a>
              </li>{" "}
            </ul>{" "}
            <form
              className="col-12 col-lg-auto mb-3 mb-lg-0 me-lg-3"
              role="search"
            >
              {" "}
              <input
                type="search"
                className="form-control form-control-dark text-bg-dark"
                placeholder="Search..."
                aria-label="Search"
              />{" "}
            </form>{" "}
            {/* Use React Router <Link> styled as Bootstrap buttons so clicking Login or Sign-up navigates without a page reload */}
            <div className="text-end">
              {" "}
              <Link to="/login" className="btn btn-outline-light me-2">
                Login
              </Link>{" "}
              <Link to="/signup" className="btn btn-warning">
                Sign-up
              </Link>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </header>
    </div>
  );
};

export default Header;
