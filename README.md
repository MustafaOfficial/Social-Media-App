# Social Media App

A React + Vite + Bootstrap 5 social media demo application powered by the [DummyJSON Posts API](https://dummyjson.com/posts). Users can browse posts, create new posts, delete posts, and navigate across pages (`/`, `/create-post`, `/about`, `/contact`, `/login`, `/signup`).

This repository contains **3 iterations** of the same app, each demonstrating a different approach to routing, data fetching, and state management in React.

---

## Tech Stack

- **React 19** & **Vite**
- **React Router** (`react-router`)
- **Bootstrap 5**
- **DummyJSON Posts API** (`https://dummyjson.com/posts`)
- **TanStack Query** (`@tanstack/react-query`) — used in Iteration 2 only

---

## The 3 Iterations

### 1. [`react-router/`](./react-router) — Data Router (`loader` & `action`)
The original implementation using React Router's data router APIs:
- Configured with `createBrowserRouter` and `<RouterProvider>` in `src/main.jsx`.
- Fetches initial posts via a route `loader` (`useLoaderData()`).
- Creates posts via a route `action` (`<Form method="POST">` + `useActionData()`).
- Manages shared post state with React Context (`postsContext`).

### 2. [`react-router-testing-copy/`](./react-router-testing-copy) — Declarative Routing + TanStack Query
Migrates away from data router APIs to declarative routing and `@tanstack/react-query`:
- Configured with `<BrowserRouter>`, `<Routes>`, and `<Route element={<Layout />}>`.
- Extracts the shared shell (`Sidebar`, `Header`, `Footer`, `<Outlet />`) into `Layout.jsx` and adds a catch-all `*` `NotFound` route.
- Replaces route `loader` and `action` with `useQuery` (`staleTime: Infinity`) and `useMutation`.
- See [`react-router-testing-copy/CHANGES_SUMMARY.md`](./react-router-testing-copy/CHANGES_SUMMARY.md) for a detailed breakdown.

### 3. [`react-router-fetch-usestate/`](./react-router-fetch-usestate) — Declarative Routing + Plain `fetch()` & `useState`
Keeps declarative routing and `Layout`, while removing `@tanstack/react-query` in favor of standard React hooks:
- Centralizes fetching in `ContextProvider` using `fetch()`, `useEffect`, `AbortController`, and `useState` (`allCards`, `loading`, `error`).
- Keeps posts in memory across route changes because `ContextProvider` wraps `<App />`.
- Uses controlled `useState` form inputs and a plain `async` `fetch()` `POST` handler in `CreatePost`.
- See [`react-router-fetch-usestate/CHANGES_SUMMARY.md`](./react-router-fetch-usestate/CHANGES_SUMMARY.md) for a detailed breakdown.

---

## Comparison

| Concern | `react-router/` | `react-router-testing-copy/` | `react-router-fetch-usestate/` |
| :--- | :--- | :--- | :--- |
| **Routing** | `createBrowserRouter` + `<RouterProvider>` | `<BrowserRouter>` + `<Routes>` / `<Route>` | `<BrowserRouter>` + `<Routes>` / `<Route>` |
| **Shared Layout & 404** | Shell in `App.jsx`; no catch-all route | `Layout.jsx` + `<Route path="*" element={<NotFound />} />` | `Layout.jsx` + `<Route path="*" element={<NotFound />} />` |
| **Fetching Posts** | Route `loader` + `useLoaderData()` | `useQuery` (`staleTime: Infinity`) | `fetch()` + `useEffect` + `AbortController` in `ContextProvider` |
| **Creating Posts** | `<Form method="POST">` + `action` | `<form onSubmit>` + `useMutation` | Controlled `useState` inputs + `fetch()` `POST` |
| **Extra Dependencies** | None | `@tanstack/react-query` | None |

---

## Getting Started

Each iteration is a standalone Vite + React project. To run any of them locally:

```bash
cd <iteration-folder>   # e.g. react-router, react-router-testing-copy, or react-router-fetch-usestate
npm install
npm run dev
```
