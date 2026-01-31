const express = require("express");
const app = express();
const port = 3000;
const https = require("https");// native node module for making get requests to external servers
require ("dotenv").config()
const date  = require (__dirname + "/public/JS/date.js");
const day = date.getDate();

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

    let data = "";

    response.on("data", (chunk) => { //accumulates all the data before parsing data
      data += chunk;
    });

    response.on("end", () => { // waits for complete response before parsing data
      try {
        const weatherData = JSON.parse(data);
        console.log( weatherData);

        const temp = weatherData.main.temp;
        const desc = weatherData.weather[0].description;
        const icon = weatherData.weather[0].icon;
        const imageURL = `https://openweathermap.org/img/wn/${icon}@2x.png`;

        res.render("Weather" , {
          cityName : cityName ,
          temp : temp,
          desc : desc,
          imageURL : imageURL,
          day: day
        });

      } catch (err) {
        console.error("JSON parsing error:", err);
        res.send(`
          <h1>Server Error</h1>
          <p>Could not parse weather data.</p>
        `);
      }
    });

  }).on("error", (err) => { //catches network error without crashing
    console.error("API request error:", err);
    res.render("error")
  });
});

app.listen(port, () => {
  console.log(`server is running on port ${port}`);
});
