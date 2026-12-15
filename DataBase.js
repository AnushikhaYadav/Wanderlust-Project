let mongoose = require("mongoose");


// remove this mongo url with atlash url to connect mongosh with DB-of ATLAS
// let MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

const DbUrl = process.env.ATLASDB_URL;
async function connection()
{
try{
   await mongoose.connect(DbUrl);
   console.log("succesfully connected to DBMS");
}catch(err){
   console.log(err);
}
}

module.exports = connection ;