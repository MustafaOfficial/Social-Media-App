import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import "./index.css";
import App from "./App.jsx";
import ContextProvider from "./components/Store/context.jsx";

// Mount the root React tree into the #root div in index.html.
// 1. BrowserRouter connects React Router to the browser's History API so
//    <Routes>, <Route>, <Link>, and useNavigate() work without full page reloads.
// 2. ContextProvider wraps <App /> at the root so posts are fetched once when the
//    app loads and stay in memory as the user navigates between pages.
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <ContextProvider>
        <App />
      </ContextProvider>
    </BrowserRouter>
  </StrictMode>,
);
