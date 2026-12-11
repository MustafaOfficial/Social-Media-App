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
