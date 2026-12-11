import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import "./index.css";
import App from "./App.jsx";
import ContextProvider from "./components/Store/context.jsx";

// Create a single QueryClient instance for the entire app.
// QueryClient manages React Query's in-memory cache, background refetching,
// and deduplication for all useQuery and useMutation hooks.
const queryClient = new QueryClient();

// Mount the root React tree into the #root div in index.html.
// 1. QueryClientProvider makes `queryClient` available to every component so
//    useQuery / useMutation work anywhere in the app.
// 2. BrowserRouter connects React Router to the browser's History API so
//    <Routes>, <Route>, <Link>, and useNavigate() work without full page reloads.
// 3. ContextProvider wraps <App /> so all pages can read/update shared post state.
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <ContextProvider>
          <App />
        </ContextProvider>
      </BrowserRouter>
    </QueryClientProvider>
  </StrictMode>,
);
