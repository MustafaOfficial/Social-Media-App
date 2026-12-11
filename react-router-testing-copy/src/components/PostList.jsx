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
