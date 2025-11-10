import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import twilio from "twilio";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(bodyParser.json());

// ✅ Load Twilio credentials securely
const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const client = twilio(accountSid, authToken);

const FROM_WHATSAPP = "whatsapp:+14155238886";
const TO_WHATSAPP = "whatsapp:+923367330092";

app.post("/send-whatsapp", async (req, res) => {
  try {
    const { name, phone, email } = req.body;

    const messageBody = `
📚 *New Brochure Request*
---------------------------------
👤 Name: ${name}
📞 Phone: ${phone}
✉️ Email: ${email || "N/A"}
---------------------------------
🔗 Source: ABWAB Website
    `;

    await client.messages.create({
      from: FROM_WHATSAPP,
      to: TO_WHATSAPP,
      body: messageBody,
    });

    res.status(200).json({ success: true, message: "WhatsApp message sent successfully!" });
  } catch (error) {
    console.error("❌ Error sending WhatsApp message:", error);
    res.status(500).json({ success: false, message: "Failed to send WhatsApp message" });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
