import mongoose from "mongoose";


const urlSchema = new mongoose.Schema({
    longUrl: { type: String, required: true },
    shortUrl: { type: String, required: true },
    
});

export const Url = mongoose.model('Url', urlSchema); // Export the model for use in other files