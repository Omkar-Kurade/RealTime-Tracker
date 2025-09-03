# 🌍 Real-Time Location Tracker

A Node.js + Express + Socket.IO + Leaflet.js project for tracking multiple users' live locations on an interactive map.  
Each connected user can share their **GPS position** in real time, and other users will see them as markers with usernames.

---

## ✨ Features
- 📍 **Real-time GPS tracking** using WebSockets (Socket.IO).
- 👥 Supports **multiple users** at once — each gets their own marker.
- 📝 **Usernames** shown on markers for identification.
- 🎯 **Accuracy circle** around each user’s location.
- 🔄 Updates continuously with `navigator.geolocation.watchPosition`.
- 🗺️ Map powered by [Leaflet](https://leafletjs.com/) and [OpenStreetMap](https://www.openstreetmap.org/).

---

## 🛠️ Tech Stack
- **Backend:** Node.js, Express.js, Socket.IO  
- **Frontend:** EJS, Leaflet.js, HTML, CSS, JavaScript  
- **Map Tiles:** OpenStreetMap  

---

## 📂 Project Structure
