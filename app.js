const express = require("express"); // Sets up express server and the EJS view engine
const axios = require("axios");
const app = express();
const PORT = 3000;

app.set("view engine", "ejs");

app.use(express.static("public")); // serve static files like .css

// --- Homepage ----
// displays homepage w form to type name
app.get("/", (req, res) => {
  res.render("index");  // render views/index.ejs
});

// --Joke page ---
// gets joke from JokeAPY and displays it on new page
app.get("/joke", async (req, res) => {
  const name = req.query.name || "Friend"; //default to friend, grab name from the form

  // get a single part joke from JokeAPI
  try {
    const response = await axios.get(
      "https://v2.jokeapi.dev/joke/Any?type=single"
    );

    const jokeData = response.data; // extracts data from API response

    if (jokeData && jokeData.joke) {
        // render joke page with joke and users name
      res.render("joke", {
        name: name,
        joke: jokeData.joke
      });
    } else {
        // if API is missing a joke, show this message
      res.render("joke", {
        name: name,
        joke: "Hmm… you messed up. Type someting else."
      });
    }
  } catch (error) {
    // if api request fails, logs the error and shows message
    console.error(error);
    res.render("joke", {
      name: name,
      joke: "oh no, I lost your joke on the way...try again maybe."
    });
  }
});
// starts the server
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});