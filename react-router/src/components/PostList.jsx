import React, { useState, useEffect } from "react";
import Postcard from "./Postcard";
import { useContext } from "react";
import { postsContext } from "./Store/context";
// Import useLoaderData from the unified "react-router" package to read route loader data
import { useLoaderData } from "react-router";

const PostList = ({}) => {
  // const [cards, setCards] = useState(DEFAULT_CARDS);
  const { deletePost, allCards, setAllCards, fetchPosts } =
    useContext(postsContext);
  let loaderData = useLoaderData();

  useEffect(() => {
    if (loaderData && loaderData.length > 0) {
      setAllCards(loaderData);
    }
  }, [loaderData, setAllCards]);

  console.log("Loader Data:", loaderData);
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
                : Number(card.reactions.likes) + Number(card.reactions.dislikes)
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

const DEFAULT_CARDS = [
  {
    id: 1,
    title: "Trip to Muree",
    content:
      "Tommorow we are going to murree for a recreational trip. Intrested Candidated can contact",
    reactions: 10,
    tags: ["outing"],
  },
  {
    id: 2,
    title: "Current Affairs",
    content:
      "There are several conflicts going oon the world. The most recent one the unjust attackes of US and Israel on Iran",
    reactions: 5,
    tags: ["war"],
  },
  {
    id: 3,
    title: "Current News",
    content:
      "There are several conflicts going oon the world. The most recent one the unjust attackes of US and Israel on Iran",
    reactions: 0,
    tags: ["war"],
  },
];
