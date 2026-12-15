const express = require("express");
const router = express.Router({mergeParams:true});
const User_model = require("../models/user")
const passport = require("passport");
const {saveRedirectUrl} = require("../middleware/islogin_middle");

// signup page 
router.get("/signup",(req,res)=>{
    res.render("user/signup.ejs");
})

// new user ragister or signup
router.post("/signup",async(req,res)=>{
    try{
 let {username,password,email} = req.body;
let new_user = await new User_model({email,username});
let ragistered_User = await User_model.register(new_user,password);
req.login(ragistered_User,(err)=>{
    if(err){
        return next(err);
    }
       req.flash("success","Welcome to wonderLust !");  
       res.redirect("/listing");}) 
}catch(err){
req.flash("error" ,err.message);
res.redirect("/signup");
    }
 
})

// login new user enter 
router.get("/login",(req,res)=>{
  res.render("user/login.ejs");
})

// verify user
router.post("/login",saveRedirectUrl,
     passport.authenticate("local",{failureRedirect:"/login",
     failureFlash:true,}),
     async(req,res)=>{
     req.flash("success","Welcome to Wonderlust !");
     let redirectUrl = res.locals.redirectUrl || "/listing";
     res.redirect(`${redirectUrl}`);

})


// logout
router.get("/logout",async(req,res,next)=>{
   await req.logout((err)=>{
        if(err){
           return next(err) ;
        }
        req.flash("success","successfully logged Out!")
        res.redirect("/listing");
    })
})
module.exports = router;