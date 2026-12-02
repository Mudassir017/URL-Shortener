const express = require('express');
const {handleGenerateUrl, getAnalytics} = require("../controllers/url");
const router = express.Router();

router.post('/', handleGenerateUrl);
router.get('/analytics/:shortId', getAnalytics);

module.exports = router;