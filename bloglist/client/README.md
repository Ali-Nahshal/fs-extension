# Project: Bloglist Frontend

## Key Concepts Learned:

- **Frontend Testing:** Writing unit and integration tests for React components using Vitest and React Testing Library.
- **User Authentication:** Implementing login functionality on the frontend to interact with the protected backend API.
- **Component Props & State Management:** Passing props to components and managing state for a responsive user experience.

## Functionality:

This frontend application provides a user interface for the blog list. Users can log in to view, create, like, and delete blog posts. The application communicates with the backend API to perform these actions and provides feedback to the user through notifications.

## Technical Highlight:

The application features a `Togglable` component that provides a reusable way to show and hide child components. This is used for both the login form and the new blog form, demonstrating how to create flexible and reusable UI components in React. The component uses a `ref` to expose a `toggleVisibility` function, allowing parent components to control its state programmatically.
