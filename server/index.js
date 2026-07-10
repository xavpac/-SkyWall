require("dotenv").config();

const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3001;

// Vérification du serveur
app.get("/", (req, res) => {
  res.json({
    application: "FlightWall",
    status: "OK",
    message: "Serveur opérationnel ✈️",
  });
});

// Test OpenSky
app.get("/api/flights", async (req, res) => {
  try {
    const response = await axios.get(
      "https://opensky-network.org/api/states/all",
      {
        auth: {
          username: process.env.OPENSKY_USERNAME,
          password: process.env.OPENSKY_PASSWORD,
        },
        timeout: 10000,
      }
    );

    res.json({
      success: true,
      total: response.data.states.length,
      time: response.data.time,
      states: response.data.states,
    });
  } catch (error) {
    console.error(error.response?.data || error.message);

    res.status(500).json({
      success: false,
      error: error.response?.data || error.message,
    });
  }
});

app.listen(PORT, () => {
  console.log(`✅ FlightWall Server lancé sur http://localhost:${PORT}`);
});