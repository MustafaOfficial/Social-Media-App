// A simple dummy "About" page component created to practice React Router child routes.
// When the user navigates to "/about", React Router will render this component
// inside the <Outlet /> placeholder located in App.jsx.
const About = () => {
  return (
    // Use simple Bootstrap padding so the content has comfortable spacing inside the layout
    <div className="p-4">
      {/* Main page heading so it is easy to tell which route is currently active */}
      <h1>About Page</h1>

      {/* Short explanation showing how this page fits into the nested routing setup */}
      <p>
        This is a dummy About page. It is rendered inside App.jsx&apos;s{" "}
        <code>&lt;Outlet /&gt;</code> when you visit the <code>/about</code>{" "}
        route.
      </p>
    </div>
  );
};

// Export the component as default so it can be imported in main.jsx and attached to a route
export default About;
