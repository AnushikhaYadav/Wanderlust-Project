// collection = review uska schema banari hu 

const mongoose = require("mongoose")
const review_schema = new mongoose.Schema(
    {
        comment:"String",
        rating:{
            type:Number,
            min:1,
            max:5
        },
        createdAt:{
            type:Date,
            default:Date.now()
        },
        Auther:{
           type:mongoose.Schema.Types.ObjectId,
           ref:"User",
        }
})

module.exports.Review = mongoose.model("Review",review_schema);



// title: "Tropical Villa in Phuket",
//     description:
//       "Escape to a tropical paradise in this luxurious villa with a private infinity pool in Phuket.",
//     image: "https://images.unsplash.com/photo-1470165301023-58dab8118cc9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGxvZGdlfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
//     price: 3000,
//     location: "Phuket",
//     country: "Thailand",