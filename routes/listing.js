let express = require("express");
const rout = express.Router();

let listings = require("../models/listing");
const {new_list_middleware} = require("../middleware/joi_schema");
const f_middleware = require("../middleware/flash_middleware");
const {isLoggedIn} = require("../middleware/islogin_middle");
rout.use(f_middleware);
let {IsOwner} = require("../middleware/isowner_middle");

//goecoding of map location  
const mbxGeocoding = require('@mapbox/mapbox-sdk/services/geocoding');
const mapToken = process.env.MAP_TOKEN;
const GeocodingClient = mbxGeocoding({ accessToken: mapToken });


// for storge of file
const multer = require("multer");
const {cloudinary,storage}= require("../cloudinary");
const upload = multer({storage});


// rout.get("/", (req, res) => {
//     res.redirect("/listing");
// });

//for create new 
rout.get("/listing/new",isLoggedIn,(req,res)=>{
    res.render("listings/new.ejs");
})

// route for search button
rout.get("/listing/search",async(req,res)=>{
     let destination  = req.query.destination;
     let Allists  = await listings.find({$or: [{location:{$regex:destination,$options:"i"}},{country:{$regex:destination,$options:"i"}}]});  //for partial maths
     res.render("listings/index.ejs",{Allists});
})



//show single list
rout.get("/listing/:id", async (req, res) => {
  let { id } = req.params;
  const list = await listings.findById(id)
  .populate({path:"reviews",
   populate:{path:"Auther"}})
  .populate("owner");
  res.render("listings/show.ejs", { list });
});

//route for all result 
rout.get("/listing",async (req,res)=>{
    try{
         const Allists = await listings.find({});
         res.render("listings/index.ejs",{Allists});
}catch(err){
     console.log(err);
    res.status(500).send("Something went wrong");
}
});




//for add new 
rout.post("/listings",isLoggedIn,new_list_middleware,upload.single("listing[image]"),async (req,res)=>{

    // geocoding for location
  let response =  await  GeocodingClient.forwardGeocode({
  query:req.body.listing.location,
  limit: 1
}).send()
 
const url = req.file.path;
  const filename = req.file.filename;
  let newList = new listings(req.body.listing); // lisitng objet banaye show.ejs file me
  newList.image={url,filename};
  newList.owner=req.user._id;
// enetr cordinates (long,altitude)
  newList.geometry=response.body.features[0].geometry;
console.log(newList.geometry);
  let savedlist = await newList.save();
  console.log(savedlist);
  req.flash("success","New Listing Created !");
  res.redirect("/listing");
})




//for edit list 
rout.get("/listing/:id/edit",isLoggedIn,IsOwner,async(req,res)=>{
    let list = await listings.findById(req.params.id);
    // low quality of img
    originalImgUrl  = list.image.url;
  originalImgUrl=  originalImgUrl.replace("/upload","/upload/w_250")
    res.render("./edit.ejs",{list,originalImgUrl});
})


//for update
rout.put("/listing/:id",isLoggedIn,IsOwner,upload.single("listing[image]"),new_list_middleware,async(req,res)=>{
    let {id} = req.params;
    let list  = await listings.findByIdAndUpdate(id,{...req.body.listing});
    if (typeof req.file !== "undefined"){
        let url = req.file.path;
    let filename = req.file.filename;
    list.image= {url,filename};
    await list.save();
    }
    req.flash("success","Updated Listing !");
    res.redirect(`/listing/${id}`);

})

//for delete
rout.delete("/listing/:id",isLoggedIn,IsOwner,async(req,res)=>{
    let deletedlist = await listings.findByIdAndDelete(req.params.id);
    console.log(deletedlist+"\n");
     req.flash("success","Deleted Listing !");
    res.redirect("/listing");
})

// catogry route 
rout.get("/listing/category/:category",async (req,res)=>{
  let catogry = req.params.category;
    Allists   = await listings.find({category:catogry});
    res.render("listings/index.ejs",{Allists});
})




module.exports = rout;