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
