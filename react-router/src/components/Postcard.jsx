import React from "react";

const Postcard = (props) => {
  return (
    <div>
      <div className="card postcard" style={{ width: "18rem" }}>
        <div className="card-body">
          <button
            onClick={() => {
              props.deletePost(props.id);
            }}
            className="btn btn-danger"
            style={{ marginTop: "10px", fontSize: "10px", fontWeight: "bold" }}
          >
            Delete
          </button>
          <h5 className="card-title post-title"> {props.title}</h5>
          <p className="card-text post-text">{props.content}</p>
          {props.tags &&
            props.tags.map((tag) => (
              <a
                key={tag}
                className="btn btn-primary me-2"
                style={{ fontSize: "10px", fontWeight: "bold" }}
              >
                #{tag}
              </a>
            ))}
          <br />
          <span className="badge text-bg-secondary">
            Reactions: {props.reactions}
          </span>
        </div>
      </div>
    </div>
  );
};

export default Postcard;
