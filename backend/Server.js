const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const routes = require("./Route/Route");
require("dotenv").config();

const app = express();

app.use(cors());


app.use(express.json());

app.use("/api", routes);


if (process.env.NODE_ENV !== "test") {
  const mongoUri = process.env.MONGO_URI || "mongodb://localhost:27017/micromania";
  
  mongoose
    .connect(mongoUri)
    .then(() => {
      console.log(`MongoDB connecté (local) sur la DB micromania`);
      const PORT = process.env.PORT || 10000;
      app.listen(PORT, () => {
        console.log(`Serveur lancé sur http://localhost:${PORT}`);
      });
    })
    .catch((err) => console.error("Erreur MongoDB :", err));
}

module.exports = app;
