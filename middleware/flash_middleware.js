// middle ware for flash
module.exports = function f_middleware(req,res,next){
    res.locals.success = req.flash("success");
      res.locals.error = req.flash("error");
      res.locals.currentUser = req.user;
next();
}