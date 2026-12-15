module.exports.isLoggedIn = (req,res,next)=>{
    //for path store
    if(!req.isAuthenticated()){
        if(req.method === "GET")
         {req.session.redirectUrl =  req.originalUrl;}//for path 
         req.flash("error","you must be logged In !")
        return res.redirect("/login");
    }
       next();
}

// for path store on res.   middleware
module.exports.saveRedirectUrl = (req,res,next)=>{
    if( req.session.redirectUrl ){
        res.locals.redirectUrl =   req.session.redirectUrl ;
    }
       next();
}