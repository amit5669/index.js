// index.js
import express from "express";
import bodyParser from "body-parser";

const app = express();
app.use(bodyParser.json());

// This route will handle incoming messages (simulate WhatsApp messages)
app.post("/webhook", (req, res) => {
  const msg = req.body.message?.toLowerCase();

  let reply = "Hi 👋! I can take your restaurant orders via WhatsApp.";

  if (msg?.includes("menu")) {
    reply = "Today's menu 🍕: Veg Pizza, Burger, and Pasta.";
  } else if (msg?.includes("order")) {
    reply = "Sure! Please tell me the dish name 🍽️";
  } else if (msg?.includes("thanks")) {
    reply = "You're welcome! Have a great day 😊";
  }

  res.json({ reply });
});

app.listen(3000, () => console.log("🤖 AI Bot demo running on port 3000"));
