 const { nanoid } = require("nanoid")
const URL = require("../models/url")


async function handleGenerateNewShortURL(req,res) {
  const body = req.body;
  if(!body.url) return res.status(400).json({ error: "url is required"}); 
  const shortID = nanoid(8);

  await URL.create({
    shortId: shortID,
    redirectURL: body.url,
    visitHistory: [],
    createdBy: req.user._id,
  });

  // ✅ saare URLs fetch karo
  const allurls = await URL.find({});

  // ✅ ab home.ejs ko id + urls dono bhej do
  return res.render("home", {
    id: shortID,
    urls: allurls
  });
}


// Analytics controller
async function handleGetAnalytics(req, res) {
  const shortId = req.params.shortId; // ✅ FIXED
  const result = await URL.findOne({ shortId });

  if (!result) {
    return res.status(404).json({ error: "Short URL not found" });
  }

  return res.json({
    totalClicks: result.visitHistory.length,
    analytics: result.visitHistory,
  });
}


module.exports = {
handleGenerateNewShortURL,
handleGetAnalytics,
}