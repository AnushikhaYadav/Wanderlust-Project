// verify author 
const {Review} = require("../../models/review");
module.exports.IsAuther = async(req,res,next)=>{
let {id,reviewId} =req.params;

     let review  = await Review.findById(reviewId);
     if(!review.Auther.equals(req.user._id)){
       req.flash("error","you are not  owner of this Review  ");
      return  res.redirect(`/listing/${id}`)
     }

next();
}