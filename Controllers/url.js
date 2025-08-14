import shortid from "shortid";
import { Url } from "../Models/Url.js";
export const shortUrl =  async (req,res)=>{
  
     const longUrl  = req.body.longUrl;
     const shortCode = shortid.generate();

     const  shortUrl = `http://localhost:3009/${shortCode}` ;
     // save to database 

     const newUrl = new Url({
         longUrl: longUrl,
         shortUrl: shortUrl
     });
    await newUrl.save();
    
    console.log("New URL saved:", newUrl);

    res.render('index.ejs', { shortUrl: shortUrl });
}

export const redirectToLongUrl = async (req, res) => {
    const shortCode = req.params.shortCode;
    const url = await Url.findOne({ shortUrl: `http://localhost:3009/${shortCode}` });

    if (url) {
        res.redirect(url.longUrl);
    } else {
        res.status(404).send('Short URL not found');
    }
};  