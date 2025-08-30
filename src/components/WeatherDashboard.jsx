import React from "react";
import WeatherCard from "./WeatherCard";
import "./WeatherDashboard.css";

const WeatherDashboard = () => {
  const cities = [
    { id: 1, city: "Chennai", temperature: 35, condition: "Sunny" },
    { id: 2, city: "Mumbai", temperature: 28, condition: "Rainy" },
    { id: 3, city: "Bangalore", temperature: 25, condition: "Cloudy" },
    { id: 4, city: "Delhi", temperature: 38 }, // no condition → default Sunny
  ];

  return (
    <div className="dashboard">
      <h1 className="title">🌍 Weather Dashboard</h1>
      <div className="card-container">
        {cities.map((c) => (
          <WeatherCard
            key={c.id}
            city={c.city}
            temperature={c.temperature}
            condition={c.condition}
          />
        ))}
      </div>
    </div>
  );
};

export default WeatherDashboard;
