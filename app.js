const express = require("express");

// native node module for making get requests to external servers
const https = require("https");
require ("dotenv").config()
const app = express();
const port = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));
app.set("view engine", "ejs");

// handles data request from the browser
app.get("/", (req, res) => {
  res.render("index"); // render the form landing page
});

app.post("/", (req, res) => {
  const cityName = req.body.cityName;
  const apiKey = process.env.MC_API_KEY;
  const units = "metric";

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}&units=${units}`;

  https.get(url, (response) => {
    console.log("Status Code:", response.statusCode);

    // Handle invalid city or API error
    if (response.statusCode !== 200) {
      return res.send(`
        <h1>❌ Oops! Could not find "${cityName}"</h1>
        <p>Status Code: ${response.statusCode}</p>
        <a href="/" class="btn btn-primary mt-3">Try another city</a>
      `);
    }

    response.on("data", (data) => {
      try {
        const weatherData = JSON.parse(data);

        const temp = weatherData.main.temp;
        const desc = weatherData.weather[0].description;
        const icon = weatherData.weather[0].icon;
        const imageURL = `https://openweathermap.org/img/wn/${icon}@2x.png`;

        res.render("Weather" , {
          cityName : cityName ,
          temp : temp,
          desc : desc,
          imageURL : imageURL
        });

      } catch (err) {
        console.error("JSON parsing error:", err);
        res.send(`
          <h1>Server Error</h1>
          <p>Could not parse weather data.</p>
        `);
      }
    });
  });
});

app.listen(port, () => {
  console.log(`server is running on port ${port}`);
});
