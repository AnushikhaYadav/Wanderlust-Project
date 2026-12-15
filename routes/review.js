let express = require("express");
const rout = express.Router({ mergeParams: true });
const f_middleware = require("../middleware/flash_middleware");
let {isLoggedIn}= require("../middleware/islogin_middle");
let {IsAuther} = require("../middleware/review_middlewares/isAuthor");
rout.use(f_middleware);
const {Review} = require("../models/review");
let listings = require("../models/listing");
const {verify_review_middleware} = require("../middleware/joi_schema");



// review models(collection) rout-------------------------

// for add
rout.post("/",isLoggedIn ,verify_review_middleware,async(req,res)=>{
   let list =  await listings.findById(req.params.id);
let new_review = new Review(req.body.review);
new_review.Auther = req.user._id;
await new_review.save();
list.reviews.push(new_review._id);
 req.flash("success","Created review !");
await list.save();
res.redirect(`/listing/${list._id}`);
})



rout.delete("/:reviewId", isLoggedIn,IsAuther,async(req,res)=>{
    let {id,reviewId} = req.params;
    if(reviewId === req.user._id);
    await listings.findByIdAndUpdate(id,{$pull :{reviews:reviewId}})
   await Review.findByIdAndDelete(reviewId);
    req.flash("success","Deleted review !");
   res.redirect(`/listing/${id}`);
})


module.exports = rout;