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
      // Split space-separated tags into an array, ignoring empty strings.A string is "truthy" if it has any characters, and an empty string "" is "falsy".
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
