// A simple dummy "Contact" page component created to practice React Router child routes.
// When the user navigates to "/contact", React Router will render this component
// inside the <Outlet /> placeholder located in App.jsx.
const Contact = () => {
  return (
    // Use simple Bootstrap padding so the content matches the spacing of the other pages
    <div className="p-4">
      {/* Main page heading so it is easy to tell which route is currently active */}
      <h1>Contact Page</h1>

      {/* Short explanation showing how this page fits into the nested routing setup */}
      <p>
        This is a dummy Contact page. It is rendered inside App.jsx&apos;s{" "}
        <code>&lt;Outlet /&gt;</code> when you visit the <code>/contact</code>{" "}
        route.
      </p>
    </div>
  );
};

// Export the component as default so it can be imported in main.jsx and attached to a route
export default Contact;
