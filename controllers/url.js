const shortid = require("shortid");
const URL = require("../models/url");

async function handleGenerateUrl(req, res) {
    const body = req.body;
    if(!body.url) return res.status(400).json({ error: "url is required"});
    const shortID = shortid.generate();
    await URL.create({
        shortId: shortID,
        originalUrl: body.url,
        visitHistory: [],
    });
    const allUrls = await URL.find({});
    return res.render('home', { id: shortID, urls: allUrls });
}

async function getAnalytics(req, res) {
    const shortId = req.params.shortId;
    const result = await URL.findOne({shortId});
    if (!result) return res.status(404).json({ error: "Short URL not found" })
    return res.json({ totalClicks: (result.visitHistory || []).length, analytics: result.visitHistory || [] })
}

module.exports = {
    handleGenerateUrl,
    getAnalytics
}