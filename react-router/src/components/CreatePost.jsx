import React, { useContext, useEffect, useReducer, useState } from "react";
import { postsContext } from "./Store/context";
// Import Form, useActionData, and useNavigate from the unified "react-router" package
import { Form, useActionData, useNavigate } from "react-router";
const intialState = {
  id: Math.floor(Math.random() * 10) + 1,
  title: "Title" + Math.floor(Math.random() * 10) + 1,
  content:
    "Lorem ipsum dolor sit amet consectetur adipisicing elit. Possimus, et, doloremque ipsam alias accusantium cupiditate a ipsum dolorem distinctio placeat veritatis perspiciatis libero ipsa ducimus nostrum iure labore non voluptatibus!",
  reactions: Math.floor(Math.random() * 200) + 1,
  tags: ["TestTag" + Math.floor(Math.random() * 10) + 1],
};

function postFormReducer(previousState, actionobj) {
  switch (actionobj.type) {
    case "UPDATE":
      return {
        ...previousState,
        [actionobj.payload.field]: actionobj.payload.value,
      };
    case "tags":
      return { ...previousState, tags: actionobj.payload.value.split(" ") };
    case "RESET":
      return (previousState = intialState);
  }
}

const CreatePost = () => {
  // const [postFormData, postFormDispatch] = useReducer(
  //   postFormReducer,
  //   intialState,
  // );

  let navigate = useNavigate();
  let newPostData = useActionData();

  const { allCards, setAllCards } = useContext(postsContext);

  useEffect(() => {
    if (newPostData) {
      console.log("newPostdata", newPostData);
      setAllCards((previousState) => {
        return [
          ...previousState,
          {
            id: newPostData.id,
            title: newPostData.title,
            body: newPostData.body,
            reactions: newPostData.reactions,
            tags: newPostData.tags,
          },
        ];
      });
      navigate("/");
    }
  }, [newPostData, navigate, setAllCards]);

  // function handleSubmit(e) {
  //   e.preventDefault();
  //   postFormDispatch({ type: "RESET" });
  // }

  return (
    <div>
      <Form className="creatpost" method="POST">
        <div className="mb-3">
          <label htmlFor="exampleInputEmail1" className="form-label">
            ID
          </label>
          <input
            type="text"
            className="form-control"
            //   onChange={(e) => {
            //     // setPostID(e.target.value);
            //     postFormDispatch({
            //       type: "UPDATE",
            //       payload: { field: "id", value: e.target.value },
            //     });
            //   }
            // }
            // value={postFormData.id}
            required
            name="id"
            // id="exampleInputEmail1"
            // aria-describedby="emailHelp"
          />
        </div>
        <div className="mb-3">
          <label htmlFor="exampleInputEmail1" className="form-label">
            Title
          </label>
          <input
            type="text"
            className="form-control"
            // onChange={(e) => {
            //   // setPosttitle(e.target.value);
            //   postFormDispatch({
            //     type: "UPDATE",
            //     payload: { field: "title", value: e.target.value },
            //   });
            // }}
            // value={postFormData.title}
            name="title"
            // id="exampleInputEmail1"
            // aria-describedby="emailHelp"
          />
        </div>
        <div className="mb-3">
          <label htmlFor="exampleInputEmail1" className="form-label">
            Content
          </label>
          <input
            type="text"
            className="form-control"
            // onChange={(e) => {
            //   // setPostcontent(e.target.value);
            //   postFormDispatch({
            //     type: "UPDATE",
            //     payload: { field: "content", value: e.target.value },
            //   });
            // }}
            // value={postFormData.content}
            name="content"
            // id="exampleInputEmail1"
            // aria-describedby="emailHelp"
            style={{ height: "50px" }}
          />
        </div>

        <div className="mb-3">
          <label htmlFor="exampleInputEmail1" className="form-label">
            Reactions
          </label>
          <input
            type="number"
            className="form-control"
            // onChange={(e) => {
            //   // setPostReactions(e.target.value);
            //   postFormDispatch({
            //     type: "UPDATE",
            //     payload: { field: "reactions", value: e.target.value },
            //   });
            // }}
            // value={postFormData.reactions}
            name="reactions"
            // id="exampleInputEmail1"
            // aria-describedby="emailHelp"
          />
        </div>
        <div className="mb-3">
          <label htmlFor="exampleInputEmail1" className="form-label">
            Tags
          </label>
          <input
            type="text"
            className="form-control"
            // onChange={(e) => {
            //   // setPostTag(e.target.value);
            //   postFormDispatch({
            //     type: "tags",
            //     payload: { field: "tags", value: e.target.value },
            //   });
            // }}
            // value={postFormData.tags.join(" ")}
            name="tags"
            // id="exampleInputEmail1"
            // aria-describedby="emailHelp"
          />
        </div>

        <button type="submit" className="btn btn-primary">
          Submit
        </button>
      </Form>
    </div>
  );
};

export function createPostAction({ request: formData }) {
  console.log("createPostAction called");
  return formData.formData().then((postFormData) => {
    const postData = {
      userId: postFormData.get("id"),
      title: postFormData.get("title"),
      body: postFormData.get("content"),
      reactions: postFormData.get("reactions"),
      tags: postFormData.get("tags").split(" "),
    };

    return fetch("https://dummyjson.com/posts/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(postData),
    })
      .then((res) => {
        return res.json();
      }) // Added () and return value
      .then((res) => {
        console.log("Success:", res);
        return res;
      })
      .catch((error) => {
        console.error("Error:", error);
      });
  });
}

export default CreatePost;

// setAllCards((previousState) => {
//   return [
//     ...previousState,
//     {
//       id: response.id,
//       title: response.title,
//       body: response.body,
//       reactions: response.reactions,
//       tags: response.tags,
//     },
//   ];
// });
