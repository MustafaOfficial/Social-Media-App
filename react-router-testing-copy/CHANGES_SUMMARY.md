# Changes Summary: Declarative Routing + React Query Migration

This document summarizes every change made in `react-router-testing-copy/` compared to your original project in `react-router/`, with commented code blocks explaining **what** changed and **why**.

---

## 1. Folder Structure & Architecture Overview

Your workspace (`f:\React JS\4-routerMethods-Loader-Action`) was organized into two separate project folders:

- `react-router/` — Your original app (`createBrowserRouter` + `loader` + `action`), untouched.
- `react-router-testing-copy/` — The migrated copy using `<BrowserRouter>` + `<Routes>` + `<Route element={<Layout />}>` + `@tanstack/react-query`.

### Old Pattern vs. New Pattern

| Concern                               | Original (`react-router/`)                                                                                 | Migrated (`react-router-testing-copy/`)                                                           |
| :------------------------------------ | :--------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------ |
| Router setup                          | `createBrowserRouter([...])` + `<RouterProvider />` in `main.jsx`                                          | `<BrowserRouter>` in `main.jsx` + `<Routes>` / `<Route>` in `App.jsx`                             |
| Shared layout (Header/Footer/Sidebar) | Rendered in `App.jsx`; `/login` & `/signup` were siblings outside `App` and imported `<Header />` manually | Extracted to `components/Layout.jsx`; **all** routes nested inside `<Route element={<Layout />}>` |
| Fetching posts (`/`)                  | Route `loader` + `useLoaderData()` + manual `dataFetched` boolean                                          | React Query `useQuery` with `staleTime: Infinity`                                                 |
| Creating a post (`/create-post`)      | `<Form method="POST">` + `createPostAction` + `useActionData()`                                            | Standard `<form onSubmit={...}>` + React Query `useMutation`                                      |
| Unknown URLs                          | No catch-all route                                                                                         | `<Route path="*" element={<NotFound />} />`                                                       |

---

## 2. Dependency Added (`package.json`)

Installed `@tanstack/react-query` (`^5.108.7`) in `react-router-testing-copy/package.json` to replace React Router's `loader` and `action` (which only work with data routers like `createBrowserRouter`).

```json
"dependencies": {
  "@tanstack/react-query": "^5.108.7",
  "bootstrap": "^5.3.8",
  "react": "^19.2.4",
  "react-dom": "^19.2.4",
  "react-router": "^8.5.3"
}
```

---

## 3. File-by-File Changes

### A. `src/main.jsx` (Rewritten)

**What changed & why:**

- Removed `createBrowserRouter`, `RouterProvider`, the route array, the inline `loader` fetch, and the `dataFetched` flag.
- Created a single `QueryClient` and wrapped the app in `<QueryClientProvider>` so any component can call `useQuery` and `useMutation`.
- Wrapped `<App />` in `<BrowserRouter>` so `<Routes>` and `<Route>` work inside `App.jsx`.

```jsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import "./index.css";
import App from "./App.jsx";
import ContextProvider from "./components/Store/context.jsx";

// Create a single QueryClient instance for the entire app.
// QueryClient manages React Query's in-memory cache, background refetching,
// and deduplication for all useQuery and useMutation hooks.
const queryClient = new QueryClient();

// Mount the root React tree into the #root div in index.html.
// 1. QueryClientProvider makes `queryClient` available to every component so
//    useQuery / useMutation work anywhere in the app.
// 2. BrowserRouter connects React Router to the browser's History API so
//    <Routes>, <Route>, <Link>, and useNavigate() work without full page reloads.
// 3. ContextProvider wraps <App /> so all pages can read/update shared post state.
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <ContextProvider>
          <App />
        </ContextProvider>
      </BrowserRouter>
    </QueryClientProvider>
  </StrictMode>,
);
```

---

### B. `src/components/Layout.jsx` (New File)

**What changed & why:**

- Moved `Sidebar`, `Header`, `<Outlet />`, `Footer`, and `selectedTab` state out of `App.jsx` into a dedicated `Layout` component.
- Because `Header`, `Footer`, and `Sidebar` are imported **once** here, individual pages no longer need to import them.

```jsx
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

        {/* <Outlet /> is a placeholder where React Router renders whichever child <Route> matches the current URL */}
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
```

---

### C. `src/components/NotFound.jsx` (New File)

**What changed & why:**

- Added a simple 404 fallback component rendered for any unknown URL (`path="*"`).
- Uses `<Link to="/">` for client-side navigation back to Home.

```jsx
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
```

---

### D. `src/App.jsx` (Rewritten)

**What changed & why:**

- Replaced the old layout markup (moved to `Layout.jsx`) with a declarative `<Routes>` table.
- Wrapped every route inside a **pathless layout route** (`<Route element={<Layout />}>`) so `Sidebar`, `Header`, and `Footer` render on every page, including `/login`, `/signup`, and `*` (`NotFound`).

```jsx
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

        {/* Form page to create a new post */}
        <Route path="/create-post" element={<CreatePost />} />

        {/* Static info pages */}
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        {/* Authentication pages (also inside Layout per our plan) */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Catch-all route for any unknown URL */}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;
```

---

### E. `src/components/PostList.jsx` (Updated)

**What changed & why:**

- Removed `useLoaderData()` (which only works with `createBrowserRouter`).
- Added `fetchPostsFromApi()` + `useQuery({ queryKey: ["posts"], queryFn: fetchPostsFromApi, staleTime: Infinity })`.
- Synced fetched posts into `postsContext` (`setAllCards`) only when `allCards.length === 0` so local creates/deletes in context are not overwritten when navigating back to `/`.
- Added loading (`isPending`) and error (`isError`) UI states.

```jsx
import { useContext, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import Postcard from "./Postcard";
import { postsContext } from "./Store/context";

// Fetcher function passed to React Query's useQuery.
// Throws an error if the HTTP response is not OK so React Query can expose `isError`.
async function fetchPostsFromApi() {
  const res = await fetch("https://dummyjson.com/posts");
  if (!res.ok) {
    throw new Error("Failed to fetch posts");
  }
  const data = await res.json();
  return data.posts;
}

const PostList = () => {
  // Read shared post list and actions from postsContext
  const { deletePost, allCards, setAllCards } = useContext(postsContext);

  // Use React Query's useQuery instead of React Router's useLoaderData.
  // - queryKey: ["posts"] uniquely identifies this cached dataset.
  // - queryFn: runs fetchPostsFromApi to load posts from dummyjson.com.
  // - staleTime: Infinity keeps the cached result fresh so navigating away and
  //   back does not trigger unnecessary refetches (replacing the old dataFetched flag).
  const { data, isPending, isError, error } = useQuery({
    queryKey: ["posts"],
    queryFn: fetchPostsFromApi,
    staleTime: Infinity,
  });

  // Sync React Query's fetched posts into postsContext the first time posts load.
  // Checking `allCards.length === 0` ensures we do not overwrite posts the user
  // added or deleted locally in context when navigating back to "/".
  useEffect(() => {
    if (data && data.length > 0 && allCards.length === 0) {
      setAllCards(data);
    }
  }, [data, allCards.length, setAllCards]);

  // Show a simple loading state while the initial request is in flight
  if (isPending && allCards.length === 0) {
    return <h2 className="text-center my-4">Loading posts...</h2>;
  }

  // Show an error message if the API request failed and we have no posts to display
  if (isError && allCards.length === 0) {
    return (
      <div className="alert alert-danger m-3" role="alert">
        Error loading posts: {error.message}
      </div>
    );
  }

  return (
    <>
      {allCards.map((card) => {
        return (
          <Postcard
            key={card.id}
            id={card.id}
            title={card.title}
            content={card.body}
            reactions={
              card.reactions && typeof card.reactions !== "object"
                ? Number(card.reactions)
                : Number(card.reactions?.likes ?? 0) +
                  Number(card.reactions?.dislikes ?? 0)
            }
            tags={card.tags}
            deletePost={deletePost}
          />
        );
      })}
    </>
  );
};

export default PostList;
```

---

### F. `src/components/CreatePost.jsx` (Updated)

**What changed & why:**

- Removed React Router's `<Form>`, `useActionData()`, and exported `createPostAction` (data-router features).
- Replaced them with a standard `<form onSubmit={handleSubmit}>` and React Query's `useMutation`.
- On success (`onSuccess`), appends the created post to `postsContext` and navigates back to `/`.
- Disables the submit button while `isPending` and displays an alert if `isError`.

```jsx
import { useContext } from "react";
import { useNavigate } from "react-router";
import { useMutation } from "@tanstack/react-query";
import { postsContext } from "./Store/context";

// API helper passed to useMutation's mutationFn.
// Sends the new post to dummyjson.com and returns the created post object.
async function createPostOnApi(postData) {
  const res = await fetch("https://dummyjson.com/posts/add", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(postData),
  });

  if (!res.ok) {
    throw new Error("Failed to create post");
  }

  return res.json();
}

const CreatePost = () => {
  const navigate = useNavigate();
  const { setAllCards } = useContext(postsContext);

  // React Query's useMutation replaces React Router's <Form> + createPostAction.
  // - mutationFn: sends the POST request when we call createPostMutation.mutate(postData).
  // - onSuccess: runs automatically after the POST succeeds, adds the new post to
  //   postsContext, and navigates back to "/" so the user sees it immediately.
  const createPostMutation = useMutation({
    mutationFn: createPostOnApi,
    onSuccess: (newPostData) => {
      setAllCards((previousState) => [
        ...previousState,
        {
          id: newPostData.id,
          title: newPostData.title,
          body: newPostData.body,
          reactions: newPostData.reactions,
          tags: newPostData.tags,
        },
      ]);
      navigate("/");
    },
  });

  // Standard HTML form submit handler (no data-router action needed).
  function handleSubmit(e) {
    // Prevent the browser from doing a full-page reload on form submit
    e.preventDefault();

    // Read all named inputs from the submitted <form> element
    const formData = new FormData(e.target);
    const rawTags = formData.get("tags") || "";

    const postData = {
      userId: formData.get("id"),
      title: formData.get("title"),
      body: formData.get("content"),
      reactions: formData.get("reactions"),
      // Split space-separated tags into an array, ignoring empty strings
      tags: rawTags.trim() ? rawTags.trim().split(/\s+/) : [],
    };

    // Trigger the React Query mutation
    createPostMutation.mutate(postData);
  }

  return (
    <div>
      {/* Plain <form> with onSubmit replaces React Router's <Form method="POST"> */}
      <form className="creatpost" onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="postId" className="form-label">
            User ID
          </label>
          <input
            type="text"
            className="form-control"
            id="postId"
            name="id"
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="postTitle" className="form-label">
            Title
          </label>
          <input
            type="text"
            className="form-control"
            id="postTitle"
            name="title"
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="postContent" className="form-label">
            Content
          </label>
          <input
            type="text"
            className="form-control"
            id="postContent"
            name="content"
            style={{ height: "50px" }}
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="postReactions" className="form-label">
            Reactions
          </label>
          <input
            type="number"
            className="form-control"
            id="postReactions"
            name="reactions"
          />
        </div>

        <div className="mb-3">
          <label htmlFor="postTags" className="form-label">
            Tags
          </label>
          <input
            type="text"
            className="form-control"
            id="postTags"
            name="tags"
          />
        </div>

        {/* Show an inline error if the POST request fails */}
        {createPostMutation.isError && (
          <div className="alert alert-danger" role="alert">
            Error creating post: {createPostMutation.error.message}
          </div>
        )}

        {/* Disable the button while the request is in progress to avoid duplicate submits */}
        <button
          type="submit"
          className="btn btn-primary"
          disabled={createPostMutation.isPending}
        >
          {createPostMutation.isPending ? "Submitting..." : "Submit"}
        </button>
      </form>
    </div>
  );
};

export default CreatePost;
```

---

### G. `src/components/Login.jsx` & `src/components/Signup.jsx` (Cleanup)

**What changed & why:**

- Previously, both components imported and rendered `<Header />` manually because they were outside `App`'s layout.
- Now that `/login` and `/signup` are nested inside `<Route element={<Layout />}>`, `<Layout />` renders `Header`, `Sidebar`, and `Footer` automatically.
- Removed `import Header from "./Header";` and `<Header />` from both files (preventing a double header), changed `min-vh-100` to `py-5` so the card sits cleanly between the shared Header and Footer, and removed a stray `// Center the signup card...` line that was rendering as visible text in `Signup.jsx`.

```jsx
// Example of the cleanup applied to both Login.jsx and Signup.jsx:
import { Link } from "react-router";
// Removed: import Header from "./Header";  <-- Layout.jsx renders Header for every route

const Login = () => {
  const handleDummySubmit = (event) => {
    event.preventDefault();
  };

  return (
    // Removed: <> and <Header /> wrapper
    // Switched min-vh-100 -> py-5 so the card fits naturally inside Layout's <Outlet />
    <div className="container py-5 d-flex align-items-center justify-content-center">
      {/* ...existing login card form & links... */}
    </div>
  );
};

export default Login;
```
