import { useState } from "react";
import { Outlet } from "react-router";
import "bootstrap/dist/css/bootstrap.min.css";
import "../App.css";
import Header from "./Header";
import Footer from "./Footer";
import Sidebar from "./Sidebar";

// Shared page shell rendered once for every nested route inside <Route element={<Layout />}>.
// By placing Sidebar, Header, and Footer here, individual pages (PostList, CreatePost,
// About, Contact, Login, Signup, etc.) do not need to import or render them repeatedly.
function Layout() {
  // Tracks which sidebar tab is currently highlighted
  const [selectedTab, setSelectedTab] = useState("home");

  return (
    <div className="main-container">
      {/* Persistent left sidebar */}
      <Sidebar selectedTab={selectedTab} setSelectedTab={setSelectedTab} />

      <div className="content">
        {/* Persistent top header */}
        <Header />

        {/* <Outlet /> is a placeholder where React Router renders whichever child
            <Route> matches the current URL */}
        <div className="postContainer">
          <Outlet />
        </div>

        {/* Persistent bottom footer */}
        <Footer />
      </div>
    </div>
  );
}

export default Layout;
