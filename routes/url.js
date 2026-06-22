const express = require("express");
const router = express.Router();
const URL = require("../models/url");

// GET URL Shortener page
router.get("/", async (req, res) => {
  const urls = await URL.find(); // fetch all URLs
  res.render("home", { urls });   // pass urls to EJS
});

// POST new URL
router.post("/", async (req, res) => {
  const originalURL = req.body.url;

  // Generate a short ID
  const shortId = Math.random().toString(36).substring(2, 8);

  const newURL = new URL({
    shortId,
    redirectURL: originalURL,
    visitHistory: []
  });

  await newURL.save();

  const urls = await URL.find(); // fetch updated list
  res.render("home", { urls, id: shortId }); // pass new shortId for "URL Generated"
});

// Redirect short URL
router.get("/:shortId", async (req, res) => {
  const entry = await URL.findOne({ shortId: req.params.shortId });
  if (!entry) return res.send("URL not found");

  // Record visit
  entry.visitHistory.push({ timestamp: new Date() });
  await entry.save();

  res.redirect(entry.redirectURL);
});

module.exports = router;
