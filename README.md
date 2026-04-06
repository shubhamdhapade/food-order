🥗 Shubh Veg Restaurant - Food Order App
    A modern, high-performance, and responsive food ordering application built with React 19, Vite, and Tailwind CSS v4. This project features a custom-built hook system for API interactions, a centralized state management using React Context/Reducer, and a Node.js backend for data persistence.
🚀 Key Features
    Dynamic Meal Grid: Fetches real-time meal data from a Node.js backend.
    Advanced Cart Logic: Integrated quantity management (Add/Remove) using useReducer.
    Modern Form Handling: Uses React 19's useActionState for seamless checkout validation and submission.
    Custom HTTP Hook: A reusable useHttp hook to handle loading states, errors, and data fetching.
    Responsive UI: Built with Tailwind CSS v4 using fluid grid layouts (auto-fit).
    Performance Optimized: Powered by Million.js for ultra-fast component rendering.
    Reliable Testing: Comprehensive unit tests for Cart logic using Vitest and React Testing Library.
🛠️ Tech Stack
    Frontend:
        Core: React 19, Vite 8.
        Styling: Tailwind CSS v4, Lucide React (Icons).
        State Management: Context API + useReducer.
        Performance: Million.js.
        Feedback: React Toastify.
    Backend:
        Node.js & Express.
        File-based JSON storage for meals and orders.
📦 Getting Started
    1. Clone the Repository
        bash
        git clone https://github.com
        cd food-order-app
    Use code with caution.

    2. Setup Backend
            bash
            # Navigate to backend folder (if separate) or root
            npm install
            # Start the backend server (runs on port 3000)
            node app.js
        Use code with caution.

    3. Setup Frontend
            bash
            # In a new terminal
            npm install
            # Start the development server (runs on port 3001)
            npm run dev
        Use code with caution.

🧪 Running Tests
    To verify the Cart logic and context state:
        bash
        npm run test
    Use code with caution.

📂 Project Structure
    src/components: UI components (MealItem, Cart, Header, etc.)
    src/hooks: Custom useHttp logic.
    src/utils/context: Cart and UserProgress state providers.
    src/assets: Images, formatting utilities, and CSS.
    data/: JSON files acting as the backend database.