# Real-time Gallery Interaction App

A multi-user real-time image interaction web application built with React, InstantDB, and Tailwind CSS.

## 🚀 Setup Instructions

1.  **Clone the repository**
    ```bash
    git clone <repository-url>
    cd react-gallery-app
    ```

2.  **Install Dependencies**
    ```bash
    npm install
    ```

3.  **Environment Variables**
    Create a `.env` file in the root directory:
    ```env
    # Optional: Unsplash API Key (If missing, mock data is used)
    VITE_UNSPLASH_ACCESS_KEY=your_unsplash_access_key
    
    # Optional: InstantDB App ID (If missing, defaults to demo/placeholder)
    VITE_INSTANT_APP_ID=your_instantdb_app_id
    ```

4.  **Run the Development Server**
    ```bash
    npm run dev
    ```

## 🛠️ Tech Stack

-   **Frontend:** React (Vite)
-   **Styling:** Tailwind CSS
-   **State Management:** Zustand (User Identity), React Query (API Data)
-   **Real-time Database:** InstantDB
-   **Routing:** React Router DOM
-   **Icons:** Lucide React

## 🔌 API Handling Strategy

-   **Unsplash API:** Used to fetch images. Wrapped in a service (`src/lib/api.js`) that automatically falls back to high-quality mock data if no API key is provided.
-   **React Query (`useInfiniteQuery`):** Handles pagination and caching of the image gallery.

## 🔄 InstantDB Schema & Usage

InstantDB is used for all real-time interactions. The schema is implicit but structured as follows:

**Reactions (`reactions`)**
-   `imageId`: ID of the image
-   `userId`: ID of the user
-   `emoji`: The emoji character
-   `timestamp`: Time of reaction

**Comments (`comments`)**
-   `imageId`: ID of the image
-   `userId`: ID of the user
-   `text`: Comment content
-   `timestamp`: Time of comment
-   `userName`: Name of the user (snapshot)
-   `userColor`: Color of the user (snapshot)

We use `db.useQuery` to subscribe to changes in real-time.
-   `useRealtimeFeed`: Subscribes to all reactions and comments for the global feed.
-   `useImageInteractions`: Subscribes to reactions and comments for a specific `imageId`.

## 🧠 Key React Decisions

1.  **Modal Routing:** The Image View is implemented as a route (`/image/:id`) that can be rendered as a modal on top of the Gallery if accessed from within the app, or as a standalone page if refreshed. This provides excellent UX and shareable URLs.
2.  **Optimistic Updates:** InstantDB handles optimistic updates internally via `transact`, ensuring the UI feels instant.
3.  **Component Composition:** Separated concerns into `Gallery`, `Feed`, and `ImageCard` components.
4.  **User Identity:** A random user identity (Name + Color) is generated on first load and persisted via Zustand's `persist` middleware.

## ⚠️ Challenges & Solutions

-   **Real-time Feed Performance:** Subscribing to *all* interactions could scale poorly.
    *   *Solution:* In a production app, we would paginate the feed query. For this demo, we sort and filter on the client.
-   **Modal Routing Complexity:** Handling the "background" state for the modal when navigating.
    *   *Solution:* Used `location.state` to pass the background location and conditionally render the `ImageView` route.

## 🔮 Future Improvements

-   **Virtualization:** Use `react-window` for the Feed and Gallery to handle thousands of items.
-   **Authentication:** Replace random identity with real auth (Google/Email) via InstantDB Auth.
-   **Backend Feed Aggregation:** Move feed logic to a backend function to avoid fetching all data.
