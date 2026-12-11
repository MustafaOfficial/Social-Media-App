import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import ContextProvider from "./components/Store/context.jsx";
// Import routing helpers directly from "react-router" (unified package in v7+) in stead of "react-router-dom" introduces in v6 for web specific features
import { createBrowserRouter, RouterProvider } from "react-router";
import PostList from "./components/PostList.jsx";
import CreatePost, { createPostAction } from "./components/CreatePost.jsx";
// Import the two dummy page components so we can connect them to child routes below
import About from "./components/About.jsx";
import Contact from "./components/Contact.jsx";
// Import standalone auth pages so they can be registered as top-level routes outside App
import Login from "./components/Login.jsx";
import Signup from "./components/Signup.jsx";

let dataFetched = false;
const router = createBrowserRouter([
  {
    path: "/",
    element: <App></App>,
    children: [
      {
        path: "/",
        element: <PostList></PostList>,
        loader: () => {
          if (!dataFetched) {
            console.log("Fetch Started");
            return fetch("https://dummyjson.com/posts")
              .then((res) => res.json())
              .then((data) => {
                console.log(data.posts);

                console.log("Data Fetched");
                dataFetched = true;
                return data.posts;
              })
              .catch((err) => {
                if (err.name !== "AbortError") {
                  console.error("Fetch failed:", err);
                }
                return [];
              });
          } else {
            console.log("Already Fetched");
            return [];
          }
        },
        //
        //
      },
      {
        path: "create-post",
        element: <CreatePost />,
        action: createPostAction,
      },
      // Child route for "/about" — relative to the parent "/" route,
      // so React Router renders <About /> inside App's <Outlet /> when visiting "/about"
      {
        path: "about",
        element: <About />,
      },
      // Child route for "/contact" — relative to the parent "/" route,
      // so React Router renders <Contact /> inside App's <Outlet /> when visiting "/contact"
      {
        path: "contact",
        element: <Contact />,
      },
    ],
  },
  // Top-level route for "/login" — sibling of "/" (not in children),
  // so it renders <Login /> directly without App's Sidebar, Header, or Footer
  {
    path: "/login",
    element: <Login />,
  },
  // Top-level route for "/signup" — sibling of "/" (not in children),
  // so it renders <Signup /> directly without App's Sidebar, Header, or Footer
  {
    path: "/signup",
    element: <Signup />,
  },
]);

createRoot(document.getElementById("root")).render(
  // <StrictMode>
  <ContextProvider>
    <RouterProvider router={router} />
  </ContextProvider>,
  // </StrictMode>,
);
