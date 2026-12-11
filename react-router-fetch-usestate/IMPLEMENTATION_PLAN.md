# Implementation Plan: Copy Project & Migrate from TanStack Query to `fetch()` + `useState`

## Choices
- **New folder:** `react-router-fetch-usestate/` (copied from `react-router-testing-copy/`)
- **GET posts (`fetch` + `useState`):** Centralized in `src/components/Store/context.jsx` (`allCards`, `loading`, and `error` state fetched once on mount)
- **Create post (`CreatePost.jsx`):** Controlled `useState` form inputs (`userId`, `title`, `content`, `reactions`, `tags`) + plain `fetch()` `POST` (no `isSubmitting` or `error` state)
- **Dependencies:** Remove `@tanstack/react-query` from `package.json` and run `npm install`

## Steps

- [✅] **Step 1: Copy project folder & create `IMPLEMENTATION_PLAN.md`**
  - Copy `react-router-testing-copy/` into `react-router-fetch-usestate/` (excluding `node_modules/`, `dist/`, and `CHANGES_SUMMARY.md`).
  - Create this `IMPLEMENTATION_PLAN.md` checklist.
- [✅] **Step 2: Remove `@tanstack/react-query` & install dependencies**
  - Remove `"@tanstack/react-query"` from `react-router-fetch-usestate/package.json`.
  - Run `npm install` in `react-router-fetch-usestate/` to generate a clean `node_modules/` and `package-lock.json`.
- [✅] **Step 3: Clean up `src/main.jsx`**
  - Remove `QueryClient`, `QueryClientProvider`, and the `@tanstack/react-query` import from `src/main.jsx`, keeping `<BrowserRouter>` and `<ContextProvider>` wrapping `<App />`, with explanatory comments.
- [✅] **Step 4: Centralize `fetch()`, `loading`, and `error` `useState` in `src/components/Store/context.jsx`**
  - Manage `allCards`, `loading`, and `error` with `useState`.
  - Fetch posts once on mount via `useEffect` + `fetch("https://dummyjson.com/posts")` (with `AbortController` cleanup for React StrictMode) and expose `{ allCards, setAllCards, deletePost, loading, error }` through `postsContext`, with detailed comments.
- [✅] **Step 5: Update `src/components/PostList.jsx` to consume `postsContext`**
  - Remove `useQuery`, `fetchPostsFromApi`, and the sync `useEffect`.
  - Read `allCards`, `deletePost`, `loading`, and `error` directly from `postsContext` and render loading, error, and post list states cleanly, with detailed comments.
- [✅] **Step 6: Update `src/components/CreatePost.jsx` to controlled `useState` inputs + plain `fetch()`**
  - Remove `useMutation` and `@tanstack/react-query`.
  - Convert all five inputs (`userId`, `title`, `content`, `reactions`, `tags`) to controlled `useState` fields (without `isSubmitting` or `error` state).
  - Submit using plain `fetch("https://dummyjson.com/posts/add", { method: "POST", ... })`, append the new post to `allCards` in `postsContext`, and navigate to `"/"`, with detailed comments.
- [✅] **Step 7: Verify build & lint**
  - Run `npm run build` and `npm run lint` in `react-router-fetch-usestate/` and confirm zero errors and no remaining `@tanstack/react-query` references.
