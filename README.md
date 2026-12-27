# 🌦️ Smart Weather Forecast

A smart and user-friendly weather forecasting application that provides real-time weather information based on the searched city.

## 📌 About the Project

Smart Weather Forecast is a full-stack web application developed using React.js, Node.js, Express.js, and MongoDB. Users can search for cities and view current weather conditions. The application also provides user authentication, search history, and favourite cities.

## ✨ Features

- 🔐 User Registration and Login
- 🌍 Search Weather by City
- 🌡️ Real-Time Temperature and Weather Conditions
- 💧 Humidity Information
- 💨 Wind Speed Details
- 🕒 Search History
- ❤️ Add Cities to Favourites
- 🗄️ MongoDB Database Integration
- 🔑 JWT Authentication

## 🛠️ Technologies Used

**Frontend**
- React.js
- HTML
- CSS
- JavaScript

**Backend**
- Node.js
- Express.js
- MongoDB
- JWT Authentication

**API**
- OpenWeatherMap API

**Tools**
- Visual Studio Code
- Git and GitHub
- Postman

## 📂 Project Structure

```text
Smart-Weather-Forecast/
│
├── backend/
│   ├── config/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── public/
├── src/
│   ├── assets/
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
│
├── .gitignore
├── package.json
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/jayasree-m-developer/Smart-Weather-Forecast.git
```

### 2. Install Frontend Dependencies

```bash
npm install
```

### 3. Install Backend Dependencies

```bash
cd backend
npm install
```

### 4. Configure Environment Variables

Create a `.env` file inside the backend folder.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
WEATHER_API_KEY=your_openweathermap_api_key
JWT_SECRET=your_secret_key
```

Replace the placeholder values with your actual credentials.

### 5. Run the Application

Start the backend using the start script configured in `backend/package.json`.

Start the frontend from the project root:

```bash
npm run dev
```

Open the local URL displayed in your terminal.

## 🔒 Security

- Environment variables are stored in `.env`.
- Sensitive credentials are excluded using `.gitignore`.
- JWT is used for authentication.

## 👩‍💻 Developer

**Jayasree Mariappan**

GitHub: [jayasree-m-developer](https://github.com/jayasree-m-developer)

## 🌐 Live Deployment

**Frontend (Vercel):** https://vercel.com/shoppingapp1/smart-weather-forecast

**Backend (Render):** https://smart-weather-forecast-sr8g.onrender.com

## 💻 Source Code

GitHub: https://github.com/jayasree-m-developer/Smart-Weather-Forecast


