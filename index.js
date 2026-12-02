const express = require("express");
const urlRoute = require("./routes/url");
const URL = require("./models/url");
const { connectMongo } = require("./connect");
const path = require("path");

const app = express();
const PORT = 3000;

connectMongo("mongodb://127.0.0.1:27017/short-url")
  .then(() => console.log("Connected"))
  .catch(err => console.log("MongoDB Connection Error:", err));

app.use(express.json());
app.use(express.urlencoded({extended: false}));

app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));


app.get("/test", async (req, res) => {
    try {
        const allUrls = await URL.find({});
        return res.render('home', {
            urls: allUrls
        });
    } catch (err) {
        console.error("Error fetching URLs:", err);
        return res.status(500).json({ error: err.message });
    }
});









app.use("/url", urlRoute);

app.get('/:shortId', async (req, res) => {
    const shortId = req.params.shortId;
    const entry = await URL.findOneAndUpdate({
        shortId
    }, { $push: {
        visitHistory: {
          timestamp:  Date.now()
        }
    }}, { new: true })
    
    if (!entry) {
        return res.status(404).json({ error: "Short URL not found" })
    }
    
    res.redirect(entry.originalUrl)
})

app.listen(PORT, () => console.log(`Server Started at Port: ${PORT}`));