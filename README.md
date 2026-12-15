# My Bot

A full-stack AI chatbot with secure user authentication, multiple persistent conversations per user, and responses powered by Google Gemini.

## Live Demo

**[https://chatbot-five-delta-26.vercel.app/login](https://chatbot-five-delta-26.vercel.app/login)**

![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB_Atlas-47A248?logo=mongodb&logoColor=white)
![Gemini](https://img.shields.io/badge/Google_Gemini-4285F4?logo=google&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-000000?logo=jsonwebtokens&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?logo=vercel&logoColor=white)
![Render](https://img.shields.io/badge/Render-46E3B7?logo=render&logoColor=black)

## About the Project

My Bot lets users register, log in, and hold multiple AI conversations that are stored in MongoDB and tied to their account. Authentication uses JWTs stored in HTTP-only cookies, and every chat query is scoped to the logged-in user. The project covers the full flow: React UI, REST API, database design, third-party AI integration, and cloud deployment.

## Features

- User registration and login
- Password hashing with bcrypt
- JWT authentication via HTTP-only cookies
- Protected frontend routes and backend authentication middleware
- AI conversations powered by Google Gemini
- Multiple conversations per user with persistent history in MongoDB
- Automatic chat title generated from the first user message
- Delete conversations
- Typing indicator while the AI generates a response
- Responsive chat interface
- User-specific chat access

## Tech Stack

| Layer | Technologies |
| --- | --- |
| Frontend | React.js, JavaScript (ES6+), Tailwind CSS, React Router, Context API |
| Backend | Node.js, Express.js, REST API |
| Database | MongoDB Atlas, Mongoose |
| AI | Google Gemini API, `@google/genai` SDK |
| Authentication | JSON Web Tokens (JWT), bcrypt, HTTP-only cookies |
| Deployment | Vercel (frontend), Render (backend), MongoDB Atlas (database) |

## System Architecture

The React frontend calls the Express REST API with `credentials: "include"` so the browser sends the authentication cookie on every request. The API validates the user, reads and writes conversations in MongoDB through Mongoose, and calls the Gemini API to generate replies.

```
React (Vercel)  →  Express API (Render)  →  MongoDB Atlas
                          ↓
                    Google Gemini API
```

## Authentication Flow

```mermaid
sequenceDiagram
    participant U as User
    participant F as React Frontend
    participant B as Express Backend
    participant D as MongoDB

    U->>F: Submit login details
    F->>B: POST /api/auth/login (credentials: include)
    B->>D: Find user by email
    B->>B: Verify password with bcrypt
    B->>B: Sign JWT with jsonwebtoken
    B-->>F: Set HTTP-only cookie "token"
    F->>B: Protected request (cookie sent automatically)
    B->>B: AuthMiddleware reads req.cookies?.token
    B->>B: jwt.verify() and attach req.user
    B-->>F: Protected response
```

The login response does not return the JWT in the JSON body, and no token is stored in `localStorage`. Protected controllers read the user ID from `req.user.userId`.

## Chat Request Flow

```mermaid
flowchart TD
    A[User sends message] --> B[POST /api/chat]
    B --> C{Valid chat ID and message?}
    C -- No --> X[Error response]
    C -- Yes --> D{Chat belongs to req.user?}
    D -- No --> X
    D -- Yes --> E[Generate reply with Gemini]
    E --> F[Save user and assistant messages in the Chat document]
    F --> G{First user message?}
    G -- Yes --> H[Set title to first 40 characters]
    G -- No --> I[Keep existing title]
    H --> J[Return updated chat]
    I --> J
```

Responses are returned in full once generated. Streaming is not implemented.

## Project Structure

**Backend**

```
backend/
├── config/
│   └── db.js
├── controllers/
│   ├── AuthControllers.js
│   └── ChatControllers.js
├── middleware/
│   └── AuthMiddleware.js
├── models/
│   ├── User.js
│   └── Chat.js
├── routes/
│   ├── AuthRoutes.js
│   └── ChatRoutes.js
├── utils/
├── app.js
└── server.js
```

| Folder / File | Responsibility |
| --- | --- |
| `config/` | MongoDB connection setup |
| `controllers/` | Request handling for authentication and chat logic, including Gemini calls |
| `middleware/` | JWT verification for protected routes |
| `models/` | Mongoose schemas for users and chats |
| `routes/` | Route definitions that map endpoints to controllers |
| `utils/` | Helper modules |
| `app.js` | Express app setup and router mounting |
| `server.js` | Server entry point |

**Frontend**

```
src/
├── Components/
│   ├── ChatInput.jsx
│   ├── ChatMessages.jsx
│   ├── MessageBubble.jsx
│   ├── Sidebar.jsx
│   └── TypingIndicator.jsx
├── Context/
│   ├── AuthContext.js
│   └── AuthContextProvider.jsx
├── Pages/
│   ├── Chat.jsx
│   ├── Login.jsx
│   ├── Register.jsx
│   ├── ProtectedRoutes.jsx
│   └── PublicRoutes.jsx
├── App.jsx
└── main.jsx
```

| File | Responsibility |
| --- | --- |
| `Sidebar.jsx` | Lists conversations and handles creating and deleting chats |
| `ChatMessages.jsx` / `MessageBubble.jsx` | Render the conversation and individual messages |
| `ChatInput.jsx` | Message input and submission |
| `TypingIndicator.jsx` | Shown while the AI response is loading |
| `AuthContext.js` / `AuthContextProvider.jsx` | Global authentication state via Context API |
| `ProtectedRoutes.jsx` / `PublicRoutes.jsx` | Route guards for logged-in and logged-out users |
| `Chat.jsx`, `Login.jsx`, `Register.jsx` | Application pages |

## API Reference

Routers are mounted in `app.js` as `/api/auth` and `/api/chat`.

**Authentication**

| Method | Endpoint | Description | Access |
| --- | --- | --- | --- |
| POST | `/api/auth/register` | Register a user | Public |
| POST | `/api/auth/login` | Login | Public |
| POST | `/api/auth/logout` | Logout | Public |
| GET | `/api/auth/me` | Get logged-in user | Protected |

**Chat**

| Method | Endpoint | Description | Access |
| --- | --- | --- | --- |
| GET | `/api/chat/all` | Get all user conversations | Protected |
| GET | `/api/chat/:chatId` | Get a specific conversation | Protected |
| POST | `/api/chat/createchat` | Create a new conversation | Protected |
| POST | `/api/chat` | Send a message and receive a Gemini response | Protected |
| DELETE | `/api/chat/:chatId` | Delete a conversation | Protected |

## Database Design

MongoDB contains two collections. One `User` can own many `Chat` documents, and each `Chat` embeds its own messages in an array. Messages are not stored in a separate collection.

```mermaid
erDiagram
    USER ||--o{ CHAT : owns
    USER {
        ObjectId _id
        string name
        string email
        string password
        date timestamps
    }
    CHAT {
        ObjectId _id
        ObjectId user
        string title
        array messages
        date timestamps
    }
```

Each embedded message contains `role`, `content`, and `createdAt`.

## Getting Started

**Prerequisites:** Node.js, a MongoDB Atlas connection string, and a Google Gemini API key.

```bash
# 1. Clone the repository
git clone https://github.com/taj728/Chatbot.git
cd Chatbot

# 2. Install and configure the backend
cd backend
npm install
# create backend/.env (see Environment Variables)

# 3. Install and configure the frontend
cd ../frontend
npm install
# create frontend/.env (see Environment Variables)
```

Run each application in its own terminal:

```bash
# Backend
cd backend
npm run dev

# Frontend
cd frontend
npm run dev
```

The frontend runs at `http://localhost:5173` and the backend at `http://localhost:3000`.

## Environment Variables

**Backend (`backend/.env`)**

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
API_KEY=your_gemini_api_key
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

**Frontend (`frontend/.env`)**

```env
VITE_API_URL=http://localhost:3000
```

Never commit real environment values to GitHub. Keep `.env` files in `.gitignore`.

## Deployment

| Part | Platform |
| --- | --- |
| Frontend | Vercel |
| Backend | Render |
| Database | MongoDB Atlas |

- `VITE_API_URL` must point to the deployed backend API.
- `CLIENT_URL` must point to the deployed frontend.
- In production, the cookie is configured with `secure` and `sameSite: "none"` so it works across the Vercel and Render domains.

## Security

- Passwords are hashed with bcrypt before storage.
- JWTs are stored in HTTP-only cookies, so client-side JavaScript cannot read them.
- Authentication middleware verifies the JWT on every protected route.
- Secrets and API keys are kept in environment variables.
- CORS is configured with credentials enabled for the frontend origin.
- Chat queries are scoped to the authenticated user, so users can only access their own conversations.

## Author

**Taj**
GitHub: [github.com/taj728](https://github.com/taj728)
