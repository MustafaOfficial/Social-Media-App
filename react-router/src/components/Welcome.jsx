import { useContext } from "react";
import { postsContext } from "./Store/context";

const Welcome = () => {
  const mycontext = useContext(postsContext);
  return (
    <div className="welcome">
      <center>
        <h1>Welcome to Socialize</h1>
        <p>Currentlty there are no posts for you</p>

        <button
          className="btn btn-primary me-2"
          onClick={() => {
            const controller = new AbortController();
            const signal = controller.signal;
            mycontext.fetchPosts(signal);
          }}
        >
          Fetch Posts
        </button>
      </center>
      <br />
    </div>
  );
};

export default Welcome;
