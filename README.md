# Zync — Real-Time Chat Application

A full-stack real-time chat application supporting one-on-one and group messaging, built with Socket.io for instant communication and JWT for secure authentication.

---

## Tech Stack

`React.js` `Node.js` `Express.js` `Socket.io` `MongoDB` `JWT` `Tailwind CSS`

---

## Features

- **Real-Time Messaging** — Instant one-on-one and group chat powered by Socket.io
- **JWT Authentication** — Secure login with protected messaging channels
- **Message Persistence** — Full chat history stored and retrieved from MongoDB
- **Typing Indicators** — Live feedback when another user is typing
- **Online/Offline Status** — Real-time presence tracking for all users
- **Group Chats** — Create and manage group conversations
- **Responsive UI** — Clean, mobile-friendly interface built with Tailwind CSS

---

## Project Structure

```
zync/
├── client/               # React.js frontend
│   ├── src/
│   │   ├── components/   # Chat UI components
│   │   ├── pages/        # Login, Signup, Chat pages
│   │   └── context/      # Socket & auth context
├── server/               # Node.js + Express backend
│   ├── routes/           # API routes
│   ├── controllers/      # Message & user logic
│   ├── models/           # Mongoose schemas
│   └── socket/           # Socket.io event handlers
```

---

## Getting Started

### Prerequisites

- Node.js v18+
- MongoDB (local or Atlas)

### Installation

```bash
# Clone the repository
git clone https://github.com/shaik-ahmed-ali/zync.git
cd zync

# Install server dependencies
cd server && npm install

# Install client dependencies
cd ../client && npm install
```

### Environment Variables

Create a `.env` file in the `server/` directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

### Run the App

```bash
# Start backend
cd server && npm run dev

# Start frontend
cd client && npm start
```

---

## Author

**Shaik Ahmed Ali**
[LinkedIn](https://www.linkedin.com/in/shaik-ahmed-ali-130b80253/) · shaikahmed.ali1221@gmail.com
