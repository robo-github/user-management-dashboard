# User Management Dashboard

## 🎯 Project Overview
A modern, responsive, and robust React application that allows administrators to perform full CRUD (Create, Read, Update, Delete) operations on user data. This project uses [JSONPlaceholder](https://jsonplaceholder.typicode.com/) as a mock backend to demonstrate API integration, state management, and responsive UI design. The dashboard features a clean, highly responsive interface and provides real-time search, sorting, filtering, and pagination capabilities.

## ⚙️ Installation Instructions
To set up the project locally on your machine, follow these steps:
1. Clone this repository to your local machine:
   ```bash
   git clone <your-repo-url>
   ```
2. Navigate into the project directory:
   ```bash
   cd user-management-dashboard
   ```
3. Install the required dependencies:
   ```bash
   npm install
   ```

## 🚀 Running the Project
Once the dependencies are installed, you can launch the application using the following CLI commands:

- **Development Build:** 
  ```bash
  npm run dev
  ```
  *Starts the Vite development server. Open `http://localhost:5173` (or the URL provided in your terminal) to view it in the browser.*

- **Production Build:**
  ```bash
  npm run build
  ```
  *Compiles and optimizes the application for production deployment into the `dist` folder.*

- **Preview Production Build:**
  ```bash
  npm run preview
  ```

- **Run Linter:**
  ```bash
  npm run lint
  ```

## 📂 Folder Structure Map
```text
user-management-dashboard/
├── public/                 # Static assets
├── src/                    # Main source code directory
│   ├── api/                # Axios configurations & API services (userService.js)
│   ├── assets/             # Images, SVGs, and other local assets
│   ├── components/         # Reusable UI components (UserTable, UserForm, Header, etc.)
│   ├── hooks/              # Custom React hooks (useUsers.js)
│   ├── utils/              # Helper functions, constants, and validators
│   ├── App.jsx             # Main orchestrator component managing global state
│   ├── index.css           # Global Tailwind CSS styles
│   └── main.jsx            # React application entry point
├── package.json            # Project metadata and dependencies
├── vite.config.js          # Vite bundler configuration
└── README.md               # Documentation
```

## 📦 Libraries Used
- **React (`^19.2.7`)**: Core library for building the component-based UI.
- **Tailwind CSS (`^4.3.1`)**: Utility-first CSS framework for rapid and responsive UI styling.
- **Vite (`^8.1.0`)**: Next-generation frontend tooling for extremely fast development server and optimized builds.
- **Axios (`^1.18.1`)**: Promise-based HTTP client for making smooth API requests to the mock backend.
- **React Hot Toast (`^2.6.0`)**: Used for sleek, slide-up success and error notifications.
- **React Icons (`^5.6.0`)**: Comprehensive icon library used for buttons and UI indicators.
- **Zod (`^4.4.3`) & React Hook Form (`^7.80.0`)**: Installed for advanced form handling and validation scaling.

## 🧠 Engineering Assumptions
Given the constraints of the mock API (JSONPlaceholder), the following assumptions and logic mapping were implemented:
- **Name Extraction:** The API provides a single `name` string (e.g., "Leanne Graham"). The application assumes the first word is the `firstName` and the rest of the string forms the `lastName`. This is mapped explicitly during data initialization.
- **Department Logic Mapping:** Since the mock API does not return a `department` field, users are sequentially assigned departments (e.g., HR, Engineering, Marketing, etc.) using a modulo operator against a predefined `departments` array based on their index.

## 🚧 Challenges Faced
- **JSONPlaceholder Read-Only Status:** The primary challenge was that JSONPlaceholder is a read-only mock API. It successfully receives `POST`, `PUT`, and `DELETE` requests but does not persistently update its server state.
- **Overcoming the Constraint:** To provide a seamless user experience, the custom `useUsers` hook was designed to intercept successful API responses and manually mutate the local React state. For example, when adding a new user, the application calculates the next sequential ID and pushes the new record to the local state, ensuring the UI reflects the change immediately.

## 🔮 Future Architectural Improvements
If this project were to be scaled further, the following features would be prioritized:
1. **Database Persistence:** Swapping out JSONPlaceholder for a real backend (e.g., Node.js/Express with MongoDB or PostgreSQL) to achieve true data persistence.
2. **Authentication & Authorization:** Implementing an auth system (like JWT or Firebase Auth) to ensure only authorized administrators can mutate user data.
3. **Advanced Sorting & Server-Side Pagination:** Shifting sorting and pagination logic from the frontend (`useMemo` in `App.jsx`) to the backend via API query parameters to support massively scaled datasets.
4. **State Management Library:** Introducing Redux Toolkit or Zustand if the state becomes too complex for prop-drilling and the `App.jsx` orchestrator.
