import { Route, Routes } from "react-router";
import Layout from "./components/Layout";
import PostList from "./components/PostList";
import CreatePost from "./components/CreatePost";
import About from "./components/About";
import Contact from "./components/Contact";
import Login from "./components/Login";
import Signup from "./components/Signup";
import NotFound from "./components/NotFound";

// Top-level route table mapping each URL path to its page component.
// All routes are nested inside the pathless <Route element={<Layout />}> so
// Sidebar, Header, and Footer render automatically on every page via <Outlet />
// without importing them in individual page components.
function App() {
  return (
    <Routes>
      {/* Pathless layout route: wraps whichever child route matches in <Layout /> */}
      <Route element={<Layout />}>
        {/* Home page displaying the list of posts */}
        <Route path="/" element={<PostList />} />
        <Route path="/create-post" element={<CreatePost />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        {/* Catch-all route for any unknown URL */}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;
