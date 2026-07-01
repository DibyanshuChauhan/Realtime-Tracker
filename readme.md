# 📍 Real-Time Location Tracker

A real-time location tracking application built with **Node.js**, **Express.js**, **Socket.IO**, **EJS**, and **Leaflet.js**. The application tracks and displays the live location of connected users on an interactive map using WebSocket communication.

---

## 🚀 Live Demo

🔗 **Project Link:**  
https://realtime-tracker-xbug.onrender.com

---

## 📖 Overview

Real-Time Location Tracker is a backend-focused project that demonstrates how real-time communication works between clients and servers using **Socket.IO**.

When a user grants location permission, their latitude and longitude are captured using the browser's **Geolocation API**. These coordinates are sent to the server through Socket.IO and instantly broadcast to all connected users. The frontend then updates the map in real time using **Leaflet.js**.

This project helped me understand:

- WebSocket communication
- Real-time event handling
- Express.js server architecture
- Socket.IO
- Browser Geolocation API
- Interactive maps with Leaflet

---

## ✨ Features

- 📍 Real-time location tracking
- ⚡ Instant location updates using Socket.IO
- 🗺️ Interactive map powered by Leaflet.js
- 👥 Multiple users can connect simultaneously
- 📱 Clean and responsive interface
- 🌐 Deployed on Render

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| Node.js | JavaScript Runtime |
| Express.js | Backend Framework |
| Socket.IO | Real-Time Communication |
| EJS | Templating Engine |
| Leaflet.js | Interactive Maps |
| HTML5 | Structure |
| CSS3 | Styling |
| JavaScript | Client-side Logic |

---

## 📂 Project Structure

```text
REALTIME-TRACKER/
│
├── node_modules/
│
├── src/
│   ├── public/
│   │   ├── css/
│   │   │   └── style.css
│   │   │
│   │   └── js/
│   │       └── script.js
│   │
│   ├── views/
│   │   └── index.ejs
│   │
│   └── app.js
│
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

---

## 🏗️ Architecture

```text
Browser
   │
   ▼
Geolocation API
   │
   ▼
Socket.IO Client (script.js)
   │
   ▼
Express Server (server.js)
   │
   ▼
Socket.IO Server
   │
   ▼
Broadcast Updated Location
   │
   ▼
Leaflet Map (index.ejs)
```

---

## ⚙️ Installation

### Clone the repository

```bash
git clone https://github.com/DibyanshuChauhan/realtime-tracker.git
```

### Navigate to the project

```bash
cd realtime-tracker
```

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm start
```

or

```bash
node server.js
```

Open your browser and visit:

```text
http://localhost:3000
```

---

## 🔄 How It Works

1. A user opens the application.
2. The browser requests permission to access the user's location.
3. The Geolocation API retrieves the user's latitude and longitude.
4. The client sends the location to the server through Socket.IO.
5. The server broadcasts the updated coordinates to every connected client.
6. Leaflet.js updates the marker position on the map instantly.

---

## 🎯 Future Improvements

- 🔗 Share live location using a unique link
- 👤 User authentication
- 🔒 Private tracking rooms
- 🕒 Location history
- 📱 Better mobile experience
- 📍 Custom map markers
- 👥 Display usernames with markers
- 🛡️ Secure location sharing

---

## 📚 What I Learned

Through this project, I gained practical experience with:

- Express.js
- Socket.IO
- Event-driven programming
- WebSocket communication
- Browser Geolocation API
- Leaflet.js
- EJS templating
- Building real-time web applications
- Deploying Node.js applications on Render

---

## 🙏 Acknowledgements

A special thanks to **Harsh Vandana Sharma** and **Sheryians Coding School** for teaching the concepts of real-time application development through their YouTube content. This project was built while learning from those sessions and helped me strengthen my backend development skills.

---

## 🤝 Contributing

Contributions, suggestions, and feature requests are always welcome.

If you'd like to improve this project:

1. Fork the repository
2. Create a new feature branch
3. Commit your changes
4. Open a Pull Request

---

## ⭐ Support

If you found this project helpful or interesting, please consider giving it a **⭐ Star** on GitHub.

It motivates me to build more real-world projects and continue learning.

---

## 📬 Connect With Me

**GitHub:** https://github.com/DibyanshuChauhan

**LinkedIn:** https://www.linkedin.com/in/divyanshu011/

---

### Made with ❤️ using Node.js, Express.js, Socket.IO & Leaflet.js