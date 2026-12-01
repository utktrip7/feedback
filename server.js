require("dotenv").config();
const { Resend } = require("resend");
const resend = new Resend(process.env.RESEND_API_KEY);
const express = require("express");
const rateLimit = require("express-rate-limit");
const path = require("path");

const app = express();
app.set("trust proxy", 1);
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Server on port " + PORT));

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: { error: "Too many submissions. Try again later." },
});
app.use("/api/feedback", limiter);

app.post("/api/feedback", async (req, res) => {
  const { project, name, email, feedback, rating, website } = req.body;

  if (website) {
    return res.json({ ok: true });
  }

  if (!project) {
    return res.status(400).json({ error: "Please select a project." });
  }
  if (!feedback || feedback.trim().length < 5) {
    return res.status(400).json({ error: "Please write some feedback." });
  }
  const stars = Number(rating);
  if (!Number.isInteger(stars) || stars < 1 || stars > 5) {
    return res.status(400).json({ error: "Please give a rating from 1 to 5." });
  }

  try {
    await resend.emails.send({
      from: "Feedback <onboarding@resend.dev>",
      to: process.env.MY_EMAIL,
      subject: `New feedback: ${project} (${stars}/5)`,
      text:
        `Project: ${project}\n` +
        `Name: ${name || "Not given"}\n` +
        `Email: ${email || "Not given"}\n` +
        `Rating: ${stars}/5\n` +
        `Time: ${new Date().toLocaleString()}\n\n` +
        `${feedback}`,
    });
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Could not send. Try again later." });
  }
});
