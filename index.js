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

  bot.on("error", (err) => {
    console.log("Bot error:", err);
  });

  // Anti-AFK Loop
  const antiAfk = setInterval(() => {
    if (bot && bot.entity) {
      bot.swingArm();
      bot.look(bot.entity.yaw + 1, 0, true);
    }
  }, 10000);

  // "end" follows errors and kicks, so this is the only place that reconnects
  bot.on("kicked", (reason) => {
    console.log("Bot kicked:", JSON.stringify(reason));
  });

  bot.on("end", (reason) => {
    console.log(`Bot disconnected (${reason}), attempting reconnect...`);
    clearInterval(antiAfk);
    setTimeout(connectBot, 5000);
  });
}

connectBot();
