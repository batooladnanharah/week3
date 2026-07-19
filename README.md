# Vue.js CRUD Demo

A simple Vue 3 + TypeScript application demonstrating a basic CRUD-style interface using a public REST API.

## Features

* Display a list of posts
* Create a new post
* API integration using Axios
* Loading state while fetching or creating data
* Error handling for failed requests
* Basic form validation
* Vue Router
* Pinia for state management
* TypeScript support

---

## Technologies Used

* Vue 3
* TypeScript
* Pinia
* Vue Router
* Axios
* Vite

---

## Project Structure

```text
src/
├── assets/
│   └── main.css
├── components/
│   ├── ItemForm.vue
│   └── ItemList.vue
├── router/
│   └── index.ts
├── services/
│   └── itemService.ts
├── stores/
│   └── itemStore.ts
├── types/
│   └── item.ts
├── views/
│   └── HomeView.vue
├── App.vue
└── main.ts
```

---

## API

This project uses the public JSONPlaceholder REST API.

**Base URL**

```
https://jsonplaceholder.typicode.com
```

Endpoints used:

| Method | Endpoint | Description       |
| ------ | -------- | ----------------- |
| GET    | `/posts` | Retrieve posts    |
| POST   | `/posts` | Create a new post |

> **Note:** JSONPlaceholder simulates data creation. The POST request returns a successful response, but the new post is not permanently stored on the server.

---

## Installation

Clone the repository:

```bash
git clone <repository-url>
```

Navigate to the project:

```bash
cd <project-folder>
```

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open your browser:

```
http://localhost:5173
```

---

## Application Flow

1. The application loads posts from the public API.
2. A loading indicator is displayed while data is being fetched.
3. Posts are displayed in a list.
4. Users can create a new post using the form.
5. The application validates that all required fields are completed.
6. If the request succeeds, the new post is added to the top of the list.
7. If an error occurs, an error message is displayed.

---

## Validation

The application performs basic client-side validation:

* Title is required.
* Body is required.

---

## Error Handling

The application handles API failures by:

* Catching request exceptions.
* Displaying a user-friendly error message.
* Preventing the application from crashing.

---

## Loading State

Loading indicators are displayed while:

* Fetching posts.
* Creating a new post.

This provides clear feedback to the user during asynchronous operations.

---

## Future Improvements

* Edit existing posts
* Delete posts
* Search functionality
* Pagination
* Toast notifications
* Responsive mobile layout
* Unit testing with Vitest

---

## Author

Created as a simple Vue.js + TypeScript project demonstrating frontend development fundamentals, including API integration, state management, validation, loading states, and error handling.
