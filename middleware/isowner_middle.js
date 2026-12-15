
// owner ki permission allow hai ki nhi check krna
let  listings = require("../models/listing")
module.exports.IsOwner= async(req,res,next)=>{
let {id} =req.params;
     let list  = await listings.findById(id);
     if(!list.owner._id.equals(res.locals.currentUser._id)){
       req.flash("error","you are not  owner of this Listing  ");
      return  res.redirect(`/listing/${id}`)
     }

next();
}