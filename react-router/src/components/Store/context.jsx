import { createContext, useState } from "react";

export const postsContext = createContext();

// const [fetchedPosts, setFetchedPosts] = useState([]);

const ContextProvider = ({ children }) => {
  const [allCards, setAllCards] = useState([]);

  function deletePost(postID) {
    const newPostArray = allCards.filter((post) => {
      return post.id !== postID;
    });
    setAllCards(newPostArray);
  }

  const [fetching, setFetching] = useState(false);

  function fetchPosts(signal) {
    // setFetching(true);
    // console.log("Fetch Started");
    // fetch("https://dummyjson.com/posts", { signal })
    //   .then((res) => res.json())
    //   .then((data) => {
    //     console.log(data.posts);
    //     setAllCards(data.posts);
    //     setFetching(false);
    //     console.log("Data Fetched");
    //   })
    //   .catch((err) => {
    //     if (err.name !== "AbortError") {
    //       console.error("Fetch failed:", err);
    //       setFetching(false);
    //     }
    //   });
    // console.log("Fetch Ended");
  }

  return (
    <postsContext.Provider
      value={{ fetchPosts, deletePost, allCards, setAllCards, fetching }}
    >
      {children}
    </postsContext.Provider>
  );
};

export default ContextProvider;
