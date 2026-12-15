// for secure env file data
if(process.env.NODE_ENV!="production") 
{require("dotenv").config();}


let express = require("express");
let server = express();

let connection = require("./DataBase");
let listRouter = require("./routes/listing.js");
let ReviewRouter = require("./routes/review.js");
let UserRouter = require("./routes/User.js");
const ejsMate = require("ejs-mate");
const session = require("express-session");
// for atlas me  session store
const MongoStore = require('connect-mongo').default;
const path = require("path");
const flash = require("connect-flash");
const methodOveride = require("method-override");
const passport = require("passport");
const passport_local = require("passport-local");
const User = require("./models/user.js");

// for session store on atlas  guidance in copy
const store =MongoStore.create({
    mongoUrl:process.env.ATLASDB_URL,
    crypto:{
        secret:process.env.SESSION_SECRET
    },
    touchAfter:24*3600, // login expires 
});

store.on("error",(err)=>{
    console.log("error in mongo Session store",err);
})
server.use(session({
    store,
    secret:process.env.SESSION_SECRET,
    resave:false,
    saveUninitialized:true,
    cookie:{
        expires:Date.now()+7*24*60*60*1000,
        maxAge:7*24*60*60*1000,
        httpOnly:true,
    }}));
server.use(flash());
server.use(passport.initialize());
server.use(passport.session());
passport.use(new passport_local(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());


server.use(methodOveride("_method"));
server.use(express.urlencoded({ extended: true }));
server.use(listRouter);
server.use("/listing/:id/review",ReviewRouter,);
server.use("/",UserRouter);
server.set("view engine","ejs");
server.engine("ejs",ejsMate);
server.use(express.static(path.join(__dirname,"/public")));


connection();

const PORT = process.env.PORT || 3000;

server.listen(PORT,()=>{
    console.log("server has started");
});
