const mongoose = require("mongoose");
const {Review} = require("./review");
const user = require("./user");
let ListingSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true,
    },
    description:String,

    image: {
    url: String,
   filename:String
    },

    price:Number,
    location :String,
    country:String,
    reviews:[{
        type: mongoose.Schema.Types.ObjectId,
        ref:"Review"
    }],
    owner:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"User",
    },
    geometry: {
    type: {
      type: String, // Don't do `{ location: { type: String } }`
      enum: ['Point'], // 'location.type' must be 'Point'
      required: true
    },
    coordinates: {
      type: [Number],
      required: true
    },
  },
  category:{
         type:String,
         enum:["Trending","Rooms","Iconic Cities", "Mountains","Castles","Arctic" ,"Camping", "Farms","Beachfront", "Skiing","Beach","Cabins","Amazing Pools"]
    }
});

//post middleware
ListingSchema.post("findOneAndDelete",async(list)=>{
    if(list)
    { 
        console.log("jay mata di ")
        await  Review.deleteMany({_id:{$in:list.reviews}});
    };
     })

const listing = mongoose.model("Listing",ListingSchema);


module.exports = listing ;