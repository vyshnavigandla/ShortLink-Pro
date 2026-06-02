const Url = require("../models/Url");

const generateShortCode = require("../utils/generateShortCode");

const validateUrl = require("../utils/validateUrl");

exports.createShortUrl = async (req, res) => {
  try {
    const { originalUrl } = req.body;

    if (!validateUrl(originalUrl)) {
      return res.status(400).json({
        success: false,
        message: "Invalid URL",
      });
    }

    let existingUrl = await Url.findOne({ originalUrl });

    if (existingUrl) {
      return res.status(200).json({
        success: true,
        message: "Short URL already exists",
        data: existingUrl,
      });
    }

    const shortCode = generateShortCode();

    const shortUrl = `${process.env.BASE_URL}/${shortCode}`;

    const newUrl = new Url({
      originalUrl,
      shortCode,
      shortUrl,
    });

    await newUrl.save();

    res.status(201).json({
      success: true,
      message: "Short URL created successfully",
      data: newUrl,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.redirectUrl = async (req, res) => {
  try {
    const url = await Url.findOne({
      shortCode: req.params.code,
    });

    if (!url) {
      return res.status(404).json({
        success: false,
        message: "URL not found",
      });
    }

    url.clicks += 1;

    url.visitHistory.push({
      timestamp: new Date(),
    });

    await url.save();

    res.redirect(url.originalUrl);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getAnalytics = async (req, res) => {
  try {
    const url = await Url.findOne({
      shortCode: req.params.code,
    });

    if (!url) {
      return res.status(404).json({
        success: false,
        message: "URL not found",
      });
    }

    res.status(200).json({
      success: true,
      analytics: {
        originalUrl: url.originalUrl,
        shortUrl: url.shortUrl,
        clicks: url.clicks,
        visitHistory: url.visitHistory,
        createdAt: url.createdAt,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};