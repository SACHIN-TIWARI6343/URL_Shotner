import express from 'express';
import mongoose, { mongo } from 'mongoose';

import { shortUrl, redirectToLongUrl } from './controllers/url.js';

import dotenv from 'dotenv';
dotenv.config({ quiet: true }); // Load environment variables from .env file


const app = express();  


app.use(express.urlencoded({ extended: true }));


mongoose.connect("mongodb+srv://tiwarisachin6343:ah3OmpkKEjTGLwUH@cluster0.uubymki.mongodb.net/", {
 dbName: 'URL_Shortener',
}).then(() => {
    console.log("Connected to MongoDB");
}).catch((error) => {
    console.error("Error connecting to MongoDB:", error);   
});

const PORT = 3009 || process.env.PORT  ;



app.get('/', (req, res) => {
  res.render('index.ejs',{shortUrl:null});
});

// shorting url logic 
app.post('/shorten', shortUrl);

app.get('/:shortCode', redirectToLongUrl);


app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
} );  

 