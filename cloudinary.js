// these starting two lines is pasted from 
//  https://www.npmjs.com/package/multer-storage-cloudinary  


const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');

// connnecting bahckend with cloudinary account 
cloudinary.config({
    cloud_name:process.env.CLOUD_NAME,
    api_key:process.env.CLOUD_API_KEY,
    api_secret:process.env.CLOUD_API_SECRET,

}) ;


// this code from same site and chnge to
//  1.folder: 'Wanderlust_DEV',
//   2.  allowedformats: ["png","jpg","jpeg"] 
// this called as staorage define with folder name to save file and type of file


const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: 'Wanderlust_DEV',
    allowedformats: ["png","jpg","jpeg"]
  },
});

module.exports={cloudinary,storage}