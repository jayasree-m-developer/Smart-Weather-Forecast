import React, { useState, useEffect } from "react";
import "./App.css";

const API_URL = "https://smart-weather-forecast-sr8g.onrender.com/api";

function App() {
  // Authentication states
  const [token, setToken] = useState(
    () => localStorage.getItem("weatherToken") || ""
  );

  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("weatherUser")) || null;
    } catch {
      return null;
    }
  });

  const [authMode, setAuthMode] = useState("login");
  const [authName, setAuthName] = useState("");
  const [authEmail, setAuthEmail] = useState("");
  const [authPassword, setAuthPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [authMessage, setAuthMessage] = useState("");
  const [authLoading, setAuthLoading] = useState(false);

  // Weather states
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // History and favourite states
  const [history, setHistory] = useState([]);
  const [favourites, setFavourites] = useState([]);

  // Save login details
  const saveLogin = (loginToken, loginUser) => {
    localStorage.setItem("weatherToken", loginToken);
    localStorage.setItem("weatherUser", JSON.stringify(loginUser));

    setToken(loginToken);
    setUser(loginUser);
  };

  // Logout
  const logout = () => {
    localStorage.removeItem("weatherToken");
    localStorage.removeItem("weatherUser");

    setToken("");
    setUser(null);

    setWeather(null);
    setCity("");
    setHistory([]);
    setFavourites([]);

    setAuthEmail("");
    setAuthPassword("");
    setAuthError("");
    setAuthMessage("");
    setError("");
  };

  // Common authorization headers
  const getAuthHeaders = () => ({
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json"
  });

  // Handle expired or invalid token
  const handleUnauthorized = () => {
    alert("Your session has expired. Please login again.");
    logout();
  };

  // REGISTER AND LOGIN
  const handleAuth = async (e) => {
    e.preventDefault();

    setAuthError("");
    setAuthMessage("");

    if (!authEmail.trim() || !authPassword) {
      setAuthError("Please enter email and password");
      return;
    }

    if (authMode === "register" && !authName.trim()) {
      setAuthError("Please enter your name");
      return;
    }

    try {
      setAuthLoading(true);

      const endpoint =
        authMode === "register" ? "register" : "login";

      const body =
        authMode === "register"
          ? {
              name: authName.trim(),
              email: authEmail.trim(),
              password: authPassword
            }
          : {
              email: authEmail.trim(),
              password: authPassword
            };

      const response = await fetch(
        `${API_URL}/auth/${endpoint}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(body)
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Authentication failed");
      }

      if (authMode === "register") {
        setAuthMessage("Registration successful! Please login.");
        setAuthMode("login");
        setAuthName("");
        setAuthPassword("");
      } else {
        saveLogin(data.token, data.user);

        setAuthPassword("");
        setAuthError("");
        setAuthMessage("");
      }

    } catch (error) {
      setAuthError(error.message);
    } finally {
      setAuthLoading(false);
    }
  };

  // GET USER SEARCH HISTORY
  const getHistory = async () => {
    if (!token) return;

    try {
      const response = await fetch(`${API_URL}/history`, {
        headers: getAuthHeaders()
      });

      const data = await response.json();

      if (response.status === 401) {
        handleUnauthorized();
        return;
      }

      if (response.ok) {
        setHistory(data);
      } else {
        console.log(data.message);
      }

    } catch (error) {
      console.log("History Error:", error.message);
    }
  };

  // GET USER FAVOURITES
  const getFavourites = async () => {
    if (!token) return;

    try {
      const response = await fetch(`${API_URL}/favourites`, {
        headers: getAuthHeaders()
      });

      const data = await response.json();

      if (response.status === 401) {
        handleUnauthorized();
        return;
      }

      if (response.ok) {
        setFavourites(data);
      } else {
        console.log(data.message);
      }

    } catch (error) {
      console.log("Favourite Error:", error.message);
    }
  };

  // Load history and favourites after login
  useEffect(() => {
    if (token) {
      getHistory();
      getFavourites();
    }
  }, [token]);

  // SEARCH WEATHER
  const searchWeather = async (searchCity = city) => {
    if (!searchCity.trim()) {
      setError("Please enter a city name");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setWeather(null);

      const response = await fetch(
        `${API_URL}/weather/${encodeURIComponent(searchCity.trim())}`,
        {
          headers: getAuthHeaders()
        }
      );

      const data = await response.json();

      if (response.status === 401) {
        handleUnauthorized();
        return;
      }

      if (!response.ok) {
        throw new Error(data.message || "Weather not found");
      }

      setWeather(data);
      setCity(data.name);

      await getHistory();

    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  // ADD FAVOURITE
  const addFavourite = async () => {
    if (!weather) return;

    try {
      const response = await fetch(`${API_URL}/favourites`, {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify({
          city: weather.name,
          country: weather.sys.country
        })
      });

      const data = await response.json();

      if (response.status === 401) {
        handleUnauthorized();
        return;
      }

      if (!response.ok) {
        throw new Error(data.message || "Unable to add favourite");
      }

      alert(data.message);
      await getFavourites();

    } catch (error) {
      alert(error.message);
    }
  };

  // DELETE FAVOURITE
  const deleteFavourite = async (id) => {
    try {
      const response = await fetch(`${API_URL}/favourites/${id}`, {
        method: "DELETE",
        headers: getAuthHeaders()
      });

      const data = await response.json();

      if (response.status === 401) {
        handleUnauthorized();
        return;
      }

      if (!response.ok) {
        throw new Error(data.message || "Unable to delete favourite");
      }

      await getFavourites();

    } catch (error) {
      alert(error.message);
    }
  };

  // DELETE ONE HISTORY
  const deleteHistory = async (id) => {
    try {
      const response = await fetch(`${API_URL}/history/${id}`, {
        method: "DELETE",
        headers: getAuthHeaders()
      });

      const data = await response.json();

      if (response.status === 401) {
        handleUnauthorized();
        return;
      }

      if (!response.ok) {
        throw new Error(data.message || "Unable to delete history");
      }

      await getHistory();

    } catch (error) {
      alert(error.message);
    }
  };

  // CLEAR ALL HISTORY
  const clearHistory = async () => {
    if (!window.confirm("Are you sure you want to clear all history?")) {
      return;
    }

    try {
      const response = await fetch(`${API_URL}/history`, {
        method: "DELETE",
        headers: getAuthHeaders()
      });

      const data = await response.json();

      if (response.status === 401) {
        handleUnauthorized();
        return;
      }

      if (!response.ok) {
        throw new Error(data.message || "Unable to clear history");
      }

      setHistory([]);

    } catch (error) {
      alert(error.message);
    }
  };

  // LOGIN / REGISTER PAGE
  if (!token || !user) {
    return (
      <div className="app auth-page">

        <div className="auth-card">

          <h1>🌤 Weather Forecast</h1>

          <p className="auth-subtitle">
            Check the weather of any city
          </p>

          <div className="auth-tabs">

            <button
              type="button"
              className={authMode === "login" ? "active" : ""}
              onClick={() => {
                setAuthMode("login");
                setAuthError("");
                setAuthMessage("");
              }}
            >
              Login
            </button>

            <button
              type="button"
              className={authMode === "register" ? "active" : ""}
              onClick={() => {
                setAuthMode("register");
                setAuthError("");
                setAuthMessage("");
              }}
            >
              Register
            </button>

          </div>

          <form onSubmit={handleAuth}>

            {authMode === "register" && (
              <input
                type="text"
                placeholder="Enter your name"
                value={authName}
                onChange={(e) => setAuthName(e.target.value)}
              />
            )}

            <input
              type="email"
              placeholder="Enter your email"
              value={authEmail}
              onChange={(e) => setAuthEmail(e.target.value)}
            />

            <input
              type="password"
              placeholder="Enter your password"
              value={authPassword}
              onChange={(e) => setAuthPassword(e.target.value)}
            />

            {authError && (
              <p className="error">{authError}</p>
            )}

            {authMessage && (
              <p className="success-message">{authMessage}</p>
            )}

            <button type="submit" disabled={authLoading}>
              {authLoading
                ? "Please wait..."
                : authMode === "register"
                ? "Create Account"
                : "Login"}
            </button>

          </form>

          <p className="auth-switch">
            {authMode === "login"
              ? "Don't have an account?"
              : "Already have an account?"}

            <button
              type="button"
              onClick={() => {
                setAuthMode(
                  authMode === "login" ? "register" : "login"
                );
                setAuthError("");
                setAuthMessage("");
              }}
            >
              {authMode === "login" ? " Register" : " Login"}
            </button>
          </p>

        </div>

      </div>
    );
  }

  // MAIN WEATHER APP
  return (
    <div className="app">

      <header className="main-header">

        <div>
          <h1>🌤 Weather Forecast</h1>
          <p>Check the weather of any city</p>
        </div>

        <div className="user-info">
          <span>Welcome, {user.name}!</span>

          <button onClick={logout}>
            Logout
          </button>
        </div>

      </header>

      {/* SEARCH SECTION */}
      <section className="search-section">

        <input
          type="text"
          placeholder="Enter city name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") searchWeather();
          }}
        />

        <button onClick={() => searchWeather()} disabled={loading}>
          {loading ? "Searching..." : "Search"}
        </button>

      </section>

      {error && <p className="error">{error}</p>}

      {loading && <p>Loading weather details...</p>}

      {/* WEATHER DETAILS */}
      {weather && (
        <section className="weather-card">

          <h2>
            {weather.name}, {weather.sys.country}
          </h2>

          <img
            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
            alt="Weather icon"
          />

          <h1>{Math.round(weather.main.temp)}°C</h1>

          <h3>{weather.weather[0].description}</h3>

          <p>💧 Humidity: {weather.main.humidity}%</p>

          <p>💨 Wind Speed: {weather.wind.speed} m/s</p>

          <button onClick={addFavourite}>
            ⭐ Add to Favourites
          </button>

        </section>
      )}

      {/* SEARCH HISTORY */}
      <section className="data-section">

        <div className="section-heading">
          <h2>🕒 Search History</h2>

          {history.length > 0 && (
            <button onClick={clearHistory}>
              Clear All
            </button>
          )}
        </div>

        {history.length === 0 ? (
          <p>No search history available</p>
        ) : (
          history.map((item) => (
            <div className="history-item" key={item._id}>

              <div>
                <h3>{item.city}, {item.country}</h3>
                <p>{Math.round(item.temperature)}°C</p>
                <p>{item.description}</p>

                {/* ATTRACTIVE DATE AND TIME */}
                <div className="datetime-box">

                  <span className="date-icon">📅</span>

                  <div className="datetime-content">

                    <span className="datetime-label">
                      SEARCHED ON
                    </span>

                    <strong>
                      {new Date(item.searchedAt).toLocaleDateString(
                        "en-IN",
                        {
                          day: "2-digit",
                          month: "short",
                          year: "numeric"
                        }
                      )}
                    </strong>

                    <span className="datetime-time">
                      🕒 {new Date(item.searchedAt).toLocaleTimeString(
                        "en-IN",
                        {
                          hour: "2-digit",
                          minute: "2-digit",
                          hour12: true
                        }
                      )}
                    </span>

                  </div>

                </div>

              </div>

              <div>
                <button onClick={() => searchWeather(item.city)}>
                  Search
                </button>

                <button onClick={() => deleteHistory(item._id)}>
                  Delete
                </button>
              </div>

            </div>
          ))
        )}

      </section>

      {/* FAVOURITE CITIES */}
      <section className="data-section">

        <h2>⭐ Favourite Cities</h2>

        {favourites.length === 0 ? (
          <p>No favourite cities added</p>
        ) : (
          favourites.map((item) => (
            <div className="favourite-item" key={item._id}>

              <div>
                <h3>{item.city}, {item.country}</h3>
              </div>

              <div>
                <button onClick={() => searchWeather(item.city)}>
                  View Weather
                </button>

                <button onClick={() => deleteFavourite(item._id)}>
                  Remove
                </button>
              </div>

            </div>
          ))
        )}

      </section>

      <footer>
        <p>Weather Forecast App | Powered by OpenWeatherMap</p>
      </footer>

    </div>
  );
}

export default App;
