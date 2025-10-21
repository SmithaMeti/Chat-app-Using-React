# Real-time Chat Application with React

A dynamic, real-time chat application built with React, enabling users to register, log in, create chat rooms, and communicate seamlessly with multiple users. Chat history is preserved using MongoDB, and real-time interaction is powered by WebSockets.

<img width="922" height="786" alt="Screenshot 2025-10-21 121049" src="https://github.com/user-attachments/assets/792d2b44-8350-47a3-9e89-c5d813834a6b" />

<img width="1003" height="636" alt="Screenshot 2025-10-21 121137" src="https://github.com/user-attachments/assets/0c219c14-f7b8-4bee-b2d5-1d02f889c3f5" />



---

## 🚀 Features

* **User Authentication**: Secure user registration and login system.
* **Room Management**:
    * **Create Rooms**: Users can create new public chat rooms. The creator's name is displayed.
    * **Join Rooms**: Users can see a list of available rooms and join any of them.
    * **Delete Rooms**: Any user has the ability to delete a room.
* **Real-time Messaging**: Instantaneous message delivery within chat rooms using WebSockets for a fluid, interactive experience.
* **Persistent Chat History**: All conversations within the rooms are saved to a MongoDB database, so users can see previous messages upon entering a room.
* **User-Friendly Interface**:
    * A personalized welcome message (`Welcome, {username}`) on the home screen.
    * A clear and accessible logout button.
    * A "Back" button to easily navigate from a chat room back to the home page.
 

<img width="1915" height="797" alt="Screenshot 2025-10-21 121318" src="https://github.com/user-attachments/assets/9e7de271-0556-424c-a71c-126410e9fa28" />


<img width="1917" height="972" alt="Screenshot 2025-10-21 121412" src="https://github.com/user-attachments/assets/83e7407e-ab74-44c9-babc-9150782cf3a5" />



---

## 🛠️ Tech Stack

* **Frontend**: `React.js`
* **Backend**: `Node.js` (with Express.js), `WebSockets` (using a library like Socket.IO or ws)
* **Database**: `MongoDB`

---

## ⚙️ Getting Started

Follow these instructions to set up the project on your local machine for development and testing.

### Prerequisites

* Git
* Node.js and npm
* MongoDB (You need a running instance of MongoDB, either locally or a cloud service like MongoDB Atlas)

### Installation

1.  **Clone the repository:**
    ```bash
    git clone [https://github.com/your-username/react-chat-app.git](https://github.com/your-username/react-chat-app.git)
    cd react-chat-app
    ```

2.  **Backend Setup:**
    ```bash
    # Navigate to the backend directory
    cd backend

    # Install dependencies
    npm install

    # Create a .env file in the /backend directory and add your MongoDB connection string
    # .env
    MONGO_URI="your_mongodb_connection_string"
    PORT=5000

    # Start the backend server
    npm start
    ```
    The backend server will be running at `http://localhost:5000` (or your specified port).

3.  **Frontend Setup (React):**
    ```bash
    # Open a new terminal and navigate to the frontend directory
    cd frontend

    # Install dependencies
    npm install

    # Start the React development server
    npm start
    ```
    The React app will be running at `http://localhost:3000`.

---
