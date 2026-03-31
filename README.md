# Remote Developer Jobs App (rmtDev)

A modern **React + TypeScript** application that allows users to search, browse, and bookmark remote developer jobs. This project demonstrates advanced React patterns, including **custom hooks**, **context API**, **React Query**, and **localStorage persistence**.

The app is **portfolio-ready** and suitable for learning advanced frontend development.

---

## Demo

check the assests folder for demo screenshot
![Demo Screenshot](/assests/Demo-project.jpg)

---

## Features

-   **Search Jobs:** Debounced search with dynamic results.
-   **Job List & Details:** View full job information including description, company, qualifications, and reviews.
-   **Bookmarks:** Save favorite jobs with persistence in `localStorage`.
-   **Sorting & Filtering:** Sort jobs by relevance or recency.
-   **Pagination:** Navigate through job listings with page controls.
-   **Error Handling:** API errors displayed using toast notifications.
-   **Responsive UI:** Clean layout with background pattern, headers, sidebar, and footer.

---

## Technology Stack

-   **Frontend:** React + TypeScript
-   **State Management:** Context API + Custom Hooks
-   **Data Fetching & Caching:** React Query (`@tanstack/react-query`)
-   **UI & Icons:** Radix Icons, Font Awesome
-   **Notifications:** react-hot-toast
-   **Persistence:** LocalStorage for bookmarks
-   **Bundler / Dev Tools:** Vite or Create React App

---

## Project Structure

```
src/
├─ components/        # UI components (JobList, JobItemContent, PaginationControls, etc.)
├─ context/           # Context providers for app-wide state
├─ hooks/             # Custom hooks (useActiveId, useDebounce, useJobItem, etc.)
├─ lib/               # Types, constants, utilities
├─ services/          # API functions (fetchJobItem, fetchJobItems)
├─ App.tsx            # Main layout
└─ index.tsx          # Entry point
```

---

## Installation

1. **Clone the repository**

```bash
git clone https://github.com/judoski/rmtdev.git
cd rmtdev
```

2. **Install dependencies**

```bash
npm install
# or
yarn install
```

3. **Start development server**

```bash
npm run dev
# or
yarn dev
```

4. **Open the app**

```
http://localhost:5173
```

---

## Usage

-   Type a technology or job title in the search input.
-   Click a job to view detailed information.
-   Click the **Bookmark** icon to save a job for later.
-   Navigate pages with the **Next / Previous** buttons.
-   Use sorting buttons to reorder jobs by **relevant** or **recent**.

---

## Custom Hooks & Contexts

-   `useActiveId` – Tracks the currently active job ID from the URL hash.
-   `useDebounce` – Debounces input values (used for search text).
-   `useJobItem` / `useJobItems` – Fetch single or multiple job items via React Query.
-   `useSearchQuery` – Fetch jobs matching search text.
-   `useLocalStorage` – Persist state in browser localStorage.
-   Context Providers:
    -   `ActiveIdContext`
    -   `BookmarkContext`
    -   `JobItemsContext`
    -   `JobListContext`
    -   `SearchTextContext`

---

## API

-   Base URL: `https://bytegrad.com/course-assets/projects/rmtdev/api/data`
-   Endpoints:
    -   `GET /:id` – Fetch a single job item
    -   `GET /?search=<query>` – Fetch jobs filtered by search text

---

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/YourFeature`)
3. Commit your changes (`git commit -m "Add feature"`)
4. Push to the branch (`git push origin feature/YourFeature`)
5. Open a pull request

---

## Future updates

-- Unit and automated testing

## License

This project is based on the original work by ByteGrad and is intended for learning and portfolio purposes.  
Feel free to fork, modify, and use for practice—just credit the original creator.

---

## Author

[GitHub](https://github.com/ByteGrad)

**ByteGrad** – Original project creator for learning purposes

-   **Judoski** – Local implementation and customization for portfolio/practice
