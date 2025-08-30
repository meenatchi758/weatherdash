import React from "react";
import "./WeatherCard.css";

const WeatherCard = ({ city, temperature, condition = "Sunny" }) => {
  return (
    <div className="weather-card">
      <h2 className="city">{city}</h2>

      <p className="temp">{temperature}°C</p>

      <p className="condition">
        {condition === "Sunny" && "☀️ Sunny"}
        {condition === "Rainy" && "🌧️ Rainy"}
        {condition === "Cloudy" && "☁️ Cloudy"}
      </p>

      <p className="message">
        {temperature > 30 ? "Hot Day 🌞" : "Cool Day ❄️"}
      </p>
    </div>
  );
};

export default WeatherCard;
