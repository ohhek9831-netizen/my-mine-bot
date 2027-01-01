const express = require("express");
const mineflayer = require("mineflayer");
const { Movements, pathfinder, goals } = require("mineflayer-pathfinder");

const app = express();
const PORT = process.env.PORT || 5000;

app.get("/", (req, res) => res.send("Bot is alive!"));
app.get("/ping", (req, res) => res.send("pong"));

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

let bot = null;

function connectBot() {
  bot = mineflayer.createBot({
    username: "Sanjeev",
    auth: "offline",
    host: "sanjeevjoin.aternos.me",
    port: 61448,
    version: false // Auto-detects version
  });

  bot.on("spawn", () => {
    console.log("Bot spawned successfully!");
  });

  // Anti-AFK Loop
  const antiAfk = setInterval(() => {
    if (bot && bot.entity) {
      bot.swingArm();
      bot.look(bot.entity.yaw + 1, 0, true);
    }
  }, 10000);

  // A failed connection can report "error" without ever reporting "end",
  // so both reconnect, but only once per bot
  const current = bot;
  let reconnecting = false;
  function reconnect(reason) {
    if (reconnecting) return;
    reconnecting = true;
    console.log(`Bot disconnected (${reason}), attempting reconnect...`);
    clearInterval(antiAfk);
    current.end();
    setTimeout(connectBot, 5000);
  }

  bot.on("error", (err) => {
    console.log("Bot error:", err);
    reconnect("error");
  });

  bot.on("kicked", (reason) => {
    console.log("Bot kicked:", JSON.stringify(reason));
  });

  bot.on("end", reconnect);
}

connectBot();
