# Changes Summary: TanStack Query to `fetch()` + `useState` Migration

This document summarizes every change made in `react-router-fetch-usestate/` compared to `react-router-testing-copy/`, with commented code blocks explaining **what** changed and **why**.

---

## 1. Folder Structure & Architecture Overview

Your workspace (`f:\React JS\4-routerMethods-Loader-Action`) now contains three project folders:

- `react-router/` — Original app (`createBrowserRouter` + `loader` + `action`), untouched.
- `react-router-testing-copy/` — Declarative routing (`<BrowserRouter>` + `<Routes>` + `<Route element={<Layout />}>`) + `@tanstack/react-query`, untouched.
- `react-router-fetch-usestate/` — New copy using declarative routing + plain `fetch()` + `useState` (copied excluding `node_modules/`, `dist/`, and the old `CHANGES_SUMMARY.md`).

### Old Pattern vs. New Pattern

| Concern | Old (`react-router-testing-copy/`) | New (`react-router-fetch-usestate/`) |
| :------ | :--------------------------------- | :----------------------------------- |
| Query / Provider setup | `QueryClient` + `<QueryClientProvider>` in `main.jsx` | Removed; `<BrowserRouter>` + `<ContextProvider>` only |
| Fetching posts (`/`) | `useQuery` in `PostList.jsx` + sync `useEffect` into `postsContext` | Centralized `fetch()` + `useEffect` + `AbortController` + `allCards`/`loading`/`error` `useState` in `ContextProvider` |
| Keeping posts across navigation | `useQuery` with `staleTime: Infinity` + `allCards.length === 0` guard | `ContextProvider` wraps `<App />` in `main.jsx`, so state persists in memory across route changes |
| Creating a post (`/create-post`) | `FormData(e.target)` + `useMutation` with `isPending`/`isError` | Controlled `useState` inputs (`userId`, `title`, `content`, `reactions`, `tags`) + plain `async handleSubmit` with `fetch()` `POST` |
| Dependencies | `@tanstack/react-query: ^5.108.7` | Removed; `npm install` regenerated clean `node_modules/` and `package-lock.json` |
| Progress tracking | `CHANGES_SUMMARY.md` | Fresh `IMPLEMENTATION_PLAN.md` with all 7 steps marked `- [✅]` |

---

## 2. Dependency Removed (`package.json`)

Removed `"@tanstack/react-query": "^5.108.7"` from `react-router-fetch-usestate/package.json` and ran `npm install` to regenerate `node_modules/` and `package-lock.json`.

```json
"dependencies": {
  "bootstrap": "^5.3.8",
  "react": "^19.2.4",
  "react-dom": "^19.2.4",
  "react-router": "^8.5.3"
}
```

---

## 3. File-by-File Changes

### A. `src/main.jsx` (Updated)

**What changed & why:**

- Removed `QueryClient`, `QueryClientProvider`, and the `@tanstack/react-query` import.
- Kept `<StrictMode>`, `<BrowserRouter>`, `<ContextProvider>`, and `<App />` so posts are fetched once at the root and persist across route navigation.

```jsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import "./index.css";
import App from "./App.jsx";
import ContextProvider from "./components/Store/context.jsx";

// Mount the root React tree into the #root div in index.html.
// 1. BrowserRouter connects React Router to the browser's History API so
//    <Routes>, <Route>, <Link>, and useNavigate() work without full page reloads.
// 2. ContextProvider wraps <App /> at the root so posts are fetched once when the
//    app loads and stay in memory as the user navigates between pages.
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <ContextProvider>
        <App />
      </ContextProvider>
    </BrowserRouter>
  </StrictMode>,
);
```

---

### B. `src/components/Store/context.jsx` (Rewritten)

**What changed & why:**

- Removed the unused commented-out `fetchPosts` stub and `fetching` state.
- Centralized `allCards` (`[]`), `loading` (`true` initially so no synchronous `setLoading(true)` is needed in `useEffect`, satisfying `react-hooks/set-state-in-effect`), and `error` (`null`) using `useState`.
- Added a mount `useEffect` calling `fetch("https://dummyjson.com/posts", { signal: controller.signal })` with `AbortController` cleanup and `if (!controller.signal.aborted)` in `finally` to handle React 19 `<StrictMode>`'s double mount/unmount cleanly.
- Updated `deletePost(postID)` to use a functional `setAllCards` updater.
- Exposed `{ allCards, setAllCards, deletePost, loading, error }` via `postsContext.Provider`.

```jsx
import { createContext, useEffect, useState } from "react";

// Shared context so any component (PostList, CreatePost, etc.) can read or update posts
export const postsContext = createContext();

const ContextProvider = ({ children }) => {
  // Holds the list of posts currently displayed in the app
  const [allCards, setAllCards] = useState([]);

  // Tracks whether the initial GET request is still in progress.
  // Initialized to true so we don't need to call setLoading(true) inside useEffect.
  const [loading, setLoading] = useState(true);

  // Holds an error message string if fetching posts fails, or null when everything is ok
  const [error, setError] = useState(null);

  // Fetch posts once when ContextProvider mounts.
  // Because ContextProvider wraps the entire app in main.jsx, the fetched posts
  // stay in memory when navigating between routes (e.g. "/" <-> "/create-post"),
  // so locally created or deleted posts are preserved.
  useEffect(() => {
    // AbortController cancels the in-flight request if the component unmounts
    // (for example, during React 19 StrictMode's extra development mount/unmount cycle)
    const controller = new AbortController();

    async function loadPosts() {
      try {
        const res = await fetch("https://dummyjson.com/posts", {
          signal: controller.signal,
        });

        // fetch() only rejects on network errors, so check res.ok for HTTP errors
        if (!res.ok) {
          throw new Error("Failed to fetch posts");
        }

        const data = await res.json();
        setAllCards(data.posts);
        setError(null);
      } catch (err) {
        // Ignore AbortError because it means cleanup intentionally cancelled the request
        if (err.name !== "AbortError") {
          setError(err.message || "Failed to fetch posts");
        }
      } finally {
        // Only clear loading if this effect run was not aborted by StrictMode cleanup
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadPosts();

    // Cleanup function runs on unmount to cancel any pending fetch request
    return () => controller.abort();
  }, []);

  // Remove a post by ID from local state using a functional update
  function deletePost(postID) {
    setAllCards((previousPosts) =>
      previousPosts.filter((post) => post.id !== postID),
    );
  }

  return (
    <postsContext.Provider
      value={{ allCards, setAllCards, deletePost, loading, error }}
    >
      {children}
    </postsContext.Provider>
  );
};

export default ContextProvider;
```

---

### C. `src/components/PostList.jsx` (Updated)

**What changed & why:**

- Removed `useQuery`, `@tanstack/react-query` import, `fetchPostsFromApi`, and the `useEffect` that synced React Query data into context.
- Reads `{ deletePost, allCards, loading, error }` directly from `postsContext`.
- Renders loading state (`loading && allCards.length === 0`), error alert (`error && allCards.length === 0`), and the `<Postcard>` list (preserving `reactions` handling for both `{ likes, dislikes }` objects and plain numbers/strings).

```jsx
import { useContext } from "react";
import Postcard from "./Postcard";
import { postsContext } from "./Store/context";

const PostList = () => {
  // Read shared posts, loading/error states, and deletePost action from postsContext
  const { deletePost, allCards, loading, error } = useContext(postsContext);

  // Show a loading indicator while the initial fetch() in ContextProvider is running
  if (loading && allCards.length === 0) {
    return <h2 className="text-center my-4">Loading posts...</h2>;
  }

  // Show an error alert if the fetch() request failed and there are no posts to display
  if (error && allCards.length === 0) {
    return (
      <div className="alert alert-danger m-3" role="alert">
        Error loading posts: {error}
      </div>
    );
  }

  // Render a Postcard for every post stored in postsContext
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
              // DummyJSON returns reactions as { likes, dislikes }, while newly created
              // posts may store reactions as a plain number/string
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

### D. `src/components/CreatePost.jsx` (Updated)

**What changed & why:**

- Removed `useMutation`, `@tanstack/react-query` import, `createPostOnApi`, and `FormData` reading.
- Converted all 5 form inputs (`userId`, `title`, `content`, `reactions`, `tags`) into controlled `useState("")` fields (`value` + `onChange`) without `isSubmitting` or `error` state.
- Replaced `createPostMutation.mutate(...)` with `async handleSubmit` using plain `fetch("https://dummyjson.com/posts/add", { method: "POST", ... })`, appending the returned post to `allCards` via `setAllCards`, and calling `navigate("/")`.

```jsx
import { useContext, useState } from "react";
import { useNavigate } from "react-router";
import { postsContext } from "./Store/context";

const CreatePost = () => {
  const navigate = useNavigate();
  const { setAllCards } = useContext(postsContext);

  // Controlled useState values for each input field in the form.
  // React state is the single source of truth for what the user types.
  const [userId, setUserId] = useState("");
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [reactions, setReactions] = useState("");
  const [tags, setTags] = useState("");

  // Standard HTML form submit handler using plain fetch() instead of useMutation
  async function handleSubmit(e) {
    // Prevent the browser from doing a full-page reload on form submit
    e.preventDefault();

    // Build the request payload from our controlled useState values
    const postData = {
      userId,
      title,
      body: content,
      reactions,
      // Split space-separated tags into an array, ignoring extra whitespace
      tags: tags.trim() ? tags.trim().split(/\s+/) : [],
    };

    // Send the POST request to dummyjson.com to create the post
    const res = await fetch("https://dummyjson.com/posts/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(postData),
    });

    const newPostData = await res.json();

    // Append the newly created post to postsContext so it appears on "/" immediately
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

    // Navigate back to the Home page after creating the post
    navigate("/");
  }

  return (
    <div>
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
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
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
            value={title}
            onChange={(e) => setTitle(e.target.value)}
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
            value={content}
            onChange={(e) => setContent(e.target.value)}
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
            value={reactions}
            onChange={(e) => setReactions(e.target.value)}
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
            value={tags}
            onChange={(e) => setTags(e.target.value)}
          />
        </div>

        <button type="submit" className="btn btn-primary">
          Submit
        </button>
      </form>
    </div>
  );
};

export default CreatePost;
```

---

## 4. Verification Summary

- **TanStack Query removal check:** Zero remaining `@tanstack/react-query` imports or hook calls (`useQuery`, `useMutation`, `QueryClient`) in `react-router-fetch-usestate/src/` (only an explanatory comment in `CreatePost.jsx`).
- **`npm run build` (`vite build`):** Passed (110 modules transformed, exit code `0`).
- **`npm run lint`:** Zero errors in `main.jsx`, `PostList.jsx`, and `CreatePost.jsx`; 2 pre-existing ESLint issues left untouched from `react-router-testing-copy/`:
  1. `src/components/SidebarOld.jsx:1:17` — unused `useState` import (`no-unused-vars`).
  2. `src/components/Store/context.jsx:4:14` — `react-refresh/only-export-components` (because `postsContext` and `ContextProvider` share the same file).
