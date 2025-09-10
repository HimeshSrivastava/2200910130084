import ShortUniqueId from "short-unique-id";
import Url from "../models/urlModel.js"

const uid = new ShortUniqueId({ length: 8 });


export const createShortUrl = async (req, res) => {
  try {
    const { longUrl } = req.body;

    if (!longUrl) {
      return res.status(400).json({ error: "Long URL is required" });
    }

    let existing = await Url.findOne({ longUrl });
    if (existing) {
      return res.json({
        shortUrl: `${req.headers.host}/${existing.shortCode}`,
        code: existing.shortCode
      });
    }

    const shortCode = uid.randomUUID();
    const newUrl = new Url({ longUrl, shortCode });
    await newUrl.save();

    res.json({
      shortUrl: `${req.headers.host}/${shortCode}`,
      code: shortCode
    });
  } catch (err) {
  console.error(" Error in createShortUrl:", err);   
  res.status(500).json({ error: err.message });       
}
};


export const getUrlStats = async (req, res) => {
  try {
    const { code } = req.params;

    const urlDoc = await Url.findOne({ shortCode: code });
    if (!urlDoc) {
      return res.status(404).json({ error: "Short URL not found" });
    }

    res.json({
      longUrl: urlDoc.longUrl,
      shortUrl: `${req.headers.host}/${urlDoc.shortCode}`,
      clicks: urlDoc.clicks,
      createdAt: urlDoc.createdAt,
      updatedAt: urlDoc.updatedAt
    });
  } catch (err) {
  console.error("Error in createShortUrl:", err);   
  res.status(500).json({ error: err.message });     
}
};
