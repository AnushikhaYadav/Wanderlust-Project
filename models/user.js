const mongoose = require("mongoose");
const passportLocalMongoose = require("passport-local-mongoose").default;

const  User_schema = mongoose.Schema({
    email:{
        type : String,
        required:true,
    },
    // username ,hash ,salt khudi add ho jaynge by mongose passport library
});
User_schema.plugin(passportLocalMongoose);

module.exports = mongoose.model("User", User_schema)