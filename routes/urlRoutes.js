const express = require("express");

const shortid = require("shortid");

const validUrl = require("valid-url");

const Url = require("../models/Url");

const router = express.Router();


// SHORTEN URL
router.post("/shorten", async (req, res) => {

    const { originalUrl } = req.body;

    // VALIDATE URL
    if (!validUrl.isUri(originalUrl)) {

        return res.status(400).json({
            message: "Invalid URL"
        });

    }

    try {

        // CHECK EXISTING URL
        let existingUrl = await Url.findOne({ originalUrl });

        if (existingUrl) {

            return res.json(existingUrl);

        }

        // GENERATE SHORT CODE
        const shortCode = shortid.generate();

        // CREATE SHORT URL
        const shortUrl = `http://localhost:5000/${shortCode}`;

        // SAVE TO DATABASE
        const newUrl = new Url({

            originalUrl,
            shortCode,
            shortUrl,

        });

        await newUrl.save();

        res.status(201).json(newUrl);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});


// REDIRECT URL
router.get("/:code", async (req, res) => {

    try {

        const url = await Url.findOne({
            shortCode: req.params.code
        });

        if (!url) {

            return res.status(404).json({
                message: "URL not found"
            });

        }

        // INCREASE CLICK COUNT
        url.clicks++;

        await url.save();

        // REDIRECT
        res.redirect(url.originalUrl);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});


// EXPORT ROUTER
module.exports = router;