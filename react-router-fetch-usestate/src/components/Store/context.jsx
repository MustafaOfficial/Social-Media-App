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
