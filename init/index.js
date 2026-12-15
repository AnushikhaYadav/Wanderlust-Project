let connection = require("../DataBase");
let listing = require("../models/listing");
let initData = require("./data");


const initDB = async ()=>{
    await  connection();
    await listing.deleteMany({});
     initData.data = initData.data.map((obj)=>({
       ...obj,owner:"6b13b3139c50ad4c0f440b84"
    }));
    await listing.insertMany(initData.data); 
    console.log("data was initiallized");
}
initDB();