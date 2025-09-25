
import { createShortUrlWithoutUser, createShortUrlWithUser} from '../services/short_url.service.js';
import { getShortUrl } from '../dao/short_url.js';
import dotenv from 'dotenv';
import { NotFoundError } from '../utils/errorHandler.js';
import wrapAsync from '../utils/tryCatchWrapper.js';
dotenv.config();
export const createShortUrl =  wrapAsync(async (req,res)=>{
    
    const data = req.body;
    let shortUrl
    if(req.user){
        shortUrl = await createShortUrlWithUser(data.url,req.user._id,data.slug)
    }else{  
        shortUrl = await createShortUrlWithoutUser(data.url)
    }

    
    // console.log(shortUrl);
    res.status(201).json({shortUrl : process.env.APP_URL + shortUrl});
});
    

export const redirectFromShortUrl = wrapAsync(async (req,res)=>{
    
    const {id} = req.params;
    const url = await getShortUrl(id);
    // console.log(url);
    if(!url){   // For Testing error handler.
        throw new NotFoundError("Short URL not found");
    }
    res.redirect(url.full_url);
    

});

export const createCustomShortUrl = wrapAsync(async (req,res)=>{
    const {url, customUrl} = req.body;
    const shortUrl = await createShortUrlWithoutUser(url, customUrl);
    res.status(201).json({shortUrl : process.env.APP_URL + shortUrl});
});