const axios = require("axios");

async function getQuote() {
  try {
    const response = await axios.get("https://zenquotes.io/api/random");

    const quote = response.data[0].q;
    const author = response.data[0].a;

    console.log("Here's a motivational quote for you:");
    console.log(`"${quote}" - ${author}`);
  } catch (error) {
    console.log("Could not fetch a quote. Try again later.");
  }
}

getQuote();