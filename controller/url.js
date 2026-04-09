const URL = require("../models/url");
const { nanoid } = require("nanoid");

const handleCreate = async (req, res) => {
    try {
        const result = await URL.create({
          shortId: nanoid(6),
          redirectUrl: req.body.url,
        });
        res.status(201).json(result);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const handleRoute = async(req,res)=>{
    try {
        const result = await URL.findOne({shortId: req.params.id})
        
        if(!result) return res.status(404).json({error: "URL not found"})
        res.redirect(result.redirectUrl)
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

module.exports = { handleCreate, handleRoute };
