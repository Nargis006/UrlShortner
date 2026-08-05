const { nanoid } = require('nanoid')
const URL = require('../model/url')

async function handleGenerateShortURL(req, res) {
    const body = req.body;
    if(!body.url)
        return res.status(400).json({error: 'URL is required'});

    const shortId = nanoid(8);
    await URL.create({
        shortId: shortId,
        redirectURL: body.url,
        visitHistory: [{
        }]
    }) 
    return res.json({id: shortId})
}

async function handleGetRedirectedURL(req, res){
    const shortId = req.params.shortId;
    const entry = await URL.findOne({ shortId });

    if (!entry) {
        return res.status(404).json({ error: 'Short URL not found' });
    }

    return res.status(200).json({ redirectURL: entry.redirectURL });
}

async function handleGetAllUrlAndRedirectURl(req, res){
    const data = await URL.find({});
    return res.status(200).json(data);
}

module.exports = {
    handleGenerateShortURL,
    handleGetRedirectedURL,
    handleGetAllUrlAndRedirectURl
}