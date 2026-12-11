import { useContext, useEffect, useState } from "react";
import "./App.css";
import Header from "./components/Header";
import "bootstrap/dist/css/bootstrap.min.css";
import Footer from "./components/Footer";
import Sidebar from "./components/Sidebar";
import CreatePost from "./components/CreatePost";
import PostList from "./components/PostList";
import Welcome from "./components/Welcome";
import { postsContext } from "./components/Store/context";
// Import Outlet from the unified "react-router" package to render nested child routes
import { Outlet } from "react-router";

function App() {
  const [selectedTab, setSelectedTab] = useState("home");
  // const { allCards, fetchPosts, fetching } = useContext(postsContext);
  // function fetchInitialPosts() {
  //   setFetching(true);
  // }

  // useEffect(() => {
  //   const controller = new AbortController();
  //   const signal = controller.signal;
  //   fetchPosts(signal);

  //   return () => {
  //     controller.abort();
  //     console.log("Fetch Aborted");
  //   };
  // }, []);

  // !postsFetched ? fetchInitialPosts() : "";
  return (
    <>
      <div className="main-container">
        <Sidebar selectedTab={selectedTab} setSelectedTab={setSelectedTab} />
        <div className="content">
          <Header />
          <div className="postContainer">
            <Outlet></Outlet>
          </div>
          <Footer />
        </div>
      </div>
    </>
  );
}

export default App;

{
  /* {selectedTab === "home" ? (
            allCards.length == 0 && !fetching ? (
              <Welcome />
            ) : (
             
                {fetching ? <h1>Loading...</h1> : <PostList />}
              </div>
            )
          ) : (
            <CreatePost />
          )} */
}
