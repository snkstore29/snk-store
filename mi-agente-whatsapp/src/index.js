require("dotenv").config();
const express = require("express");
const app = express();

app.use(express.json());

// --- VERIFICACIÓN DEL WEBHOOK ---
app.get("/webhook", (req, res) => {
    const mode = req.query["hub.mode"];
    const token = req.query["hub.verify_token"];
    const challenge = req.query["hub.challenge"];

    if (mode === "subscribe" && token === process.env.VERIFY_TOKEN) {
        console.log("✅ Webhook verificado");
        res.status(200).send(challenge);
    } else {
        console.log("❌ Token incorrecto");
        res.sendStatus(403);
    }
});

app.listen(3000, () => console.log("Servidor escuchando en puerto 3000"));

